'use client';

import React, { useState } from 'react';
import { GlassCard } from '@/components/ui/glass-card';
import { Button } from '@/components/ui/button';
import { WalletModal } from '@/components/ui/wallet-modal';
import { 
  TrendingUp, 
  DollarSign, 
  Wallet, 
  Star, 
  Home, 
  Plus, 
  ArrowUpRight, 
  ArrowDownRight, 
  Eye, 
  EyeOff,
  Search,
  Activity,
  CreditCard
} from 'lucide-react';
import { User, Toast as ToastType } from '@/lib/types';
import { mockPortfolio, SUPPORTED_CRYPTOS } from '@/lib/mock-data';

interface DashboardPageProps {
  user: User | null;
  setCurrentPage: (page: string) => void;
  showToast: (message: string, type: ToastType['type']) => void;
  stellarConnected: boolean;
  setStellarConnected: (connected: boolean) => void;
  walletBalance: Record<string, number>;
  setWalletBalance: React.Dispatch<React.SetStateAction<Record<string, number>>>;
  showWalletModal: boolean;
  setShowWalletModal: (show: boolean) => void;
}

const DashboardPage: React.FC<DashboardPageProps> = ({
  user,
  setCurrentPage,
  showToast,
  stellarConnected,
  setStellarConnected,
  walletBalance,
  setWalletBalance,
  showWalletModal,
  setShowWalletModal
}) => {
  const [showBalances, setShowBalances] = useState(true);

  const formatCurrency = (amount: number) => {
    if (!showBalances) return '****';
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  };

  const formatCrypto = (amount: number, symbol: string) => {
    if (!showBalances) return '****';
    return `${amount.toLocaleString()} ${symbol}`;
  };

  const handleWalletConnect = (walletInfo: { publicKey: string; balance?: Record<string, number> }) => {
    setStellarConnected(true);
    if (walletInfo.balance) {
      setWalletBalance(walletInfo.balance);
    }
    setShowWalletModal(false);
  };

  return (
    <div className="bg-black min-h-screen pt-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-white">Dashboard</h1>
            <p className="text-gray-400">Welcome back, {user?.name}</p>
          </div>
          <div className="flex items-center space-x-4">
            <Button variant="ghost" onClick={() => setShowBalances(!showBalances)}>
              {showBalances ? <EyeOff className="w-4 h-4 mr-2" /> : <Eye className="w-4 h-4 mr-2" />}
              {showBalances ? 'Hide' : 'Show'} Balances
            </Button>
            {stellarConnected && (
              <div className="text-sm text-green-400 flex items-center">
                <div className="w-2 h-2 bg-green-400 rounded-full mr-2 animate-pulse"></div>
                Wallet Connected
              </div>
            )}
          </div>
        </div>

        {/* Top Stats Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <GlassCard className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-400">Total Portfolio</p>
                <p className="text-2xl font-bold text-white">{formatCurrency(mockPortfolio.totalValue)}</p>
                <p className="text-sm text-green-400 flex items-center mt-1">
                  <ArrowUpRight className="w-4 h-4 mr-1" />
                  +{mockPortfolio.totalReturnPercent}%
                </p>
              </div>
              <div className="w-12 h-12 bg-blue-500/20 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-blue-400" />
              </div>
            </div>
          </GlassCard>

          <GlassCard className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-400">Monthly Income</p>
                <p className="text-2xl font-bold text-white">{formatCurrency(mockPortfolio.monthlyIncome)}</p>
                <p className="text-sm text-gray-400">From {mockPortfolio.properties.length} properties</p>
              </div>
              <div className="w-12 h-12 bg-green-500/20 rounded-lg flex items-center justify-center">
                <DollarSign className="w-6 h-6 text-green-400" />
              </div>
            </div>
          </GlassCard>

          <GlassCard className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-400">Total Invested</p>
                <p className="text-2xl font-bold text-white">{formatCurrency(mockPortfolio.totalInvested)}</p>
                <p className="text-sm text-gray-400">Across crypto assets</p>
              </div>
              <div className="w-12 h-12 bg-purple-500/20 rounded-lg flex items-center justify-center">
                <Wallet className="w-6 h-6 text-purple-400" />
              </div>
            </div>
          </GlassCard>

          <GlassCard className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-400">Total Returns</p>
                <p className="text-2xl font-bold text-white">{formatCurrency(mockPortfolio.totalReturn)}</p>
                <p className="text-sm text-green-400">+{mockPortfolio.totalReturnPercent}% gain</p>
              </div>
              <div className="w-12 h-12 bg-yellow-500/20 rounded-lg flex items-center justify-center">
                <Star className="w-6 h-6 text-yellow-400" />
              </div>
            </div>
          </GlassCard>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Properties Portfolio */}
          <div className="lg:col-span-2">
            <GlassCard className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-semibold text-white">My Properties</h2>
                <Button size="sm" onClick={() => setCurrentPage('marketplace')}>
                  <Plus className="w-4 h-4 mr-2" />
                  Add Property
                </Button>
              </div>

              <div className="space-y-4">
                {mockPortfolio.properties.map(property => {
                  const crypto = SUPPORTED_CRYPTOS.find(c => c.symbol === property.crypto);
                  return (
                    <div key={property.id} className="bg-gray-800/50 rounded-lg p-4 border border-gray-700">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center space-x-3">
                          <div className="w-12 h-12 bg-gradient-to-br from-gray-600 to-gray-800 rounded-lg flex items-center justify-center">
                            <Home className="w-6 h-6 text-gray-300" />
                          </div>
                          <div>
                            <h3 className="font-semibold text-white">{property.name}</h3>
                            <p className="text-sm text-gray-400">{property.location}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-lg font-bold text-white">{formatCurrency(property.currentValue)}</p>
                          <p className={`text-sm ${property.change > 0 ? 'text-green-400' : 'text-red-400'} flex items-center justify-end`}>
                            {property.change > 0 ? <ArrowUpRight className="w-3 h-3 mr-1" /> : <ArrowDownRight className="w-3 h-3 mr-1" />}
                            {property.change > 0 ? '+' : ''}{property.change}%
                          </p>
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-4 gap-4 text-sm">
                        <div>
                          <p className="text-gray-400">Shares</p>
                          <p className="font-semibold text-white">{property.shares}</p>
                        </div>
                        <div>
                          <p className="text-gray-400">Invested</p>
                          <p className="font-semibold text-white">{formatCurrency(property.invested)}</p>
                        </div>
                        <div>
                          <p className="text-gray-400">Monthly Income</p>
                          <p className="font-semibold text-green-400">{formatCurrency(property.monthlyIncome)}</p>
                        </div>
                        <div>
                          <p className="text-gray-400">Paid in</p>
                          <p className={`font-semibold ${crypto?.color}`}>{crypto?.symbol}</p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </GlassCard>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Wallet Balance */}
            {stellarConnected && (
              <GlassCard className="p-6">
                <h3 className="text-lg font-semibold text-white mb-4">Wallet Balance</h3>
                <div className="space-y-3">
                  {Object.entries(walletBalance).map(([symbol, amount]) => {
                    const crypto = SUPPORTED_CRYPTOS.find(c => c.symbol === symbol);
                    return (
                      <div key={symbol} className="flex justify-between items-center">
                        <div className="flex items-center space-x-2">
                          <span className="text-lg">{crypto?.icon}</span>
                          <span className="text-white font-medium">{symbol}</span>
                        </div>
                        <span className={`font-semibold ${crypto?.color}`}>
                          {formatCrypto(amount, symbol)}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </GlassCard>
            )}

            {/* Recent Activity */}
            <GlassCard className="p-6">
              <h3 className="text-lg font-semibold text-white mb-4">Recent Activity</h3>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-green-500/20 rounded-full flex items-center justify-center">
                    <ArrowUpRight className="w-4 h-4 text-green-400" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-white">Rental income received</p>
                    <p className="text-xs text-gray-400">2 hours ago</p>
                  </div>
                  <span className="text-sm text-green-400">+$127.50</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-blue-500/20 rounded-full flex items-center justify-center">
                    <Home className="w-4 h-4 text-blue-400" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-white">Property investment</p>
                    <p className="text-xs text-gray-400">1 day ago</p>
                  </div>
                  <span className="text-sm text-yellow-400">2500 USDC</span>
                </div>
              </div>
            </GlassCard>

            {/* Quick Actions */}
            <GlassCard className="p-6">
              <h3 className="text-lg font-semibold text-white mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <Button variant="secondary" className="w-full justify-start" onClick={() => setCurrentPage('marketplace')}>
                  <Search className="w-4 h-4 mr-2" />
                  Browse Properties
                </Button>
                <Button variant="secondary" className="w-full justify-start" onClick={() => setShowWalletModal(true)}>
                  <Wallet className="w-4 h-4 mr-2" />
                  {stellarConnected ? 'Wallet Details' : 'Connect Wallet'}
                </Button>
                <Button variant="secondary" className="w-full justify-start" onClick={() => setCurrentPage('transactions')}>
                  <Activity className="w-4 h-4 mr-2" />
                  View Transactions
                </Button>
              </div>
            </GlassCard>
          </div>
        </div>
      </div>

      {/* Wallet Connection Modal */}
      {showWalletModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <GlassCard className="max-w-md w-full p-6">
            <h3 className="text-xl font-bold text-white mb-6">Connect Stellar Wallet</h3>
            
            {!stellarConnected ? (
              <div className="space-y-4">
                <p className="text-gray-400 text-sm">Connect your Stellar wallet to invest with cryptocurrency</p>
                <div className="space-y-3">
                  <Button className="w-full" onClick={() => setShowWalletModal(true)}>
                    <Wallet className="w-4 h-4 mr-2" />
                    Connect Freighter Wallet
                  </Button>
                  <Button variant="secondary" className="w-full">
                    <CreditCard className="w-4 h-4 mr-2" />
                    Import Private Key
                  </Button>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="text-center">
                  <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Wallet className="w-8 h-8 text-green-400" />
                  </div>
                  <p className="text-white font-semibold">Wallet Connected</p>
                  <p className="text-xs text-gray-400 mt-2 break-all">{user?.stellarAddress}</p>
                </div>
              </div>
            )}

            <div className="flex space-x-3 mt-6">
              <Button variant="ghost" className="flex-1" onClick={() => setShowWalletModal(false)}>
                Close
              </Button>
            </div>
          </GlassCard>
        </div>
      )}

      {/* Wallet Modal */}
      <WalletModal
        isOpen={showWalletModal}
        onClose={() => setShowWalletModal(false)}
        onConnect={handleWalletConnect}
        showToast={showToast}
      />
    </div>
  );
};

export { DashboardPage };
