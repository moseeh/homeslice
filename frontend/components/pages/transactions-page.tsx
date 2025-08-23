'use client';

import React, { useState, useMemo } from 'react';
import { GlassCard } from '@/components/ui/glass-card';
import { ArrowUpRight, DollarSign, Home, Wallet, Activity, Download, Filter } from 'lucide-react';

const TransactionsPage: React.FC = () => {
  const [typeFilter, setTypeFilter] = useState('all');
  const [timeFilter, setTimeFilter] = useState('all');
  const [displayedTransactions, setDisplayedTransactions] = useState(5);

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

  // Filter transactions based on selected filters
  const filteredTransactions = useMemo(() => {
    let filtered = mockTransactions;

    // Type filter
    if (typeFilter !== 'all') {
      filtered = filtered.filter(transaction => transaction.type === typeFilter);
    }

    // Time filter (simplified for demo)
    if (timeFilter !== 'all') {
      const now = new Date();
      filtered = filtered.filter(transaction => {
        const transactionDate = new Date(transaction.date);
        switch (timeFilter) {
          case 'week':
            return (now.getTime() - transactionDate.getTime()) <= 7 * 24 * 60 * 60 * 1000;
          case 'month':
            return (now.getTime() - transactionDate.getTime()) <= 30 * 24 * 60 * 60 * 1000;
          case 'year':
            return (now.getTime() - transactionDate.getTime()) <= 365 * 24 * 60 * 60 * 1000;
          default:
            return true;
        }
      });
    }

    return filtered;
  }, [typeFilter, timeFilter, mockTransactions]);

  const loadMoreTransactions = () => {
    setDisplayedTransactions(prev => prev + 5);
  };

  const exportTransactions = () => {
    // Simple CSV export simulation
    const csvContent = [
      'Date,Type,Description,Amount,Status',
      ...filteredTransactions.map(t =>
        `${t.date},${t.type},${t.description},${t.amount},${t.status}`
      )
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'transactions.csv';
    a.click();
    window.URL.revokeObjectURL(url);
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
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
            <div>
              <h2 className="text-xl font-semibold text-white">Transaction History</h2>
              <p className="text-sm text-gray-400">
                Showing {Math.min(displayedTransactions, filteredTransactions.length)} of {filteredTransactions.length} transactions
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-2">
              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                className="px-3 py-1 bg-gray-800 border border-gray-700 rounded-lg text-white text-sm focus:outline-none focus:ring-2 focus:ring-yellow-500"
              >
                <option value="all">All Types</option>
                <option value="investment">Investments</option>
                <option value="income">Income</option>
                <option value="wallet">Wallet</option>
              </select>
              <select
                value={timeFilter}
                onChange={(e) => setTimeFilter(e.target.value)}
                className="px-3 py-1 bg-gray-800 border border-gray-700 rounded-lg text-white text-sm focus:outline-none focus:ring-2 focus:ring-yellow-500"
              >
                <option value="all">All Time</option>
                <option value="week">This Week</option>
                <option value="month">This Month</option>
                <option value="year">This Year</option>
              </select>
              <button
                onClick={exportTransactions}
                className="px-3 py-1 bg-yellow-500 text-black rounded-lg text-sm font-medium hover:bg-yellow-600 transition-colors flex items-center"
              >
                <Download className="w-4 h-4 mr-1" />
                Export
              </button>
            </div>
          </div>

          <div className="space-y-4">
            {filteredTransactions.slice(0, displayedTransactions).map((transaction) => {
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

          {displayedTransactions < filteredTransactions.length && (
            <div className="mt-6 text-center">
              <button
                onClick={loadMoreTransactions}
                className="text-yellow-500 hover:text-yellow-400 text-sm font-medium"
              >
                Load More Transactions ({filteredTransactions.length - displayedTransactions} remaining)
              </button>
            </div>
          )}

          {filteredTransactions.length === 0 && (
            <div className="text-center py-8">
              <Activity className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-400">No transactions found for the selected filters</p>
            </div>
          )}
        </GlassCard>
      </div>
    </div>
  );
};

export { TransactionsPage };
