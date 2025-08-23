export interface User {
  id: number;
  name: string;
  email: string;
  kycStatus: 'verified' | 'pending' | 'rejected';
  walletConnected: boolean;
  stellarAddress: string | null;
  balances: Record<string, number>;
  // Soroban authentication fields
  isAuthenticated: boolean;
  createdAt?: number;
  isActive?: boolean;
}

// New interfaces for Soroban authentication
export interface SorobanUserProfile {
  email: string;
  full_name: string;
  stellar_address: string;
  created_at: number;
  is_active: boolean;
}

export interface AuthenticationRequest {
  email: string;
  password: string;
}

export interface RegistrationRequest {
  email: string;
  fullName: string;
  password: string;
  stellarAddress: string;
}

export interface AuthenticationResult {
  success: boolean;
  user?: SorobanUserProfile;
  error?: string;
}

export interface SorobanContractConfig {
  contractId: string;
  networkPassphrase: string;
  rpcUrl: string;
}

export interface Property {
  id: number;
  title: string;
  location: string;
  totalValue: number;
  availableTokens: number;
  totalTokens: number;
  minInvestment: number; // in USDT
  expectedReturn: number;
  rentalYield: number;
  propertyType: string;
  description: string;
  pricePerToken: number;
  image: string;
  images: string[]; // Array of additional images for gallery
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
