'use client';

import React, { useState } from 'react';
import { X, Wallet, ExternalLink, AlertCircle, CheckCircle } from 'lucide-react';
import { Button } from './button';
import { GlassCard } from './glass-card';
import { enhancedStellarIntegration } from '@/lib/enhanced-stellar-integration';

interface WalletModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConnect: (walletInfo: { publicKey: string; balance?: Record<string, number> }) => void;
  showToast: (message: string, type: 'success' | 'error' | 'info' | 'warning') => void;
}

const WalletModal: React.FC<WalletModalProps> = ({
  isOpen,
  onClose,
  onConnect,
  showToast
}) => {
  const [isConnecting, setIsConnecting] = useState(false);
  const [connectionStep, setConnectionStep] = useState<'select' | 'connecting' | 'success'>('select');

  if (!isOpen) return null;

  const connectFreighter = async () => {
    setIsConnecting(true);
    setConnectionStep('connecting');

    try {
      // Check if Freighter is installed
      if (typeof window !== 'undefined' && !(window as any).freighter) {
        throw new Error('Freighter wallet not found. Please install the Freighter browser extension.');
      }

      // Use enhanced integration to connect
      const publicKey = await enhancedStellarIntegration.connectWallet();
      
      if (publicKey) {
        setConnectionStep('success');
        
        // Simulate wallet balance for demo
        const mockBalance = {
          XLM: 1250.50,
          USDC: 5000.00,
          USDT: 2000.00,
          ETH: 0.5,
          BTC: 0.025
        };

        onConnect({ publicKey, balance: mockBalance });
        showToast('Wallet connected successfully!', 'success');
        
        setTimeout(() => {
          onClose();
          setConnectionStep('select');
        }, 2000);
      } else {
        throw new Error('Failed to connect wallet');
      }
    } catch (error) {
      console.error('Wallet connection error:', error);
      showToast(error instanceof Error ? error.message : 'Failed to connect wallet', 'error');
      setConnectionStep('select');
    } finally {
      setIsConnecting(false);
    }
  };

  const openFreighterInstall = () => {
    window.open('https://freighter.app/', '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <GlassCard className="w-full max-w-md p-6 relative">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="text-center mb-6">
          <div className="w-16 h-16 bg-yellow-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
            <Wallet className="w-8 h-8 text-yellow-500" />
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">Connect Wallet</h2>
          <p className="text-gray-400">Connect your Stellar wallet to start investing</p>
        </div>

        {connectionStep === 'select' && (
          <div className="space-y-4">
            {/* Freighter Wallet Option */}
            <button
              onClick={connectFreighter}
              disabled={isConnecting}
              className="w-full p-4 bg-gray-800 hover:bg-gray-700 border border-gray-700 rounded-lg transition-colors group"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-blue-500/20 rounded-lg flex items-center justify-center">
                    <Wallet className="w-5 h-5 text-blue-400" />
                  </div>
                  <div className="text-left">
                    <p className="text-white font-medium">Freighter Wallet</p>
                    <p className="text-sm text-gray-400">Stellar's official browser wallet</p>
                  </div>
                </div>
                <ExternalLink className="w-4 h-4 text-gray-400 group-hover:text-white" />
              </div>
            </button>

            {/* Install Freighter Link */}
            <div className="text-center">
              <p className="text-sm text-gray-400 mb-2">Don't have Freighter wallet?</p>
              <button
                onClick={openFreighterInstall}
                className="text-yellow-500 hover:text-yellow-400 text-sm font-medium"
              >
                Install Freighter Extension →
              </button>
            </div>

            {/* Info Box */}
            <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-4">
              <div className="flex items-start space-x-3">
                <AlertCircle className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm text-blue-300 font-medium mb-1">Secure Connection</p>
                  <p className="text-xs text-blue-200">
                    Your wallet connection is secure and encrypted. We never store your private keys.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {connectionStep === 'connecting' && (
          <div className="text-center py-8">
            <div className="animate-spin rounded-full h-12 w-12 border-2 border-yellow-500 border-t-transparent mx-auto mb-4"></div>
            <h3 className="text-lg font-semibold text-white mb-2">Connecting Wallet</h3>
            <p className="text-gray-400">Please approve the connection in your Freighter wallet</p>
          </div>
        )}

        {connectionStep === 'success' && (
          <div className="text-center py-8">
            <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="w-8 h-8 text-green-400" />
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">Wallet Connected!</h3>
            <p className="text-gray-400">You can now start investing in real estate</p>
          </div>
        )}

        {/* Footer */}
        {connectionStep === 'select' && (
          <div className="mt-6 pt-4 border-t border-gray-700">
            <p className="text-xs text-gray-500 text-center">
              By connecting your wallet, you agree to our Terms of Service and Privacy Policy
            </p>
          </div>
        )}
      </GlassCard>
    </div>
  );
};

export { WalletModal };
