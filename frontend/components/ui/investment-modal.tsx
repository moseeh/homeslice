'use client';

import React, { useState } from 'react';
import { X, DollarSign, TrendingUp, AlertTriangle, CheckCircle } from 'lucide-react';
import { Button } from './button';
import { GlassCard } from './glass-card';
import { Property } from '@/lib/types';
import { SUPPORTED_CRYPTOS } from '@/lib/mock-data';

interface InvestmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  property: Property;
  walletBalance: Record<string, number>;
  onInvest: (amount: number, crypto: string) => void;
  showToast: (message: string, type: 'success' | 'error' | 'info' | 'warning') => void;
}

const InvestmentModal: React.FC<InvestmentModalProps> = ({
  isOpen,
  onClose,
  property,
  walletBalance,
  onInvest,
  showToast
}) => {
  const [investmentAmount, setInvestmentAmount] = useState(100);
  const [selectedCrypto, setSelectedCrypto] = useState('USDC');
  const [isProcessing, setIsProcessing] = useState(false);
  const [step, setStep] = useState<'input' | 'confirm' | 'processing' | 'success'>('input');

  if (!isOpen) return null;

  const selectedCryptoData = SUPPORTED_CRYPTOS.find(c => c.symbol === selectedCrypto);
  const availableBalance = walletBalance[selectedCrypto] || 0;
  const sharesReceived = Math.floor(investmentAmount / property.pricePerShare);
  const totalCost = sharesReceived * property.pricePerShare;
  const estimatedMonthlyReturn = (totalCost * property.rentalYield / 100) / 12;

  const canInvest = totalCost <= availableBalance && sharesReceived > 0;

  const handleInvestmentChange = (value: string) => {
    const amount = parseFloat(value) || 0;
    setInvestmentAmount(amount);
  };

  const handleCryptoChange = (crypto: string) => {
    setSelectedCrypto(crypto);
  };

  const proceedToConfirm = () => {
    if (!canInvest) {
      showToast('Insufficient balance or invalid amount', 'error');
      return;
    }
    setStep('confirm');
  };

  const processInvestment = async () => {
    setStep('processing');
    setIsProcessing(true);

    try {
      // Simulate processing time
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      onInvest(totalCost, selectedCrypto);
      setStep('success');
      
      setTimeout(() => {
        onClose();
        setStep('input');
        setInvestmentAmount(100);
      }, 3000);
    } catch (error) {
      showToast('Investment failed. Please try again.', 'error');
      setStep('input');
    } finally {
      setIsProcessing(false);
    }
  };

  const resetModal = () => {
    setStep('input');
    setInvestmentAmount(100);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <GlassCard className="w-full max-w-lg p-6 relative max-h-[90vh] overflow-y-auto">
        {/* Close Button */}
        <button
          onClick={resetModal}
          className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="text-center mb-6">
          <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
            <TrendingUp className="w-8 h-8 text-green-400" />
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">Invest in Property</h2>
          <p className="text-gray-400">{property.title}</p>
        </div>

        {step === 'input' && (
          <div className="space-y-6">
            {/* Investment Amount */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Investment Amount
              </label>
              <div className="relative">
                <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="number"
                  value={investmentAmount}
                  onChange={(e) => handleInvestmentChange(e.target.value)}
                  min="1"
                  step="1"
                  className="w-full pl-10 pr-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-yellow-500"
                  placeholder="Enter amount"
                />
              </div>
              <div className="flex justify-between mt-2">
                <span className="text-sm text-gray-400">Min: ${property.pricePerShare}</span>
                <span className="text-sm text-gray-400">
                  Shares: {sharesReceived} | Total: ${totalCost}
                </span>
              </div>
            </div>

            {/* Crypto Selection */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Payment Method
              </label>
              <div className="grid grid-cols-2 gap-3">
                {SUPPORTED_CRYPTOS.slice(0, 4).map((crypto) => (
                  <button
                    key={crypto.symbol}
                    onClick={() => handleCryptoChange(crypto.symbol)}
                    className={`p-3 rounded-lg border transition-colors ${
                      selectedCrypto === crypto.symbol
                        ? 'border-yellow-500 bg-yellow-500/10'
                        : 'border-gray-700 bg-gray-800 hover:bg-gray-700'
                    }`}
                  >
                    <div className="text-left">
                      <p className="text-white font-medium">{crypto.symbol}</p>
                      <p className="text-xs text-gray-400">
                        Balance: {(walletBalance[crypto.symbol] || 0).toLocaleString()}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Investment Summary */}
            <div className="bg-gray-800 rounded-lg p-4">
              <h3 className="text-white font-medium mb-3">Investment Summary</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-400">Shares to receive:</span>
                  <span className="text-white">{sharesReceived}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Price per share:</span>
                  <span className="text-white">${property.pricePerShare}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Total cost:</span>
                  <span className="text-white">${totalCost} {selectedCrypto}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Est. monthly return:</span>
                  <span className="text-green-400">${estimatedMonthlyReturn.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Annual yield:</span>
                  <span className="text-green-400">{property.rentalYield}%</span>
                </div>
              </div>
            </div>

            {/* Warning */}
            {!canInvest && (
              <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-4">
                <div className="flex items-start space-x-3">
                  <AlertTriangle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm text-red-300 font-medium">Cannot proceed</p>
                    <p className="text-xs text-red-200">
                      {totalCost > availableBalance 
                        ? `Insufficient ${selectedCrypto} balance. You need ${totalCost - availableBalance} more.`
                        : 'Invalid investment amount'
                      }
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex space-x-3">
              <Button variant="ghost" onClick={resetModal} className="flex-1">
                Cancel
              </Button>
              <Button 
                onClick={proceedToConfirm} 
                disabled={!canInvest}
                className="flex-1"
              >
                Review Investment
              </Button>
            </div>
          </div>
        )}

        {step === 'confirm' && (
          <div className="space-y-6">
            <div className="text-center">
              <h3 className="text-lg font-semibold text-white mb-2">Confirm Investment</h3>
              <p className="text-gray-400">Please review your investment details</p>
            </div>

            <div className="bg-gray-800 rounded-lg p-4 space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-400">Property:</span>
                <span className="text-white">{property.title}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Investment:</span>
                <span className="text-white">${totalCost} {selectedCrypto}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Shares:</span>
                <span className="text-white">{sharesReceived}</span>
              </div>
            </div>

            <div className="flex space-x-3">
              <Button variant="ghost" onClick={() => setStep('input')} className="flex-1">
                Back
              </Button>
              <Button onClick={processInvestment} className="flex-1">
                Confirm Investment
              </Button>
            </div>
          </div>
        )}

        {step === 'processing' && (
          <div className="text-center py-8">
            <div className="animate-spin rounded-full h-12 w-12 border-2 border-yellow-500 border-t-transparent mx-auto mb-4"></div>
            <h3 className="text-lg font-semibold text-white mb-2">Processing Investment</h3>
            <p className="text-gray-400">Please wait while we process your transaction</p>
          </div>
        )}

        {step === 'success' && (
          <div className="text-center py-8">
            <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="w-8 h-8 text-green-400" />
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">Investment Successful!</h3>
            <p className="text-gray-400">You now own {sharesReceived} shares of {property.title}</p>
          </div>
        )}
      </GlassCard>
    </div>
  );
};

export { InvestmentModal };
