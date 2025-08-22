export interface User {
  id: number;
  name: string;
  email: string;
  kycStatus: 'verified' | 'pending' | 'rejected';
  walletConnected: boolean;
  stellarAddress: string | null;
  balances: Record<string, number>;
}

export interface Property {
  id: number;
  title: string;
  location: string;
  totalValue: number;
  availableShares: number;
  totalShares: number;
  minInvestment: number;
  expectedReturn: number;
  rentalYield: number;
  propertyType: string;
  description: string;
  pricePerShare: number;
  image: string;
}

export interface PortfolioProperty {
  id: number;
  name: string;
  location: string;
  shares: number;
  invested: number;
  currentValue: number;
  monthlyIncome: number;
  change: number;
  crypto: string;
}

export interface Portfolio {
  totalValue: number;
  totalInvested: number;
  totalReturn: number;
  totalReturnPercent: number;
  monthlyIncome: number;
  properties: PortfolioProperty[];
}

export interface Transaction {
  id: number;
  type: 'investment' | 'dividend' | 'withdrawal';
  property: string;
  amount: number;
  crypto: string;
  date: string;
  status: 'completed' | 'pending' | 'failed';
}

export interface Toast {
  id: number;
  message: string;
  type: 'info' | 'success' | 'error' | 'warning';
}

export interface Crypto {
  symbol: string;
  name: string;
  icon: string;
  color: string;
}
