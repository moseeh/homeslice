'use client';

import React, { useState } from 'react';
import { GlassCard } from '@/components/ui/glass-card';
import { Button } from '@/components/ui/button';
import { InvestmentModal } from '@/components/ui/investment-modal';
import { Home, Wallet } from 'lucide-react';
import { Property, User, Toast as ToastType } from '@/lib/types';
import { SUPPORTED_CRYPTOS } from '@/lib/mock-data';

interface PropertyDetailPageProps {
  selectedProperty: Property | null;
  setCurrentPage: (page: string) => void;
  user: User | null;
  stellarConnected: boolean;
  showToast: (message: string, type: ToastType['type']) => void;
  walletBalance: Record<string, number>;
  setWalletBalance: React.Dispatch<React.SetStateAction<Record<string, number>>>;
  setShowWalletModal: (show: boolean) => void;
}

const PropertyDetailPage: React.FC<PropertyDetailPageProps> = ({
  selectedProperty,
  setCurrentPage,
  stellarConnected,
  showToast,
  walletBalance,
  setWalletBalance,
  setShowWalletModal
}) => {
  const [showInvestModal, setShowInvestModal] = useState(false);
  const [investmentAmount, setInvestmentAmount] = useState(100);
  const [selectedCrypto, setSelectedCrypto] = useState('USDC');

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  };

  const handleInvestment = (amount: number, crypto: string) => {
    showToast(`Investment of ${amount} ${crypto} processed successfully!`, 'success');

    // Update wallet balance
    setWalletBalance(prev => ({
      ...prev,
      [crypto]: prev[crypto] - amount
    }));
  };

  if (!selectedProperty) {
    return (
      <div className="bg-black min-h-screen pt-20 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-white mb-4">Property Not Found</h1>
          <p className="text-gray-400 mb-6">The property you&apos;re looking for doesn&apos;t exist.</p>
          <Button onClick={() => setCurrentPage('marketplace')}>
            ← Back to Marketplace
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-black min-h-screen pt-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <button 
          onClick={() => setCurrentPage('marketplace')} 
          className="text-gray-400 hover:text-white mb-6 flex items-center transition-colors"
        >
          ← Back to Marketplace
        </button>

        <div className="grid lg:grid-cols-2 gap-8">
          <div>
            <div className="h-64 bg-gradient-to-br from-gray-700 to-gray-900 rounded-lg flex items-center justify-center mb-6">
              <Home className="w-16 h-16 text-gray-400" />
            </div>
            <h1 className="text-3xl font-bold text-white mb-4">{selectedProperty.title}</h1>
            <p className="text-gray-400 mb-6">{selectedProperty.description}</p>
            
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div>
                <p className="text-sm text-gray-400">Location</p>
                <p className="text-lg font-semibold text-white">{selectedProperty.location}</p>
              </div>
              <div>
                <p className="text-sm text-gray-400">Property Type</p>
                <p className="text-lg font-semibold text-white">{selectedProperty.propertyType}</p>
              </div>
              <div>
                <p className="text-sm text-gray-400">Rental Yield</p>
                <p className="text-lg font-semibold text-green-400">{selectedProperty.rentalYield}%</p>
              </div>
              <div>
                <p className="text-sm text-gray-400">Price per Share</p>
                <p className="text-lg font-semibold text-yellow-400">{formatCurrency(selectedProperty.pricePerShare)}</p>
              </div>
            </div>
          </div>

          <GlassCard className="p-6">
            <h3 className="text-xl font-bold text-white mb-4">Investment Details</h3>
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div>
                <p className="text-sm text-gray-400">Total Value</p>
                <p className="text-lg font-bold text-white">{formatCurrency(selectedProperty.totalValue)}</p>
              </div>
              <div>
                <p className="text-sm text-gray-400">Expected Return</p>
                <p className="text-lg font-bold text-green-400">{selectedProperty.expectedReturn}%</p>
              </div>
              <div>
                <p className="text-sm text-gray-400">Min Investment</p>
                <p className="text-lg font-bold text-yellow-400">{selectedProperty.minInvestment} USDC</p>
              </div>
              <div>
                <p className="text-sm text-gray-400">Available Shares</p>
                <p className="text-lg font-bold text-white">{selectedProperty.availableShares}%</p>
              </div>
            </div>

            {stellarConnected ? (
              <Button 
                className="w-full" 
                size="lg" 
                onClick={() => setShowInvestModal(true)}
              >
                <Wallet className="w-5 h-5 mr-2" />
                Invest with Crypto
              </Button>
            ) : (
              <div className="text-center">
                <p className="text-gray-400 text-sm mb-4">Connect your wallet to invest</p>
                <Button 
                  className="w-full" 
                  size="lg" 
                  onClick={() => setShowWalletModal(true)}
                >
                  <Wallet className="w-5 h-5 mr-2" />
                  Connect Wallet
                </Button>
              </div>
            )}
          </GlassCard>
        </div>
      </div>

      {/* Investment Modal */}
      {showInvestModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <GlassCard className="max-w-md w-full p-6">
            <h3 className="text-xl font-bold text-white mb-6">Invest with Crypto</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Select Cryptocurrency</label>
                <select 
                  value={selectedCrypto}
                  onChange={(e) => setSelectedCrypto(e.target.value)}
                  className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-yellow-500"
                >
                  {SUPPORTED_CRYPTOS.map(crypto => (
                    <option key={crypto.symbol} value={crypto.symbol}>
                      {crypto.icon} {crypto.name} ({crypto.symbol})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Amount</label>
                <input
                  type="number"
                  value={investmentAmount}
                  onChange={(e) => setInvestmentAmount(Number(e.target.value))}
                  className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-yellow-500"
                  placeholder={`Enter amount in ${selectedCrypto}`}
                />
                <p className="text-xs text-gray-400 mt-1">
                  Available: {walletBalance[selectedCrypto] || 0} {selectedCrypto}
                </p>
              </div>

              <div className="bg-gray-800/50 rounded-lg p-4 border border-gray-700">
                <h4 className="text-sm font-medium text-white mb-2">Investment Summary</h4>
                <div className="space-y-1 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-400">Property:</span>
                    <span className="text-white">{selectedProperty.title}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Amount:</span>
                    <span className="text-white">{investmentAmount} {selectedCrypto}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Expected Return:</span>
                    <span className="text-green-400">{selectedProperty.expectedReturn}% annually</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex space-x-3 mt-6">
              <Button variant="ghost" className="flex-1" onClick={() => setShowInvestModal(false)}>
                Cancel
              </Button>
              <Button 
                className="flex-1" 
                onClick={processCryptoInvestment}
                disabled={investmentAmount > (walletBalance[selectedCrypto] || 0) || investmentAmount < selectedProperty.minInvestment}
              >
                <Wallet className="w-4 h-4 mr-2" />
                Invest {selectedCrypto}
              </Button>
            </div>
          </GlassCard>
        </div>
      )}

      {/* Investment Modal */}
      <InvestmentModal
        isOpen={showInvestModal}
        onClose={() => setShowInvestModal(false)}
        property={selectedProperty}
        walletBalance={walletBalance}
        onInvest={handleInvestment}
        showToast={showToast}
      />
    </div>
  );
};

export { PropertyDetailPage };
