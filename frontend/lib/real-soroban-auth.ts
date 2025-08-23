import {
  SorobanUserProfile,
  AuthenticationRequest,
  RegistrationRequest,
  AuthenticationResult,
} from './types';
import { stellarWallet } from './stellar-wallet';
import {
  USER_AUTH_CONTRACT_ID,
  STELLAR_NETWORK_PASSPHRASE,
  USER_AUTH_FUNCTIONS
} from './contract-ids';
import {
  SorobanRpc,
  TransactionBuilder,
  Networks,
  Operation,
  Account,
  Keypair,
  xdr,
  Address,
  nativeToScVal,
  scValToNative
} from '@stellar/stellar-sdk';

// Freighter wallet interface
declare global {
  interface Window {
    freighter?: {
      getPublicKey(): Promise<string>;
      isConnected(): Promise<boolean>;
      requestAccess(): Promise<void>;
      signTransaction(xdr: string, network?: string): Promise<string>;
      getNetwork(): Promise<string>;
    };
  }
}

/**
 * Real Soroban Authentication Service
 * This service makes actual calls to the deployed smart contracts
 */
export class RealSorobanAuthService {
  private contractId: string;
  private networkPassphrase: string;
  private server: SorobanRpc.Server;

  constructor() {
    this.contractId = USER_AUTH_CONTRACT_ID;
    this.networkPassphrase = STELLAR_NETWORK_PASSPHRASE;
    this.server = new SorobanRpc.Server('https://soroban-testnet.stellar.org');
  }

