'use client';

import React, { useState } from 'react';
import { GlassCard } from '@/components/ui/glass-card';
import { Button } from '@/components/ui/button';
import { Home, Wallet, ChevronLeft, ChevronRight, ArrowLeft, MapPin, TrendingUp, DollarSign, Users, Calendar, Shield, Star, X, ZoomIn, Image as ImageIcon } from 'lucide-react';
import { Property, User, Toast as ToastType } from '@/lib/types';
import { SUPPORTED_CRYPTOS } from '@/lib/mock-data';
import { formatCurrency } from '@/lib/utils';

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
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [showImageModal, setShowImageModal] = useState(false);
  const [modalImageIndex, setModalImageIndex] = useState(0);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  };

  const processCryptoInvestment = async () => {
    setShowInvestModal(false);
    showToast(`Investment of ${investmentAmount} ${selectedCrypto} processed successfully!`, 'success');

    // Update wallet balance
    setWalletBalance(prev => ({
      ...prev,
      [selectedCrypto]: prev[selectedCrypto] - investmentAmount
    }));
  };

  const nextImage = () => {
    if (selectedProperty && selectedProperty.images) {
      setCurrentImageIndex((prev) =>
        prev === selectedProperty.images.length - 1 ? 0 : prev + 1
      );
    }
  };

  const prevImage = () => {
    if (selectedProperty && selectedProperty.images) {
      setCurrentImageIndex((prev) =>
        prev === 0 ? selectedProperty.images.length - 1 : prev - 1
      );
    }
  };

  const goToImage = (index: number) => {
    setCurrentImageIndex(index);
  };

  const openImageModal = (index: number) => {
    setModalImageIndex(index);
    setShowImageModal(true);
  };

  const closeImageModal = () => {
    setShowImageModal(false);
  };

  const nextModalImage = () => {
    if (selectedProperty && selectedProperty.images) {
      setModalImageIndex((prev) =>
        prev === selectedProperty.images.length - 1 ? 0 : prev + 1
      );
    }
  };

  const prevModalImage = () => {
    if (selectedProperty && selectedProperty.images) {
      setModalImageIndex((prev) =>
        prev === 0 ? selectedProperty.images.length - 1 : prev - 1
      );
    }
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
            {/* Image Gallery */}
            <div className="relative mb-6">
              {/* Main Image */}
              <div className="relative h-80 bg-gradient-to-br from-gray-700 to-gray-900 rounded-lg overflow-hidden">
                <img
                  src={selectedProperty.images?.[currentImageIndex] || selectedProperty.image}
                  alt={`${selectedProperty.title} - Image ${currentImageIndex + 1}`}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.style.display = 'none';
                    const fallback = target.nextElementSibling as HTMLElement;
                    if (fallback) fallback.style.display = 'flex';
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-br from-gray-700 to-gray-900 flex items-center justify-center" style={{ display: 'none' }}>
                  <Home className="w-16 h-16 text-gray-400" />
                </div>

                {/* Navigation Arrows */}
                {selectedProperty.images && selectedProperty.images.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={prevImage}
                      className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full transition-colors"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      type="button"
                      onClick={nextImage}
                      className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full transition-colors"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </>
                )}

                {/* Image Counter */}
                {selectedProperty.images && selectedProperty.images.length > 1 && (
                  <div className="absolute top-4 right-4 bg-black/50 text-white px-3 py-1 rounded-full text-sm">
                    {currentImageIndex + 1} / {selectedProperty.images.length}
                  </div>
                )}
              </div>

              {/* Thumbnail Gallery */}
              {selectedProperty.images && selectedProperty.images.length > 1 && (
                <div className="flex gap-2 mt-4 overflow-x-auto pb-2">
                  {selectedProperty.images.map((image, index) => (
                    <button
                      key={index}
                      type="button"
                      onClick={() => goToImage(index)}
                      className={`flex-shrink-0 w-20 h-16 rounded-lg overflow-hidden border-2 transition-colors ${
                        index === currentImageIndex
                          ? 'border-yellow-500'
                          : 'border-gray-600 hover:border-gray-400'
                      }`}
                    >
                      <img
                        src={image}
                        alt={`${selectedProperty.title} thumbnail ${index + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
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
                <p className="text-sm text-gray-400">Price per Token</p>
                <p className="text-lg font-semibold text-yellow-400">{formatCurrency(selectedProperty.pricePerToken)}</p>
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
                <p className="text-lg font-bold text-yellow-400">{selectedProperty.minInvestment} USDT</p>
              </div>
              <div>
                <p className="text-sm text-gray-400">Available Tokens</p>
                <p className="text-lg font-bold text-white">{selectedProperty.availableTokens}/{selectedProperty.totalTokens}</p>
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

            {/* Property Images Section */}
            <GlassCard className="p-6 mt-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold text-white flex items-center">
                  <ImageIcon className="w-5 h-5 mr-2" />
                  Property Gallery
                </h3>
                <span className="text-sm text-gray-400">
                  {selectedProperty.images?.length || 1} photos
                </span>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {selectedProperty.images?.map((image, index) => (
                  <div
                    key={index}
                    className="relative group cursor-pointer overflow-hidden rounded-lg aspect-video bg-gray-800"
                    onClick={() => openImageModal(index)}
                  >
                    <img
                      src={image}
                      alt={`${selectedProperty.title} - Image ${index + 1}`}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300 flex items-center justify-center">
                      <ZoomIn className="w-6 h-6 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </div>
                    <div className="absolute bottom-2 right-2 bg-black/70 text-white text-xs px-2 py-1 rounded">
                      {index + 1}
                    </div>
                  </div>
                )) || (
                  <div className="col-span-full text-center py-8 text-gray-400">
                    <ImageIcon className="w-12 h-12 mx-auto mb-2 opacity-50" />
                    <p>No additional images available</p>
                  </div>
                )}
              </div>
            </GlassCard>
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

      {/* Image Zoom Modal */}
      {showImageModal && selectedProperty.images && (
        <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4">
          <div className="relative max-w-6xl max-h-full w-full h-full flex items-center justify-center">
            {/* Close Button */}
            <button
              type="button"
              onClick={closeImageModal}
              className="absolute top-4 right-4 z-10 bg-black/50 hover:bg-black/70 text-white p-3 rounded-full transition-colors"
              aria-label="Close image modal"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Navigation Arrows */}
            {selectedProperty.images.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={prevModalImage}
                  className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-3 rounded-full transition-colors z-10"
                  aria-label="Previous image"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <button
                  type="button"
                  onClick={nextModalImage}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-3 rounded-full transition-colors z-10"
                  aria-label="Next image"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              </>
            )}

            {/* Main Image */}
            <div className="relative w-full h-full flex items-center justify-center">
              <img
                src={selectedProperty.images[modalImageIndex]}
                alt={`${selectedProperty.title} - Full size image ${modalImageIndex + 1}`}
                className="max-w-full max-h-full object-contain rounded-lg"
              />

              {/* Image Counter */}
              <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-black/70 text-white px-4 py-2 rounded-full">
                {modalImageIndex + 1} of {selectedProperty.images.length}
              </div>
            </div>

            {/* Thumbnail Strip */}
            {selectedProperty.images.length > 1 && (
              <div className="absolute bottom-4 left-4 right-4 flex justify-center">
                <div className="flex gap-2 bg-black/50 p-2 rounded-lg max-w-md overflow-x-auto">
                  {selectedProperty.images.map((image, index) => (
                    <button
                      key={index}
                      type="button"
                      onClick={() => setModalImageIndex(index)}
                      className={`flex-shrink-0 w-16 h-12 rounded overflow-hidden border-2 transition-colors ${
                        index === modalImageIndex
                          ? 'border-yellow-500'
                          : 'border-gray-600 hover:border-gray-400'
                      }`}
                    >
                      <img
                        src={image}
                        alt={`Thumbnail ${index + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export { PropertyDetailPage };
