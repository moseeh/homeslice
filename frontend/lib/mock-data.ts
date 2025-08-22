import { User, Property, Transaction } from './types';

export const mockUser: User = {
  id: 1,
  name: 'John Doe',
  email: 'john@example.com',
  kycStatus: 'verified',
  walletConnected: false,
  stellarAddress: null,
  balances: {}
};

export const mockProperties: Property[] = [
  {
    id: 1,
    title: "Luxury Downtown Apartment Complex",
    location: "Manhattan, New York",
    totalValue: 2500000,
    availableShares: 75,
    totalShares: 100,
    minInvestment: 100,
    expectedReturn: 9.2,
    rentalYield: 8.5,
    propertyType: "Residential",
    description: "Premium apartment complex in the heart of Manhattan with consistent rental demand.",
    pricePerShare: 25000,
    image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=400&h=300&fit=crop"
  },
  {
    id: 2,
    title: "Modern Office Building",
    location: "Austin, Texas",
    totalValue: 1800000,
    availableShares: 60,
    totalShares: 80,
    minInvestment: 150,
    expectedReturn: 8.7,
    rentalYield: 7.2,
    propertyType: "Commercial",
    description: "State-of-the-art office building in Austin's tech district with long-term corporate tenants.",
    pricePerShare: 22500,
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=400&h=300&fit=crop"
  },
  {
    id: 3,
    title: "Beachfront Resort Condos",
    location: "Miami, Florida",
    totalValue: 3200000,
    availableShares: 45,
    totalShares: 120,
    minInvestment: 200,
    expectedReturn: 10.5,
    rentalYield: 9.8,
    propertyType: "Vacation Rental",
    description: "Luxury beachfront condominiums with high vacation rental demand and appreciation potential.",
    pricePerShare: 26667,
    image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=400&h=300&fit=crop"
  },
  {
    id: 4,
    title: "Student Housing Complex",
    location: "Berkeley, California",
    totalValue: 2100000,
    availableShares: 85,
    totalShares: 100,
    minInvestment: 100,
    expectedReturn: 8.9,
    rentalYield: 8.1,
    propertyType: "Student Housing",
    description: "Modern student housing near UC Berkeley campus with guaranteed occupancy and stable returns.",
    pricePerShare: 21000,
    image: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=400&h=300&fit=crop"
  },
  {
    id: 5,
    title: "Industrial Warehouse",
    location: "Phoenix, Arizona",
    totalValue: 1500000,
    availableShares: 70,
    totalShares: 90,
    minInvestment: 125,
    expectedReturn: 7.8,
    rentalYield: 6.9,
    propertyType: "Industrial",
    description: "Strategic warehouse location with e-commerce logistics companies as primary tenants.",
    pricePerShare: 16667,
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=400&h=300&fit=crop"
  }
];

export const mockPortfolio = {
  totalValue: 15750,
  totalInvested: 14500,
  totalReturn: 1250,
  totalReturnPercent: 8.6,
  monthlyIncome: 127.50,
  properties: [
    {
      id: 1,
      name: "Luxury Downtown Apartment Complex",
      location: "Manhattan, New York",
      shares: 2.5,
      invested: 6500,
      currentValue: 7200,
      monthlyIncome: 52.30,
      change: 10.8,
      crypto: 'USDC'
    },
    {
      id: 2,
      name: "Modern Office Building",
      location: "Austin, Texas",
      shares: 1.8,
      invested: 5000,
      currentValue: 5250,
      monthlyIncome: 43.75,
      change: 5.0,
      crypto: 'XLM'
    },
    {
      id: 3,
      name: "Beachfront Resort Property",
      location: "Miami, Florida",
      shares: 1.2,
      invested: 3000,
      currentValue: 3300,
      monthlyIncome: 31.45,
      change: 10.0,
      crypto: 'USDT'
    }
  ]
};

export const SUPPORTED_CRYPTOS = [
  { symbol: 'XLM', name: 'Stellar Lumens', icon: '⭐', color: 'text-blue-400' },
  { symbol: 'USDC', name: 'USD Coin', icon: '🪙', color: 'text-green-400' },
  { symbol: 'USDT', name: 'Tether', icon: '₮', color: 'text-emerald-400' },
  { symbol: 'ETH', name: 'Ethereum', icon: '♦', color: 'text-purple-400' },
  { symbol: 'BTC', name: 'Bitcoin', icon: '₿', color: 'text-orange-400' }
];

export const mockTransactions: Transaction[] = [
  {
    id: 1,
    type: 'investment',
    property: 'Manhattan Apartment Complex',
    amount: 2500,
    crypto: 'USDC',
    date: '2024-01-15',
    status: 'completed'
  },
  {
    id: 2,
    type: 'dividend',
    property: 'Austin Office Building',
    amount: 45.50,
    crypto: 'XLM',
    date: '2024-01-10',
    status: 'completed'
  },
  {
    id: 3,
    type: 'investment',
    property: 'Miami Beach Condos',
    amount: 1800,
    crypto: 'USDT',
    date: '2024-01-08',
    status: 'completed'
  },
  {
    id: 4,
    type: 'dividend',
    property: 'Manhattan Apartment Complex',
    amount: 32.75,
    crypto: 'USDC',
    date: '2024-01-05',
    status: 'completed'
  },
  {
    id: 5,
    type: 'investment',
    property: 'Austin Office Building',
    amount: 1200,
    crypto: 'XLM',
    date: '2024-01-03',
    status: 'pending'
  }
];