  /**
   * Register a new user on the Soroban smart contract
   */
  async registerUser(request: RegistrationRequest): Promise<AuthenticationResult> {
    try {
      console.log('🚀 Registering user with real Soroban contract:', request.email);

      // Get wallet info
      const walletInfo = await stellarWallet.getWalletInfo();
      if (!walletInfo) {
        throw new Error('Wallet not connected');
      }

      // Call the smart contract using Freighter wallet
      const result = await this.invokeContract(
        USER_AUTH_FUNCTIONS.REGISTER_USER,
        {
          email: request.email,
          full_name: request.fullName,
          password: request.password,
          stellar_address: walletInfo.publicKey,
        },
        true // send transaction
      );

      if (result) {
        // Get the user profile after successful registration
        const userProfile = await this.getUserProfile(walletInfo.publicKey);
        
        if (userProfile) {
          return {
            success: true,
            user: userProfile,
          };
        }
      }

      return {
        success: false,
        error: 'Registration failed - could not retrieve user profile',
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
   * Authenticate a user with the Soroban smart contract
   */
  async authenticateUser(request: AuthenticationRequest): Promise<AuthenticationResult> {
    try {
      console.log('🔐 Authenticating user with real Soroban contract:', request.email);

      const userProfile = await this.invokeContract(
        USER_AUTH_FUNCTIONS.AUTHENTICATE_USER,
        {
          email: request.email,
          password: request.password,
        },
        false // read-only
      );

      if (userProfile) {
        return {
          success: true,
          user: userProfile,
        };
      }

      return {
        success: false,
        error: 'Invalid credentials',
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
      console.log('👤 Getting user profile from real Soroban contract:', stellarAddress);

      const userProfile = await this.invokeContract(
        USER_AUTH_FUNCTIONS.GET_USER_PROFILE,
        { stellar_address: stellarAddress },
        false // read-only
      );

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

      const exists = await this.invokeContract(
        USER_AUTH_FUNCTIONS.EMAIL_EXISTS,
        { email },
        false // read-only
      );

      return Boolean(exists);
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
      console.log('📊 Getting user count from real contract');

      const count = await this.invokeContract(
        USER_AUTH_FUNCTIONS.GET_USER_COUNT,
        {},
        false // read-only
      );

      return Number(count) || 0;
    } catch (error) {
      console.error('❌ Failed to get user count:', error);
      return 0;
    }
  }

  /**
   * Update user password
   */
  async updatePassword(
    stellarAddress: string,
    oldPassword: string,
    newPassword: string
  ): Promise<boolean> {
    try {
      console.log('🔑 Updating password for user:', stellarAddress);

      const result = await this.invokeContract(
        USER_AUTH_FUNCTIONS.UPDATE_PASSWORD,
        {
          stellar_address: stellarAddress,
          old_password: oldPassword,
          new_password: newPassword,
        },
        true // send transaction
      );

      return Boolean(result);
    } catch (error) {
      console.error('❌ Failed to update password:', error);
      return false;
    }
  }

  /**
   * Invoke a contract method using Freighter wallet and Stellar SDK
   */
  private async invokeContract(
    method: string,
    args: Record<string, any>,
    sendTransaction: boolean = false
  ): Promise<any> {
    try {
      // Check if Freighter is available
      if (!window.freighter) {
        throw new Error('Freighter wallet not installed. Please install Freighter browser extension.');
      }

      // Get the connected account
      const publicKey = await window.freighter.getPublicKey();
      if (!publicKey) {
        throw new Error('No account connected in Freighter. Please connect your wallet.');
      }

      console.log(`📞 Calling contract method: ${method}`, args);
      console.log(`📍 Contract ID: ${this.contractId}`);
      console.log(`🌐 Network: ${this.networkPassphrase}`);
      console.log(`💳 Account: ${publicKey}`);
      console.log(`📤 Send Transaction: ${sendTransaction}`);

      // Get account details
      const account = await this.server.getAccount(publicKey);

      // Convert arguments to ScVal format
      const contractArgs = this.convertArgsToScVal(method, args);

      // Build the transaction
      const contract = new Address(this.contractId);
      const operation = Operation.invokeContract({
        contract: contract.toString(),
        function: method,
        args: contractArgs,
      });

      const transaction = new TransactionBuilder(account, {
        fee: '100000', // 0.01 XLM
        networkPassphrase: this.networkPassphrase,
      })
        .addOperation(operation)
        .setTimeout(30)
        .build();

      if (sendTransaction) {
        // For write operations, simulate the transaction first
        const simulated = await this.server.simulateTransaction(transaction);

        if (SorobanRpc.Api.isSimulationError(simulated)) {
          throw new Error(`Simulation failed: ${simulated.error}`);
        }

        // Prepare the transaction with simulation results
        const preparedTransaction = SorobanRpc.assembleTransaction(transaction, simulated);

        // Sign with Freighter
        const signedXdr = await window.freighter.signTransaction(
          preparedTransaction.toXDR(),
          this.networkPassphrase
        );

        // Submit the transaction
        const signedTransaction = TransactionBuilder.fromXDR(signedXdr, this.networkPassphrase);
        const result = await this.server.sendTransaction(signedTransaction);

        console.log('✅ Transaction submitted:', result);

        if (result.status === 'PENDING') {
          // Wait for transaction to be included in a ledger
          const hash = result.hash;
          console.log('⏳ Waiting for transaction confirmation...', hash);

          let attempts = 0;
          const maxAttempts = 10;

          while (attempts < maxAttempts) {
            await new Promise(resolve => setTimeout(resolve, 2000)); // Wait 2 seconds

            try {
              const txResult = await this.server.getTransaction(hash);
              if (txResult.status === 'SUCCESS') {
                console.log('🎉 Transaction confirmed!', hash);
                return this.parseTransactionResult(txResult, method);
              } else if (txResult.status === 'FAILED') {
                throw new Error(`Transaction failed: ${txResult.resultXdr}`);
              }
            } catch (error) {
              // Transaction might not be available yet
              console.log(`⏳ Attempt ${attempts + 1}: Transaction not yet available`);
            }

            attempts++;
          }

          throw new Error('Transaction confirmation timeout');
        } else if (result.status === 'ERROR') {
          throw new Error(`Transaction error: ${result.errorResultXdr}`);
        }

        return result;
      } else {
        // For read-only operations, just simulate
        const simulated = await this.server.simulateTransaction(transaction);

        if (SorobanRpc.Api.isSimulationError(simulated)) {
          throw new Error(`Simulation failed: ${simulated.error}`);
        }

        // Parse the result
        if (simulated.result?.retval) {
          return this.parseScVal(simulated.result.retval, method);
        }

        return null;
      }
    } catch (error) {
      console.error(`❌ Contract invocation failed for ${method}:`, error);
      throw error;
    }
  }

  /**
   * Convert JavaScript arguments to Stellar ScVal format
   */
  private convertArgsToScVal(method: string, args: Record<string, any>): xdr.ScVal[] {
    const scValArgs: xdr.ScVal[] = [];

    switch (method) {
      case USER_AUTH_FUNCTIONS.REGISTER_USER:
        scValArgs.push(nativeToScVal(args.email, { type: 'string' }));
        scValArgs.push(nativeToScVal(args.full_name, { type: 'string' }));
        scValArgs.push(nativeToScVal(args.password, { type: 'string' }));
        scValArgs.push(nativeToScVal(args.stellar_address, { type: 'string' }));
        break;

      case USER_AUTH_FUNCTIONS.AUTHENTICATE_USER:
        scValArgs.push(nativeToScVal(args.email, { type: 'string' }));
        scValArgs.push(nativeToScVal(args.password, { type: 'string' }));
        break;

      case USER_AUTH_FUNCTIONS.GET_USER_PROFILE:
        scValArgs.push(nativeToScVal(args.stellar_address, { type: 'string' }));
        break;

      case USER_AUTH_FUNCTIONS.EMAIL_EXISTS:
        scValArgs.push(nativeToScVal(args.email, { type: 'string' }));
        break;

      case USER_AUTH_FUNCTIONS.UPDATE_PASSWORD:
        scValArgs.push(nativeToScVal(args.stellar_address, { type: 'string' }));
        scValArgs.push(nativeToScVal(args.old_password, { type: 'string' }));
        scValArgs.push(nativeToScVal(args.new_password, { type: 'string' }));
        break;

      case USER_AUTH_FUNCTIONS.GET_USER_COUNT:
        // No arguments needed
        break;

      default:
        throw new Error(`Unknown method: ${method}`);
    }

    return scValArgs;
  }

  /**
   * Parse ScVal result back to JavaScript
   */
  private parseScVal(scVal: xdr.ScVal, method: string): any {
    try {
      const nativeValue = scValToNative(scVal);

      switch (method) {
        case USER_AUTH_FUNCTIONS.REGISTER_USER:
          return Boolean(nativeValue);

        case USER_AUTH_FUNCTIONS.AUTHENTICATE_USER:
        case USER_AUTH_FUNCTIONS.GET_USER_PROFILE:
          // These return user profile objects
          if (typeof nativeValue === 'object' && nativeValue !== null) {
            return {
              email: nativeValue.email || '',
              full_name: nativeValue.full_name || '',
              stellar_address: nativeValue.stellar_address || '',
              created_at: Number(nativeValue.created_at) || Date.now(),
              is_active: Boolean(nativeValue.is_active),
            };
          }
          return null;

        case USER_AUTH_FUNCTIONS.EMAIL_EXISTS:
          return Boolean(nativeValue);

        case USER_AUTH_FUNCTIONS.GET_USER_COUNT:
          return Number(nativeValue) || 0;

        case USER_AUTH_FUNCTIONS.UPDATE_PASSWORD:
          return Boolean(nativeValue);

        default:
          return nativeValue;
      }
    } catch (error) {
      console.error('Failed to parse ScVal:', error);
      return null;
    }
  }

  /**
   * Parse transaction result
   */
  private parseTransactionResult(txResult: any, method: string): any {
    try {
      if (txResult.returnValue) {
        return this.parseScVal(txResult.returnValue, method);
      }
      return true; // Default success for write operations
    } catch (error) {
      console.error('Failed to parse transaction result:', error);
      return true;
    }
  }
}

// Export a default instance
export const realSorobanAuthService = new RealSorobanAuthService();
