import React, { useState, useEffect } from 'react';
import { Button } from './button';
import { GlassCard } from './glass-card';
import { stellarWallet, WalletInfo } from '@/lib/stellar-wallet';

interface WalletConnectProps {
  onConnect?: (walletInfo: WalletInfo) => void;
  onDisconnect?: () => void;
  showBalance?: boolean;
  className?: string;
}

export const WalletConnect: React.FC<WalletConnectProps> = ({
  onConnect,
  onDisconnect,
  showBalance = false,
  className = '',
}) => {
  const [walletInfo, setWalletInfo] = useState<WalletInfo | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isInstalled, setIsInstalled] = useState(false);

  useEffect(() => {
    // Check if Freighter is installed
    setIsInstalled(stellarWallet.isWalletInstalled());

    // Check existing connection
    checkConnection();
  }, []);

  const checkConnection = async () => {
    try {
      const info = await stellarWallet.getWalletInfo();
      setWalletInfo(info);
      if (info && onConnect) {
        onConnect(info);
      }
    } catch (err) {
      console.error('Error checking wallet connection:', err);
    }
  };

  const handleConnect = async () => {
    setIsLoading(true);
    setError(null);

    try {
      const info = await stellarWallet.connect();
      setWalletInfo(info);
      if (info && onConnect) {
        onConnect(info);
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to connect wallet';
      setError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDisconnect = () => {
    stellarWallet.disconnect();
    setWalletInfo(null);
    setError(null);
    if (onDisconnect) {
      onDisconnect();
    }
  };

  const formatAddress = (address: string) => {
    return `${address.slice(0, 4)}...${address.slice(-4)}`;
  };

  if (!isInstalled) {
    return (
      <GlassCard className={`p-4 ${className}`}>
        <div className="text-center">
          <div className="mb-4">
            <div className="w-12 h-12 bg-yellow-500 rounded-full flex items-center justify-center mx-auto mb-2">
              <svg className="w-6 h-6 text-black" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">Wallet Required</h3>
            <p className="text-gray-400 text-sm mb-4">
              You need to install Freighter wallet to use HomeSlice authentication.
            </p>
          </div>
          <Button
            onClick={() => window.open('https://freighter.app/', '_blank')}
            className="w-full"
          >
            Install Freighter Wallet
          </Button>
        </div>
      </GlassCard>
    );
  }

  if (walletInfo) {
    return (
      <GlassCard className={`p-4 ${className}`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
              <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
            </div>
            <div>
              <p className="text-white font-medium">Wallet Connected</p>
              <p className="text-gray-400 text-sm">
                {formatAddress(walletInfo.publicKey)}
              </p>
              <p className="text-gray-500 text-xs">
                Network: {walletInfo.network === 'TESTNET' ? 'Testnet' : walletInfo.network === 'PUBLIC' ? 'Mainnet' : walletInfo.network}
              </p>
            </div>
          </div>
          <Button
            onClick={handleDisconnect}
            variant="outline"
            size="sm"
          >
            Disconnect
          </Button>
        </div>
      </GlassCard>
    );
  }

  return (
    <GlassCard className={`p-4 ${className}`}>
      <div className="text-center">
        <div className="mb-4">
          <div className="w-12 h-12 bg-yellow-500 rounded-full flex items-center justify-center mx-auto mb-2">
            <svg className="w-6 h-6 text-black" fill="currentColor" viewBox="0 0 20 20">
              <path d="M4 4a2 2 0 00-2 2v1h16V6a2 2 0 00-2-2H4z" />
              <path fillRule="evenodd" d="M18 9H2v5a2 2 0 002 2h12a2 2 0 002-2V9zM4 13a1 1 0 011-1h1a1 1 0 110 2H5a1 1 0 01-1-1zm5-1a1 1 0 100 2h1a1 1 0 100-2H9z" clipRule="evenodd" />
            </svg>
          </div>
          <h3 className="text-lg font-semibold text-white mb-2">Connect Wallet</h3>
          <p className="text-gray-400 text-sm mb-4">
            Connect your Freighter wallet to access HomeSlice features.
          </p>
        </div>

        {error && (
          <div className="mb-4 p-3 bg-red-500/10 border border-red-500/20 rounded-lg">
            <p className="text-red-400 text-sm">{error}</p>
          </div>
        )}

        <Button
          onClick={handleConnect}
          disabled={isLoading}
          className="w-full"
        >
          {isLoading ? 'Connecting...' : 'Connect Freighter Wallet'}
        </Button>

        <p className="text-gray-500 text-xs mt-3">
          Make sure you have Freighter wallet installed and unlocked.
        </p>
      </div>
    </GlassCard>
  );
};

// Compact wallet status component for navigation
export const WalletStatus: React.FC<{
  onConnect?: (walletInfo: WalletInfo) => void;
  onDisconnect?: () => void;
}> = ({ onConnect, onDisconnect }) => {
  const [walletInfo, setWalletInfo] = useState<WalletInfo | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    checkConnection();
  }, []);

  const checkConnection = async () => {
    try {
      const info = await stellarWallet.getWalletInfo();
      setWalletInfo(info);
      if (info && onConnect) {
        onConnect(info);
      }
    } catch (err) {
      console.error('Error checking wallet connection:', err);
    }
  };

  const handleConnect = async () => {
    setIsLoading(true);
    try {
      const info = await stellarWallet.connect();
      setWalletInfo(info);
      if (info && onConnect) {
        onConnect(info);
      }
    } catch (err) {
      console.error('Failed to connect wallet:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDisconnect = () => {
    stellarWallet.disconnect();
    setWalletInfo(null);
    if (onDisconnect) {
      onDisconnect();
    }
  };

  if (walletInfo) {
    return (
      <div className="flex items-center space-x-2">
        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
        <span className="text-sm text-gray-300">
          {walletInfo.publicKey.slice(0, 4)}...{walletInfo.publicKey.slice(-4)}
        </span>
        <Button
          onClick={handleDisconnect}
          variant="ghost"
          size="sm"
          className="text-xs"
        >
          Disconnect
        </Button>
      </div>
    );
  }

  if (!stellarWallet.isWalletInstalled()) {
    return (
      <Button
        onClick={() => window.open('https://freighter.app/', '_blank')}
        variant="outline"
        size="sm"
      >
        Install Wallet
      </Button>
    );
  }

  return (
    <Button
      onClick={handleConnect}
      disabled={isLoading}
      variant="outline"
      size="sm"
    >
      {isLoading ? 'Connecting...' : 'Connect Wallet'}
    </Button>
  );
};
