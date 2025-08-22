'use client';

import React from 'react';
import { GlassCard } from '@/components/ui/glass-card';
import { ArrowUpRight, DollarSign, Home, Wallet, Activity } from 'lucide-react';

const TransactionsPage: React.FC = () => {
  const mockTransactions = [
    {
      id: 1,
      type: 'investment',
      title: 'Property Investment',
      description: 'Manhattan Apartment Complex',
      amount: '2,500 USDC',
      date: 'Jan 15, 2025',
      status: 'completed',
      icon: Home,
      iconColor: 'text-green-400',
      iconBg: 'bg-green-500/20'
    },
    {
      id: 2,
      type: 'income',
      title: 'Rental Income',
      description: 'Monthly distribution',
      amount: '+43.75 USDC',
      date: 'Jan 1, 2025',
      status: 'completed',
      icon: DollarSign,
      iconColor: 'text-blue-400',
      iconBg: 'bg-blue-500/20'
    },
    {
      id: 3,
      type: 'investment',
      title: 'Property Investment',
      description: 'Austin Office Building',
      amount: '1,800 XLM',
      date: 'Dec 28, 2024',
      status: 'completed',
      icon: Home,
      iconColor: 'text-green-400',
      iconBg: 'bg-green-500/20'
    },
    {
      id: 4,
      type: 'income',
      title: 'Rental Income',
      description: 'Monthly distribution',
      amount: '+52.30 USDC',
      date: 'Dec 1, 2024',
      status: 'completed',
      icon: DollarSign,
      iconColor: 'text-blue-400',
      iconBg: 'bg-blue-500/20'
    },
    {
      id: 5,
      type: 'wallet',
      title: 'Wallet Connected',
      description: 'Stellar wallet connection',
      amount: '',
      date: 'Nov 15, 2024',
      status: 'completed',
      icon: Wallet,
      iconColor: 'text-purple-400',
      iconBg: 'bg-purple-500/20'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'text-green-400';
      case 'pending':
        return 'text-yellow-400';
      case 'failed':
        return 'text-red-400';
      default:
        return 'text-gray-400';
    }
  };

  const getAmountColor = (amount: string) => {
    if (amount.startsWith('+')) {
      return 'text-green-400';
    } else if (amount.includes('USDC') || amount.includes('XLM')) {
      return 'text-white';
    }
    return 'text-gray-400';
  };

  return (
    <div className="bg-black min-h-screen pt-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Transaction History</h1>
          <p className="text-gray-400">Track all your investments and earnings</p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-8">
          <GlassCard className="p-6">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-green-500/20 rounded-lg flex items-center justify-center">
                <ArrowUpRight className="w-5 h-5 text-green-400" />
              </div>
              <div>
                <p className="text-sm text-gray-400">Total Invested</p>
                <p className="text-xl font-bold text-white">$14,500</p>
              </div>
            </div>
          </GlassCard>

          <GlassCard className="p-6">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-blue-500/20 rounded-lg flex items-center justify-center">
                <DollarSign className="w-5 h-5 text-blue-400" />
              </div>
              <div>
                <p className="text-sm text-gray-400">Total Earned</p>
                <p className="text-xl font-bold text-white">$1,250</p>
              </div>
            </div>
          </GlassCard>

          <GlassCard className="p-6">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-purple-500/20 rounded-lg flex items-center justify-center">
                <Activity className="w-5 h-5 text-purple-400" />
              </div>
              <div>
                <p className="text-sm text-gray-400">Transactions</p>
                <p className="text-xl font-bold text-white">{mockTransactions.length}</p>
              </div>
            </div>
          </GlassCard>

          <GlassCard className="p-6">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-yellow-500/20 rounded-lg flex items-center justify-center">
                <Home className="w-5 h-5 text-yellow-400" />
              </div>
              <div>
                <p className="text-sm text-gray-400">Properties</p>
                <p className="text-xl font-bold text-white">2</p>
              </div>
            </div>
          </GlassCard>
        </div>

        <GlassCard className="p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-semibold text-white">Recent Transactions</h2>
            <div className="flex space-x-2">
              <select className="px-3 py-1 bg-gray-800 border border-gray-700 rounded-lg text-white text-sm focus:outline-none focus:ring-2 focus:ring-yellow-500">
                <option value="all">All Types</option>
                <option value="investment">Investments</option>
                <option value="income">Income</option>
                <option value="wallet">Wallet</option>
              </select>
              <select className="px-3 py-1 bg-gray-800 border border-gray-700 rounded-lg text-white text-sm focus:outline-none focus:ring-2 focus:ring-yellow-500">
                <option value="all">All Time</option>
                <option value="week">This Week</option>
                <option value="month">This Month</option>
                <option value="year">This Year</option>
              </select>
            </div>
          </div>

          <div className="space-y-4">
            {mockTransactions.map((transaction) => {
              const IconComponent = transaction.icon;
              return (
                <div key={transaction.id} className="flex justify-between items-center py-4 border-b border-gray-700 last:border-b-0">
                  <div className="flex items-center space-x-4">
                    <div className={`w-12 h-12 ${transaction.iconBg} rounded-full flex items-center justify-center`}>
                      <IconComponent className={`w-6 h-6 ${transaction.iconColor}`} />
                    </div>
                    <div>
                      <p className="text-white font-medium">{transaction.title}</p>
                      <p className="text-sm text-gray-400">{transaction.description}</p>
                      <p className="text-xs text-gray-500">{transaction.date}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    {transaction.amount && (
                      <p className={`font-semibold ${getAmountColor(transaction.amount)}`}>
                        {transaction.amount}
                      </p>
                    )}
                    <p className={`text-sm capitalize ${getStatusColor(transaction.status)}`}>
                      {transaction.status}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-6 text-center">
            <button className="text-yellow-500 hover:text-yellow-400 text-sm font-medium">
              Load More Transactions
            </button>
          </div>
        </GlassCard>
      </div>
    </div>
  );
};

export { TransactionsPage };
