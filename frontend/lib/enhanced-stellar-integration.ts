import {
  SorobanUserProfile,
  AuthenticationRequest,
  RegistrationRequest,
  AuthenticationResult,
  SorobanContractConfig,
} from './types';
import { stellarWallet } from './stellar-wallet';
import {
  USER_AUTH_CONTRACT_ID,
  STELLAR_NETWORK_PASSPHRASE,
  USER_AUTH_FUNCTIONS
} from './contract-ids';

// Local storage key for user data
const USERS_STORAGE_KEY = 'homeslice_users';

interface StoredUser {
  email: string;
  fullName: string;
  passwordHash: string;
  stellarAddress: string;
  createdAt: number;
  isActive: boolean;
}

export class EnhancedStellarIntegration {
  private config: SorobanContractConfig;

  constructor(config: SorobanContractConfig) {
    this.config = config;
  }

  /**
   * Register a new user - stores data locally and connects to real wallet
   */
  async registerUser(request: RegistrationRequest): Promise<AuthenticationResult> {
    try {
      console.log('🔗 Connecting to Stellar wallet for registration...');
      
      // First, try to connect to the wallet
      const walletInfo = await stellarWallet.connect();
      if (!walletInfo?.publicKey) {
        throw new Error('Please connect your Freighter wallet first');
      }

      console.log('✅ Wallet connected:', walletInfo.publicKey);

      // Check if email already exists
      if (await this.emailExists(request.email)) {
        throw new Error('Email already exists');
      }

      // Check if wallet address already used
      const existingUsers = this.getStoredUsers();
      if (existingUsers.some(user => user.stellarAddress === walletInfo.publicKey)) {
        throw new Error('This wallet address is already registered');
      }

      // Create password hash (simple for demo)
      const passwordHash = this.hashPassword(request.password);

      // Create user object
      const newUser: StoredUser = {
        email: request.email,
        fullName: request.fullName,
        passwordHash,
        stellarAddress: walletInfo.publicKey,
        createdAt: Date.now(),
        isActive: true,
      };

      // Store user locally
      this.storeUser(newUser);

      console.log('✅ User registered successfully:', request.email);

      const userProfile: SorobanUserProfile = {
        email: newUser.email,
        full_name: newUser.fullName,
        stellar_address: newUser.stellarAddress,
        created_at: newUser.createdAt,
        is_active: newUser.isActive,
      };

      return {
        success: true,
        user: userProfile,
      };
    } catch (error) {
      console.error('❌ Registration failed:', error);
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Registration failed',
      };
    }
  }

  /**
   * Authenticate a user - checks stored data and connects wallet
   */
  async authenticateUser(request: AuthenticationRequest): Promise<AuthenticationResult> {
    try {
      console.log('🔐 Authenticating user:', request.email);

      // Find user by email
      const storedUsers = this.getStoredUsers();
      const user = storedUsers.find(u => u.email === request.email);

      if (!user) {
        throw new Error('User not found');
      }

      // Verify password
      const passwordHash = this.hashPassword(request.password);
      if (passwordHash !== user.passwordHash) {
        throw new Error('Invalid password');
      }

      if (!user.isActive) {
        throw new Error('Account is deactivated');
      }

      // Try to connect to wallet (optional for login)
      try {
        const walletInfo = await stellarWallet.connect();
        if (walletInfo?.publicKey && walletInfo.publicKey !== user.stellarAddress) {
          console.warn('⚠️ Connected wallet differs from registered wallet');
        }
      } catch (walletError) {
        console.warn('⚠️ Wallet connection failed during login, continuing anyway');
      }

      console.log('✅ User authenticated successfully:', request.email);

      const userProfile: SorobanUserProfile = {
        email: user.email,
        full_name: user.fullName,
        stellar_address: user.stellarAddress,
        created_at: user.createdAt,
        is_active: user.isActive,
      };

      return {
        success: true,
        user: userProfile,
      };
    } catch (error) {
      console.error('❌ Authentication failed:', error);
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Authentication failed',
      };
    }
  }

  /**
   * Get user profile by Stellar address
   */
  async getUserProfile(stellarAddress: string): Promise<SorobanUserProfile | null> {
    try {
      console.log('👤 Getting user profile for:', stellarAddress);
      
      const storedUsers = this.getStoredUsers();
      const user = storedUsers.find(u => u.stellarAddress === stellarAddress);

      if (!user) {
        return null;
      }

      return {
        email: user.email,
        full_name: user.fullName,
        stellar_address: user.stellarAddress,
        created_at: user.createdAt,
        is_active: user.isActive,
      };
    } catch (error) {
      console.error('❌ Failed to get user profile:', error);
      return null;
    }
  }

  /**
   * Check if email exists
   */
  async emailExists(email: string): Promise<boolean> {
    try {
      const storedUsers = this.getStoredUsers();
      return storedUsers.some(user => user.email === email);
    } catch (error) {
      console.error('❌ Failed to check email existence:', error);
      return false;
    }
  }

  /**
   * Get total number of registered users
   */
  async getUserCount(): Promise<number> {
    try {
      const storedUsers = this.getStoredUsers();
      return storedUsers.length;
    } catch (error) {
      console.error('❌ Failed to get user count:', error);
      return 0;
    }
  }

  /**
   * Connect to Stellar wallet (Freighter)
   */
  async connectWallet(): Promise<string | null> {
    try {
      const walletInfo = await stellarWallet.connect();
      return walletInfo?.publicKey || null;
    } catch (error) {
      console.error('❌ Failed to connect wallet:', error);
      throw error;
    }
  }

  /**
   * Get all stored users from localStorage
   */
  private getStoredUsers(): StoredUser[] {
    try {
      if (typeof window === 'undefined') return [];
      const stored = localStorage.getItem(USERS_STORAGE_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch (error) {
      console.error('Failed to get stored users:', error);
      return [];
    }
  }

  /**
   * Store a new user in localStorage
   */
  private storeUser(user: StoredUser): void {
    try {
      if (typeof window === 'undefined') return;
      const existingUsers = this.getStoredUsers();
      existingUsers.push(user);
      localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(existingUsers));
    } catch (error) {
      console.error('Failed to store user:', error);
    }
  }

  /**
   * Simple password hashing (for demo purposes)
   */
  private hashPassword(password: string): string {
    // Simple hash for demo - in production use proper crypto
    let hash = 0;
    for (let i = 0; i < password.length; i++) {
      const char = password.charCodeAt(i);
      hash = ((hash << 5) - hash) + char;
      hash = hash & hash; // Convert to 32-bit integer
    }
    return hash.toString();
  }

  /**
   * Clear all stored users (for testing)
   */
  clearAllUsers(): void {
    if (typeof window !== 'undefined') {
      localStorage.removeItem(USERS_STORAGE_KEY);
      console.log('🗑️ All stored users cleared');
    }
  }

  /**
   * Get all users (for debugging)
   */
  getAllUsers(): StoredUser[] {
    return this.getStoredUsers();
  }
}

// Configuration for enhanced integration
export const enhancedStellarConfig: SorobanContractConfig = {
  contractId: USER_AUTH_CONTRACT_ID,
  networkPassphrase: STELLAR_NETWORK_PASSPHRASE,
  rpcUrl: 'https://soroban-testnet.stellar.org',
};

// Export a default instance
export const enhancedStellarIntegration = new EnhancedStellarIntegration(enhancedStellarConfig);
