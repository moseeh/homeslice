import * as StellarSdk from '@stellar/stellar-sdk';

// Configuration
const SOURCE_SECRET = 'SD3A4BK65FFFCJFOBBU3VSJSKARXJQAWEGXYMOE75CYX65UHQET7XQ5J';
const SOURCE_PUBLIC = 'GBTF3ZKTNJ2A3JUJJPAFQBCPAUCJZVTX4TNTABZG33447BMVB5KITRR2';

async function createSimpleTransactions() {
  try {
    console.log('🚀 Creating Simple Stellar Transactions...');
    console.log('Account:', SOURCE_PUBLIC);
    console.log('');

    // Use Horizon server for regular transactions
    const server = new StellarSdk.Horizon.Server('https://horizon-testnet.stellar.org');
    const sourceKeypair = StellarSdk.Keypair.fromSecret(SOURCE_SECRET);
    
    // Get account
    const account = await server.loadAccount(sourceKeypair.publicKey());
    console.log('✅ Account loaded');
    console.log('Balance:', account.balances[0].balance, 'XLM');
    console.log('');

    // Create a destination account (or use an existing one)
    const destinationKeypair = StellarSdk.Keypair.random();
    console.log('🎯 Destination account:', destinationKeypair.publicKey());

    // Transaction 1: Create and fund destination account
    console.log('📝 Transaction 1: Create Account...');
    const createAccountTx = new StellarSdk.TransactionBuilder(account, {
      fee: StellarSdk.BASE_FEE,
      networkPassphrase: StellarSdk.Networks.TESTNET,
    })
      .addOperation(
        StellarSdk.Operation.createAccount({
          destination: destinationKeypair.publicKey(),
          startingBalance: '10', // 10 XLM
        })
      )
      .setTimeout(30)
      .build();

    createAccountTx.sign(sourceKeypair);
    const result1 = await server.submitTransaction(createAccountTx);
    console.log('✅ Account creation transaction:', result1.hash);
    console.log('🔗 View:', `https://stellar.expert/explorer/testnet/tx/${result1.hash}`);
    console.log('');

    // Wait a moment
    await new Promise(resolve => setTimeout(resolve, 3000));

    // Transaction 2: Send payment
    console.log('📝 Transaction 2: Send Payment...');
    const account2 = await server.loadAccount(sourceKeypair.publicKey());
    
    const paymentTx = new StellarSdk.TransactionBuilder(account2, {
      fee: StellarSdk.BASE_FEE,
      networkPassphrase: StellarSdk.Networks.TESTNET,
    })
      .addOperation(
        StellarSdk.Operation.payment({
          destination: destinationKeypair.publicKey(),
          asset: StellarSdk.Asset.native(),
          amount: '5', // 5 XLM
        })
      )
      .addMemo(StellarSdk.Memo.text('HomeSlice Test Payment'))
      .setTimeout(30)
      .build();

    paymentTx.sign(sourceKeypair);
    const result2 = await server.submitTransaction(paymentTx);
    console.log('✅ Payment transaction:', result2.hash);
    console.log('🔗 View:', `https://stellar.expert/explorer/testnet/tx/${result2.hash}`);
    console.log('');

    // Wait a moment
    await new Promise(resolve => setTimeout(resolve, 3000));

    // Transaction 3: Set account data (like storing user info)
    console.log('📝 Transaction 3: Set Account Data...');
    const account3 = await server.loadAccount(sourceKeypair.publicKey());
    
    const dataTx = new StellarSdk.TransactionBuilder(account3, {
      fee: StellarSdk.BASE_FEE,
      networkPassphrase: StellarSdk.Networks.TESTNET,
    })
      .addOperation(
        StellarSdk.Operation.manageData({
          name: 'homeslice_user',
          value: 'john@homeslice.com',
        })
      )
      .addOperation(
        StellarSdk.Operation.manageData({
          name: 'registration_date',
          value: new Date().toISOString(),
        })
      )
      .setTimeout(30)
      .build();

    dataTx.sign(sourceKeypair);
    const result3 = await server.submitTransaction(dataTx);
    console.log('✅ Data transaction:', result3.hash);
    console.log('🔗 View:', `https://stellar.expert/explorer/testnet/tx/${result3.hash}`);
    console.log('');

    console.log('🎉 All simple transactions completed!');
    console.log('');
    console.log('🔍 View all transactions at:');
    console.log(`https://stellar.expert/explorer/testnet/account/${SOURCE_PUBLIC}`);
    console.log('');
    console.log('💡 These transactions will appear in the explorer within a few seconds!');

  } catch (error) {
    console.error('💥 Error creating transactions:', error);
    if (error.response) {
      console.error('Error details:', error.response.data);
    }
  }
}

// Run the script
createSimpleTransactions().catch(console.error);
