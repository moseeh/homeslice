import { useState, useCallback } from 'react';
import { connectFreighterWallet, getWalletBalances, WalletConnection } from './stellar';

export const useWallet = () => {
  const [wallet, setWallet] = useState<WalletConnection | null>(null);
  const [balances, setBalances] = useState<Record<string, number>>({});
  const [isConnecting, setIsConnecting] = useState(false);

  const connect = useCallback(async () => {
    setIsConnecting(true);
    try {
      const walletConnection = await connectFreighterWallet();
      const walletBalances = await getWalletBalances(walletConnection.publicKey);
      
      setWallet(walletConnection);
      setBalances(walletBalances);
      
      return walletConnection;
    } catch (error) {
      throw error;
    } finally {
      setIsConnecting(false);
    }
  }, []);

  const disconnect = useCallback(() => {
    setWallet(null);
    setBalances({});
  }, []);

  const refreshBalances = useCallback(async () => {
    if (wallet?.publicKey) {
      try {
        const walletBalances = await getWalletBalances(wallet.publicKey);
        setBalances(walletBalances);
      } catch (error) {
        console.error('Failed to refresh balances:', error);
      }
    }
  }, [wallet?.publicKey]);

  return {
    wallet,
    balances,
    isConnecting,
    connect,
    disconnect,
    refreshBalances,
    isConnected: wallet?.isConnected || false
  };
};