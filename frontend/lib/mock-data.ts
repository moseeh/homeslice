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
    availableTokens: 75,
    totalTokens: 100,
    minInvestment: 50, // 50 USDT
    expectedReturn: 9.2,
    rentalYield: 8.5,
    propertyType: "Residential",
    description: "Premium apartment complex in the heart of Manhattan with consistent rental demand and high-end amenities.",
    pricePerToken: 25000,
    image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=600&h=400&fit=crop&auto=format",
    images: [
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&h=600&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&h=600&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&h=600&fit=crop&auto=format"
    ]
  },
  {
    id: 2,
    title: "Modern Office Building",
    location: "Austin, Texas",
    totalValue: 1800000,
    availableTokens: 60,
    totalTokens: 80,
    minInvestment: 75, // 75 USDT
    expectedReturn: 8.7,
    rentalYield: 7.2,
    propertyType: "Commercial",
    description: "State-of-the-art office building in Austin's tech district with long-term corporate tenants and modern facilities.",
    pricePerToken: 22500,
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600&h=400&fit=crop&auto=format",
    images: [
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=600&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=600&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=800&h=600&fit=crop&auto=format"
    ]
  },
  {
    id: 3,
    title: "Beachfront Resort Condos",
    location: "Miami, Florida",
    totalValue: 3200000,
    availableTokens: 45,
    totalTokens: 120,
    minInvestment: 100, // 100 USDT
    expectedReturn: 10.5,
    rentalYield: 9.8,
    propertyType: "Vacation Rental",
    description: "Luxury beachfront condominiums with high vacation rental demand and exceptional appreciation potential.",
    pricePerToken: 26667,
    image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=600&h=400&fit=crop&auto=format",
    images: [
      "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&h=600&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&h=600&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&h=600&fit=crop&auto=format"
    ]
  },
  {
    id: 4,
    title: "Student Housing Complex",
    location: "Berkeley, California",
    totalValue: 2100000,
    availableTokens: 85,
    totalTokens: 100,
    minInvestment: 25, // 25 USDT
    expectedReturn: 8.9,
    rentalYield: 8.1,
    propertyType: "Student Housing",
    description: "Modern student housing near UC Berkeley campus with guaranteed occupancy and stable rental returns.",
    pricePerToken: 21000,
    image: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=600&h=400&fit=crop&auto=format",
    images: [
      "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=800&h=600&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&h=600&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&h=600&fit=crop&auto=format"
    ]
  },
  {
    id: 5,
    title: "Industrial Warehouse",
    location: "Phoenix, Arizona",
    totalValue: 1500000,
    availableTokens: 70,
    totalTokens: 90,
    minInvestment: 60, // 60 USDT
    expectedReturn: 7.8,
    rentalYield: 6.9,
    propertyType: "Industrial",
    description: "Strategic warehouse location with e-commerce logistics companies as primary tenants and growth potential.",
    pricePerToken: 16667,
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=600&h=400&fit=crop&auto=format",
    images: [
      "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&h=600&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&h=600&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1587293852726-70cdb56c2866?w=800&h=600&fit=crop&auto=format"
    ]
  },
  {
    id: 6,
    title: "Luxury Shopping Mall",
    location: "Los Angeles, California",
    totalValue: 4500000,
    availableTokens: 30,
    totalTokens: 150,
    minInvestment: 150, // 150 USDT
    expectedReturn: 11.2,
    rentalYield: 10.5,
    propertyType: "Retail",
    description: "Premium shopping center in Beverly Hills with high-end retail tenants and consistent foot traffic.",
    pricePerToken: 30000,
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600&h=400&fit=crop&auto=format",
    images: [
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&h=600&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?w=800&h=600&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1567449303078-57ad995bd17a?w=800&h=600&fit=crop&auto=format"
    ]
  },
  {
    id: 7,
    title: "Suburban Family Homes",
    location: "Dallas, Texas",
    totalValue: 1200000,
    availableTokens: 95,
    totalTokens: 120,
    minInvestment: 40, // 40 USDT
    expectedReturn: 7.5,
    rentalYield: 6.8,
    propertyType: "Residential",
    description: "Collection of single-family homes in growing suburban area with strong rental demand from families.",
    pricePerToken: 10000,
    image: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=600&h=400&fit=crop&auto=format",
    images: [
      "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=800&h=600&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=800&h=600&fit=crop&auto=format"
    ]
  },
  {
    id: 8,
    title: "Tech Campus Building",
    location: "Seattle, Washington",
    totalValue: 3800000,
    availableTokens: 25,
    totalTokens: 100,
    minInvestment: 200, // 200 USDT
    expectedReturn: 9.8,
    rentalYield: 8.9,
    propertyType: "Commercial",
    description: "Modern office complex in Seattle's tech corridor with major technology companies as anchor tenants.",
    pricePerToken: 38000,
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&h=400&fit=crop&auto=format",
    images: [
      "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=600&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=600&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=800&h=600&fit=crop&auto=format"
    ]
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
      tokens: 2.5,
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
      tokens: 1.8,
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
      tokens: 1.2,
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
