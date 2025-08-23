import * as StellarSdk from '@stellar/stellar-sdk';

// Configuration
const SOURCE_SECRET = 'SD3A4BK65FFFCJFOBBU3VSJSKARXJQAWEGXYMOE75CYX65UHQET7XQ5J';
const SOURCE_PUBLIC = 'GBTF3ZKTNJ2A3JUJJPAFQBCPAUCJZVTX4TNTABZG33447BMVB5KITRR2';
const CONTRACT_ID = 'CCCZ6JDRMN6PAXRQJNUIEPOBFNJV4JIWCI2WB62LIT37TDMDLAB7DNSL';
const NETWORK_PASSPHRASE = 'Test SDF Network ; September 2015';
const RPC_URL = 'https://soroban-testnet.stellar.org';

async function createTransactions() {
  try {
    console.log('🚀 Creating Real Stellar Transactions...');
    console.log('Account:', SOURCE_PUBLIC);
    console.log('Explorer:', `https://stellar.expert/explorer/testnet/account/${SOURCE_PUBLIC}`);
    console.log('');

    // Initialize
    const server = new StellarSdk.SorobanRpc.Server(RPC_URL);
    const sourceKeypair = StellarSdk.Keypair.fromSecret(SOURCE_SECRET);
    
    // Get account
    const account = await server.getAccount(sourceKeypair.publicKey());
    console.log('✅ Account loaded, sequence:', account.sequenceNumber());
    console.log('');

    // Transaction 1: Register User
    console.log('📝 Transaction 1: Register User...');
    try {
      const registerTx = new StellarSdk.TransactionBuilder(account, {
        fee: '1000000',
        networkPassphrase: NETWORK_PASSPHRASE,
      })
        .addOperation(
          StellarSdk.Operation.invokeContract({
            contract: CONTRACT_ID,
            method: 'register_user',
            args: [
              StellarSdk.nativeToScVal('john@homeslice.com', { type: 'string' }),
              StellarSdk.nativeToScVal('John Doe', { type: 'string' }),
              StellarSdk.nativeToScVal('password123', { type: 'string' }),
              StellarSdk.nativeToScVal(StellarSdk.Address.fromString(sourceKeypair.publicKey()), { type: 'address' }),
            ],
          })
        )
        .setTimeout(30)
        .build();

      registerTx.sign(sourceKeypair);
      const result1 = await server.sendTransaction(registerTx);
      console.log('✅ Registration transaction submitted:', result1.hash);
      console.log('🔗 View:', `https://stellar.expert/explorer/testnet/tx/${result1.hash}`);
      
      // Wait for confirmation
      await waitForTransaction(server, result1.hash);
    } catch (error) {
      console.log('⚠️ Registration transaction failed (might already exist):', error.message);
    }

    console.log('');

    // Transaction 2: Authenticate User
    console.log('📝 Transaction 2: Authenticate User...');
    try {
      // Reload account for new sequence number
      const account2 = await server.getAccount(sourceKeypair.publicKey());
      
      const authTx = new StellarSdk.TransactionBuilder(account2, {
        fee: '1000000',
        networkPassphrase: NETWORK_PASSPHRASE,
      })
        .addOperation(
          StellarSdk.Operation.invokeContract({
            contract: CONTRACT_ID,
            method: 'authenticate_user',
            args: [
              StellarSdk.nativeToScVal('john@homeslice.com', { type: 'string' }),
              StellarSdk.nativeToScVal('password123', { type: 'string' }),
            ],
          })
        )
        .setTimeout(30)
        .build();

      authTx.sign(sourceKeypair);
      const result2 = await server.sendTransaction(authTx);
      console.log('✅ Authentication transaction submitted:', result2.hash);
      console.log('🔗 View:', `https://stellar.expert/explorer/testnet/tx/${result2.hash}`);
      
      await waitForTransaction(server, result2.hash);
    } catch (error) {
      console.log('⚠️ Authentication transaction failed:', error.message);
    }

    console.log('');

    // Transaction 3: Get User Count
    console.log('📝 Transaction 3: Get User Count...');
    try {
      const account3 = await server.getAccount(sourceKeypair.publicKey());
      
      const countTx = new StellarSdk.TransactionBuilder(account3, {
        fee: '1000000',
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

      countTx.sign(sourceKeypair);
      const result3 = await server.sendTransaction(countTx);
      console.log('✅ User count transaction submitted:', result3.hash);
      console.log('🔗 View:', `https://stellar.expert/explorer/testnet/tx/${result3.hash}`);
      
      await waitForTransaction(server, result3.hash);
    } catch (error) {
      console.log('⚠️ User count transaction failed:', error.message);
    }

    console.log('');
    console.log('🎉 All transactions completed!');
    console.log('');
    console.log('🔍 View all transactions at:');
    console.log(`https://stellar.expert/explorer/testnet/account/${SOURCE_PUBLIC}`);
    console.log('');
    console.log('📊 Contract transactions at:');
    console.log(`https://stellar.expert/explorer/testnet/contract/${CONTRACT_ID}`);

  } catch (error) {
    console.error('💥 Error creating transactions:', error);
  }
}

async function waitForTransaction(server, hash) {
  console.log('⏳ Waiting for transaction confirmation...');
  let attempts = 0;
  const maxAttempts = 30;
  
  while (attempts < maxAttempts) {
    try {
      const response = await server.getTransaction(hash);
      if (response.status === 'SUCCESS') {
        console.log('✅ Transaction confirmed!');
        return response;
      } else if (response.status === 'FAILED') {
        console.log('❌ Transaction failed:', response.resultXdr);
        return response;
      }
    } catch (error) {
      if (error.status === 404) {
        // Transaction not found yet, keep waiting
        await new Promise(resolve => setTimeout(resolve, 2000));
        attempts++;
        continue;
      }
      throw error;
    }
  }
  
  console.log('⏰ Transaction confirmation timeout');
}

// Run the script
createTransactions().catch(console.error);
