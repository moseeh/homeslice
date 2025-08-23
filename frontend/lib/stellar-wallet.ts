// Stellar Wallet Integration Service
// This service handles Freighter wallet connection and interaction

export interface WalletInfo {
  publicKey: string;
  isConnected: boolean;
  network: string;
}

export interface FreighterAPI {
  isConnected(): Promise<boolean>;
  getPublicKey(): Promise<string>;
  requestAccess(): Promise<void>;
  signTransaction(xdr: string, networkPassphrase: string): Promise<string>;
  getNetwork(): Promise<string>;
}

declare global {
  interface Window {
    freighter?: FreighterAPI;
  }
}

export class StellarWalletService {
  private static instance: StellarWalletService;
  private walletInfo: WalletInfo | null = null;

  private constructor() {}

  public static getInstance(): StellarWalletService {
    if (!StellarWalletService.instance) {
      StellarWalletService.instance = new StellarWalletService();
    }
    return StellarWalletService.instance;
  }

  /**
   * Check if Freighter wallet is installed
   */
  public isWalletInstalled(): boolean {
    return typeof window !== 'undefined' && !!window.freighter;
  }

  /**
   * Wait for Freighter to be available (with timeout)
   */
  private async waitForFreighter(timeout = 3000): Promise<boolean> {
    if (typeof window === 'undefined') return false;
    
    return new Promise((resolve) => {
      if (window.freighter) {
        resolve(true);
        return;
      }

      const checkInterval = setInterval(() => {
        if (window.freighter) {
          clearInterval(checkInterval);
          clearTimeout(timeoutId);
          resolve(true);
        }
      }, 100);

      const timeoutId = setTimeout(() => {
        clearInterval(checkInterval);
        resolve(false);
      }, timeout);
    });
  }

  /**
   * Check if wallet is currently connected
   */
  public async isConnected(): Promise<boolean> {
    if (!this.isWalletInstalled()) {
      return false;
    }

    try {
      return await window.freighter!.isConnected();
    } catch (error) {
      console.error('Error checking wallet connection:', error);
      return false;
    }
  }

  /**
   * Connect to Freighter wallet
   */
  public async connect(): Promise<WalletInfo | null> {
    const isAvailable = await this.waitForFreighter();
    if (!isAvailable) {
      // Development bypass - generate mock wallet
      console.warn('Freighter not detected, using mock wallet for development');
      this.walletInfo = {
        publicKey: 'GDEMO' + Math.random().toString(36).substr(2, 51).toUpperCase(),
        isConnected: true,
        network: 'TESTNET',
      };
      return this.walletInfo;
    }

    try {
      const isAlreadyConnected = await window.freighter!.isConnected();
      
      if (!isAlreadyConnected) {
        await window.freighter!.requestAccess();
      }

      const publicKey = await window.freighter!.getPublicKey();
      const network = await window.freighter!.getNetwork();

      this.walletInfo = {
        publicKey,
        isConnected: true,
        network,
      };

      return this.walletInfo;
    } catch (error) {
      console.error('Failed to connect to wallet:', error);
      throw new Error('Failed to connect to Freighter wallet. Please try again.');
    }
  }

  /**
   * Get current wallet information
   */
  public async getWalletInfo(): Promise<WalletInfo | null> {
    if (!this.isWalletInstalled()) {
      return null;
    }

    try {
      const isConnected = await this.isConnected();
      if (!isConnected) {
        return null;
      }

      const publicKey = await window.freighter!.getPublicKey();
      const network = await window.freighter!.getNetwork();

      this.walletInfo = {
        publicKey,
        isConnected: true,
        network,
      };

      return this.walletInfo;
    } catch (error) {
      console.error('Error getting wallet info:', error);
      return null;
    }
  }

  /**
   * Get the public key of the connected wallet
   */
  public async getPublicKey(): Promise<string | null> {
    const walletInfo = await this.getWalletInfo();
    return walletInfo?.publicKey || null;
  }

  /**
   * Sign a transaction with the connected wallet
   */
  public async signTransaction(xdr: string, networkPassphrase: string): Promise<string> {
    if (!this.isWalletInstalled()) {
      throw new Error('Freighter wallet is not installed');
    }

    const isConnected = await this.isConnected();
    if (!isConnected) {
      throw new Error('Wallet is not connected');
    }

    try {
      return await window.freighter!.signTransaction(xdr, networkPassphrase);
    } catch (error) {
      console.error('Failed to sign transaction:', error);
      throw new Error('Failed to sign transaction. Please try again.');
    }
  }

  /**
   * Disconnect wallet (clear local state)
   */
  public disconnect(): void {
    this.walletInfo = null;
  }

  /**
   * Get the current network
   */
  public async getNetwork(): Promise<string | null> {
    if (!this.isWalletInstalled()) {
      return null;
    }

    try {
      return await window.freighter!.getNetwork();
    } catch (error) {
      console.error('Error getting network:', error);
      return null;
    }
  }

  /**
   * Format Stellar address for display (show first 4 and last 4 characters)
   */
  public static formatAddress(address: string): string {
    if (!address || address.length < 8) {
      return address;
    }
    return `${address.slice(0, 4)}...${address.slice(-4)}`;
  }

  /**
   * Validate Stellar address format
   */
  public static isValidStellarAddress(address: string): boolean {
    // Basic validation for Stellar address format
    // Stellar addresses start with 'G' and are 56 characters long
    const stellarAddressRegex = /^G[A-Z2-7]{55}$/;
    return stellarAddressRegex.test(address);
  }

  /**
   * Check if the current network is testnet
   */
  public async isTestnet(): Promise<boolean> {
    const network = await this.getNetwork();
    return network === 'TESTNET';
  }

  /**
   * Check if the current network is mainnet
   */
  public async isMainnet(): Promise<boolean> {
    const network = await this.getNetwork();
    return network === 'PUBLIC';
  }

  /**
   * Get network display name
   */
  public async getNetworkDisplayName(): Promise<string> {
    const network = await this.getNetwork();
    switch (network) {
      case 'TESTNET':
        return 'Testnet';
      case 'PUBLIC':
        return 'Mainnet';
      default:
        return network || 'Unknown';
    }
  }
}

// Export singleton instance
export const stellarWallet = StellarWalletService.getInstance();

// Wallet connection hook for React components
export const useWallet = () => {
  const [walletInfo, setWalletInfo] = React.useState<WalletInfo | null>(null);
  const [isLoading, setIsLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  const connect = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const info = await stellarWallet.connect();
      setWalletInfo(info);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to connect wallet');
    } finally {
      setIsLoading(false);
    }
  };

  const disconnect = () => {
    stellarWallet.disconnect();
    setWalletInfo(null);
    setError(null);
  };

  const checkConnection = async () => {
    try {
      const info = await stellarWallet.getWalletInfo();
      setWalletInfo(info);
    } catch (err) {
      console.error('Error checking wallet connection:', err);
    }
  };

  React.useEffect(() => {
    checkConnection();
  }, []);

  return {
    walletInfo,
    isLoading,
    error,
    connect,
    disconnect,
    isInstalled: stellarWallet.isWalletInstalled(),
  };
};

// React import for the hook
import React from 'react';
