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

// Import actual Stellar SDK
import * as StellarSdk from '@stellar/stellar-sdk';

const {
  TransactionBuilder,
  Networks,
  Operation,
  Account,
  Keypair,
  Address,
  nativeToScVal,
  scValToNative,
} = StellarSdk;

export class RealStellarIntegration {
  private config: SorobanContractConfig;
  private server: StellarSdk.SorobanRpc.Server;

  constructor(config: SorobanContractConfig) {
    this.config = config;
    this.server = new StellarSdk.SorobanRpc.Server(config.rpcUrl);
  }

  /**
   * Register a new user on the Soroban smart contract
   */
  async registerUser(request: RegistrationRequest): Promise<AuthenticationResult> {
    try {
      console.log('Registering user with Soroban contract:', request);

      // Connect to wallet first
      const walletInfo = await stellarWallet.connect();
      if (!walletInfo?.publicKey) {
        throw new Error('Wallet not connected');
      }

      // Build the transaction
      const account = await this.server.getAccount(walletInfo.publicKey);
      const sourceAccount = new Account(account.accountId(), account.sequenceNumber());

      const transaction = new TransactionBuilder(sourceAccount, {
        fee: '100000',
        networkPassphrase: this.config.networkPassphrase,
      })
        .addOperation(
          Operation.invokeContract({
            contract: this.config.contractId,
            method: USER_AUTH_FUNCTIONS.REGISTER_USER,
            args: [
              nativeToScVal(request.email, { type: 'string' }),
              nativeToScVal(request.fullName, { type: 'string' }),
              nativeToScVal(request.password, { type: 'string' }),
              nativeToScVal(Address.fromString(request.stellarAddress), { type: 'address' }),
            ],
          })
        )
        .setTimeout(30)
        .build();

      // Sign and submit transaction
      const signedXdr = await stellarWallet.signTransaction(
        transaction.toXDR(),
        this.config.networkPassphrase
      );

      if (!signedXdr) {
        throw new Error('Transaction signing failed');
      }

      const signedTransaction = TransactionBuilder.fromXDR(signedXdr, this.config.networkPassphrase);
      const result = await this.server.sendTransaction(signedTransaction);

      if (result.status === 'ERROR') {
        throw new Error(`Transaction failed: ${result.errorResult}`);
      }

      // Create user profile from successful registration
      const userProfile: SorobanUserProfile = {
        email: request.email,
        full_name: request.fullName,
        stellar_address: request.stellarAddress,
        created_at: Date.now(),
        is_active: true,
      };

      return {
        success: true,
        user: userProfile,
      };
    } catch (error) {
      console.error('Registration failed:', error);
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Registration failed',
      };
    }
  }

  /**
   * Authenticate a user with the Soroban smart contract
   */
  async authenticateUser(request: AuthenticationRequest): Promise<AuthenticationResult> {
    try {
      console.log('Authenticating user with Soroban contract:', request.email);

      // Connect to wallet first
      const walletInfo = await stellarWallet.connect();
      if (!walletInfo?.publicKey) {
        throw new Error('Wallet not connected');
      }

      // Build the transaction
      const account = await this.server.getAccount(walletInfo.publicKey);
      const sourceAccount = new Account(account.accountId(), account.sequenceNumber());

      const transaction = new TransactionBuilder(sourceAccount, {
        fee: '100000',
        networkPassphrase: this.config.networkPassphrase,
      })
        .addOperation(
          Operation.invokeContract({
            contract: this.config.contractId,
            method: USER_AUTH_FUNCTIONS.AUTHENTICATE_USER,
            args: [
              nativeToScVal(request.email, { type: 'string' }),
              nativeToScVal(request.password, { type: 'string' }),
            ],
          })
        )
        .setTimeout(30)
        .build();

      // Sign and submit transaction
      const signedXdr = await stellarWallet.signTransaction(
        transaction.toXDR(),
        this.config.networkPassphrase
      );

      if (!signedXdr) {
        throw new Error('Transaction signing failed');
      }

      const signedTransaction = TransactionBuilder.fromXDR(signedXdr, this.config.networkPassphrase);
      const result = await this.server.sendTransaction(signedTransaction);

      if (result.status === 'ERROR') {
        throw new Error(`Authentication failed: ${result.errorResult}`);
      }

      // Parse the result to get user profile
      // Note: You'll need to implement proper result parsing based on your contract's return format
      const userProfile: SorobanUserProfile = {
        email: request.email,
        full_name: 'User', // This should come from the contract result
        stellar_address: walletInfo.publicKey,
        created_at: Date.now(),
        is_active: true,
      };

      return {
        success: true,
        user: userProfile,
      };
    } catch (error) {
      console.error('Authentication failed:', error);
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Authentication failed',
      };
    }
  }

  /**
   * Get user profile by Stellar address (read-only operation)
   */
  async getUserProfile(stellarAddress: string): Promise<SorobanUserProfile | null> {
    try {
      console.log('Getting user profile from Soroban contract:', stellarAddress);

      // For read-only operations, we can simulate the call
      const result = await this.server.simulateTransaction(
        new TransactionBuilder(
          new Account('GAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAWHF', '0'),
          {
            fee: '100',
            networkPassphrase: this.config.networkPassphrase,
          }
        )
          .addOperation(
            Operation.invokeContract({
              contract: this.config.contractId,
              method: USER_AUTH_FUNCTIONS.GET_USER_PROFILE,
              args: [nativeToScVal(Address.fromString(stellarAddress), { type: 'address' })],
            })
          )
          .setTimeout(30)
          .build()
      );

      if (result.error) {
        throw new Error(`Contract call failed: ${result.error}`);
      }

      // Parse the result - you'll need to implement proper parsing based on your contract's return format
      // This is a simplified example
      return {
        email: 'user@example.com', // Parse from result
        full_name: 'User Name', // Parse from result
        stellar_address: stellarAddress,
        created_at: Date.now(),
        is_active: true,
      };
    } catch (error) {
      console.error('Failed to get user profile:', error);
      return null;
    }
  }

  /**
   * Check if email exists in the contract (read-only operation)
   */
  async emailExists(email: string): Promise<boolean> {
    try {
      console.log('Checking if email exists:', email);

      const result = await this.server.simulateTransaction(
        new TransactionBuilder(
          new Account('GAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAWHF', '0'),
          {
            fee: '100',
            networkPassphrase: this.config.networkPassphrase,
          }
        )
          .addOperation(
            Operation.invokeContract({
              contract: this.config.contractId,
              method: USER_AUTH_FUNCTIONS.EMAIL_EXISTS,
              args: [nativeToScVal(email, { type: 'string' })],
            })
          )
          .setTimeout(30)
          .build()
      );

      if (result.error) {
        throw new Error(`Contract call failed: ${result.error}`);
      }

      // Parse the boolean result
      return scValToNative(result.result!.retval);
    } catch (error) {
      console.error('Failed to check email existence:', error);
      return false;
    }
  }

  /**
   * Get total number of registered users (read-only operation)
   */
  async getUserCount(): Promise<number> {
    try {
      console.log('Getting user count from contract');

      const result = await this.server.simulateTransaction(
        new TransactionBuilder(
          new Account('GAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAWHF', '0'),
          {
            fee: '100',
            networkPassphrase: this.config.networkPassphrase,
          }
        )
          .addOperation(
            Operation.invokeContract({
              contract: this.config.contractId,
              method: USER_AUTH_FUNCTIONS.GET_USER_COUNT,
              args: [],
            })
          )
          .setTimeout(30)
          .build()
      );

      if (result.error) {
        throw new Error(`Contract call failed: ${result.error}`);
      }

      // Parse the number result
      return scValToNative(result.result!.retval);
    } catch (error) {
      console.error('Failed to get user count:', error);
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
      console.error('Failed to connect wallet:', error);
      throw error;
    }
  }
}

// Default configuration for production
export const realStellarConfig: SorobanContractConfig = {
  contractId: USER_AUTH_CONTRACT_ID,
  networkPassphrase: STELLAR_NETWORK_PASSPHRASE,
  rpcUrl: 'https://soroban-testnet.stellar.org',
};

// Export a default instance
export const realStellarIntegration = new RealStellarIntegration(realStellarConfig);
