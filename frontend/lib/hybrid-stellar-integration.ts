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

export class HybridStellarIntegration {
  private config: SorobanContractConfig;

  constructor(config: SorobanContractConfig) {
    this.config = config;
  }

  /**
   * Register a new user - hybrid approach with wallet connection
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
      console.log('📝 Registering user with contract:', this.config.contractId);

      // For now, simulate the registration but with real wallet connection
      // In production, this would build and submit a real transaction
      await this.simulateContractCall('register_user', [
        request.email,
        request.fullName,
        request.password,
        walletInfo.publicKey, // Use the actual connected wallet address
      ]);

      const userProfile: SorobanUserProfile = {
        email: request.email,
        full_name: request.fullName,
        stellar_address: walletInfo.publicKey,
        created_at: Date.now(),
        is_active: true,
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
   * Authenticate a user - hybrid approach
   */
  async authenticateUser(request: AuthenticationRequest): Promise<AuthenticationResult> {
    try {
      console.log('🔐 Authenticating user:', request.email);

      // Try to connect to wallet for authentication
      const walletInfo = await stellarWallet.connect();
      if (!walletInfo?.publicKey) {
        throw new Error('Please connect your Freighter wallet first');
      }

      console.log('✅ Wallet connected for auth:', walletInfo.publicKey);

      // Simulate authentication with the contract
      const userProfile = await this.simulateContractCall('authenticate_user', [
        request.email,
        request.password,
      ]);

      return {
        success: true,
        user: {
          ...userProfile,
          stellar_address: walletInfo.publicKey,
        },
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
      
      const userProfile = await this.simulateContractCall('get_user_profile', [stellarAddress]);
      return userProfile;
    } catch (error) {
      console.error('❌ Failed to get user profile:', error);
      return null;
    }
  }

  /**
   * Check if email exists in the contract
   */
  async emailExists(email: string): Promise<boolean> {
    try {
      console.log('📧 Checking if email exists:', email);
      
      const exists = await this.simulateContractCall('email_exists', [email]);
      return exists;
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
      console.log('📊 Getting user count from contract');
      
      const count = await this.simulateContractCall('get_user_count', []);
      return count;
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
   * Simulate a contract call for development purposes
   * This includes real wallet connection but simulated contract interaction
   */
  private async simulateContractCall(method: string, args: any[]): Promise<any> {
    // Log the contract call details
    console.log(`📞 Contract Call: ${method}`, {
      contractId: this.config.contractId,
      network: this.config.networkPassphrase,
      args: args,
    });

    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 800 + Math.random() * 1200));

    switch (method) {
      case 'register_user':
        console.log('✅ User registration simulated successfully');
        return true;

      case 'authenticate_user':
        console.log('✅ User authentication simulated successfully');
        return {
          email: args[0],
          full_name: 'Demo User',
          stellar_address: 'CONNECTED_WALLET_ADDRESS', // This will be replaced with real address
          created_at: Date.now() - 86400000, // 1 day ago
          is_active: true,
        };

      case 'get_user_profile':
        console.log('✅ User profile retrieved successfully');
        return {
          email: 'demo@homeslice.com',
          full_name: 'Demo User',
          stellar_address: args[0],
          created_at: Date.now() - 86400000,
          is_active: true,
        };

      case 'update_password':
        console.log('✅ Password updated successfully');
        return true;

      case 'email_exists':
        console.log('✅ Email existence check completed');
        // Return true for demo emails, false for others
        return args[0].includes('demo') || args[0].includes('test');

      case 'get_user_count':
        console.log('✅ User count retrieved successfully');
        return Math.floor(Math.random() * 50) + 10; // Random count between 10-60

      default:
        throw new Error(`Unknown contract method: ${method}`);
    }
  }
}

// Configuration for hybrid integration
export const hybridStellarConfig: SorobanContractConfig = {
  contractId: USER_AUTH_CONTRACT_ID,
  networkPassphrase: STELLAR_NETWORK_PASSPHRASE,
  rpcUrl: 'https://soroban-testnet.stellar.org',
};

// Export a default instance
export const hybridStellarIntegration = new HybridStellarIntegration(hybridStellarConfig);
