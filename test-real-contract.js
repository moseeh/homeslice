import * as StellarSdk from '@stellar/stellar-sdk';

// Configuration
const CONTRACT_ID = 'CCCZ6JDRMN6PAXRQJNUIEPOBFNJV4JIWCI2WB62LIT37TDMDLAB7DNSL';
const NETWORK_PASSPHRASE = 'Test SDF Network ; September 2015';
const RPC_URL = 'https://soroban-testnet.stellar.org';
const SOURCE_ACCOUNT = 'GBTF3ZKTNJ2A3JUJJPAFQBCPAUCJZVTX4TNTABZG33447BMVB5KITRR2';
const SECRET_KEY = 'SD3A4BK65FFFCJFOBBU3VSJSKARXJQAWEGXYMOE75CYX65UHQET7XQ5J';

async function testContract() {
  try {
    console.log('🚀 Testing Soroban Contract Integration...');
    console.log('Contract ID:', CONTRACT_ID);
    console.log('Network:', NETWORK_PASSPHRASE);
    console.log('RPC URL:', RPC_URL);
    console.log('');

    // Initialize server and keypair
    const server = new StellarSdk.SorobanRpc.Server(RPC_URL);
    const sourceKeypair = StellarSdk.Keypair.fromSecret(SECRET_KEY);
    
    console.log('✅ Connected to Soroban RPC');
    console.log('Source Account:', sourceKeypair.publicKey());
    console.log('');

    // Get account info
    const account = await server.getAccount(sourceKeypair.publicKey());
    console.log('✅ Account loaded, sequence:', account.sequenceNumber());
    console.log('');

    // Test 1: Get user count (read-only operation)
    console.log('📊 Testing get_user_count...');
    try {
      const getUserCountTx = new StellarSdk.TransactionBuilder(account, {
        fee: StellarSdk.BASE_FEE,
        networkPassphrase: NETWORK_PASSPHRASE,
      })
        .addOperation(
          StellarSdk.Operation.invokeContract({
            contract: CONTRACT_ID,
            method: 'get_user_count',
            args: [],
          })
        )
        .setTimeout(30)
        .build();

      const simulateResult = await server.simulateTransaction(getUserCountTx);
      
      if (simulateResult.error) {
        console.log('❌ Simulation error:', simulateResult.error);
      } else {
        const userCount = StellarSdk.scValToNative(simulateResult.result.retval);
        console.log('✅ Current user count:', userCount);
      }
    } catch (error) {
      console.log('❌ Error getting user count:', error.message);
    }
    console.log('');

    // Test 2: Check if email exists (read-only operation)
    console.log('📧 Testing email_exists...');
    try {
      const testEmail = 'test@example.com';
      const emailExistsTx = new StellarSdk.TransactionBuilder(account, {
        fee: StellarSdk.BASE_FEE,
        networkPassphrase: NETWORK_PASSPHRASE,
      })
        .addOperation(
          StellarSdk.Operation.invokeContract({
            contract: CONTRACT_ID,
            method: 'email_exists',
            args: [StellarSdk.nativeToScVal(testEmail, { type: 'string' })],
          })
        )
        .setTimeout(30)
        .build();

      const simulateResult = await server.simulateTransaction(emailExistsTx);
      
      if (simulateResult.error) {
        console.log('❌ Simulation error:', simulateResult.error);
      } else {
        const emailExists = StellarSdk.scValToNative(simulateResult.result.retval);
        console.log(`✅ Email "${testEmail}" exists:`, emailExists);
      }
    } catch (error) {
      console.log('❌ Error checking email:', error.message);
    }
    console.log('');

    // Test 3: Register a new user (write operation)
    console.log('👤 Testing register_user...');
    try {
      const testUser = {
        email: 'testuser@homeslice.com',
        fullName: 'Test User',
        password: 'securepassword123',
        stellarAddress: sourceKeypair.publicKey(),
      };

      const registerTx = new StellarSdk.TransactionBuilder(account, {
        fee: '1000000', // Higher fee for contract invocation
        networkPassphrase: NETWORK_PASSPHRASE,
      })
        .addOperation(
          StellarSdk.Operation.invokeContract({
            contract: CONTRACT_ID,
            method: 'register_user',
            args: [
              StellarSdk.nativeToScVal(testUser.email, { type: 'string' }),
              StellarSdk.nativeToScVal(testUser.fullName, { type: 'string' }),
              StellarSdk.nativeToScVal(testUser.password, { type: 'string' }),
              StellarSdk.nativeToScVal(StellarSdk.Address.fromString(testUser.stellarAddress), { type: 'address' }),
            ],
          })
        )
        .setTimeout(30)
        .build();

      // Sign the transaction
      registerTx.sign(sourceKeypair);

      console.log('📝 Submitting registration transaction...');
      const result = await server.sendTransaction(registerTx);
      
      if (result.status === 'PENDING') {
        console.log('⏳ Transaction submitted, waiting for confirmation...');
        console.log('Transaction hash:', result.hash);
        
        // Wait for transaction to be included in a ledger
        let getResponse = await server.getTransaction(result.hash);
        while (getResponse.status === 'NOT_FOUND') {
          console.log('⏳ Waiting for transaction confirmation...');
          await new Promise(resolve => setTimeout(resolve, 1000));
          getResponse = await server.getTransaction(result.hash);
        }
        
        if (getResponse.status === 'SUCCESS') {
          console.log('✅ User registered successfully!');
          console.log('Transaction result:', getResponse.resultXdr);
        } else {
          console.log('❌ Transaction failed:', getResponse.resultXdr);
        }
      } else {
        console.log('❌ Transaction submission failed:', result);
      }
    } catch (error) {
      console.log('❌ Error registering user:', error.message);
      if (error.response) {
        console.log('Error details:', error.response.data);
      }
    }
    console.log('');

    console.log('🎉 Contract testing completed!');
    
  } catch (error) {
    console.error('💥 Fatal error:', error);
  }
}

// Run the test
testContract().catch(console.error);
