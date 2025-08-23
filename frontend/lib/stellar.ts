import * as freighterApi from '@stellar/freighter-api';
import { Horizon, Networks, TransactionBuilder, Operation, Asset } from '@stellar/stellar-sdk';

const server = new Horizon.Server('https://horizon-testnet.stellar.org');

export interface WalletConnection {
  publicKey: string;
  isConnected: boolean;
}

export const connectFreighterWallet = async (): Promise<WalletConnection> => {
  try {
    // Check if Freighter is installed
    if (!window.freighter) {
      throw new Error('Freighter wallet extension not installed. Please install it from the Chrome Web Store.');
    }

    const connected = await freighterApi.isConnected();
    if (!connected) {
      throw new Error('Please connect your Freighter wallet first');
    }

    const addressResponse = await freighterApi.getAddress();
    return {
      publicKey: addressResponse.address,
      isConnected: true
    };
  } catch (error) {
    throw new Error((error as Error).message || 'Failed to connect wallet');
  }
};

export const getWalletBalances = async (publicKey: string) => {
  try {
    const account = await server.loadAccount(publicKey);
    const balances: Record<string, number> = {};
    
    account.balances.forEach((balance: { asset_type: string; asset_code?: string; balance: string }) => {
      if (balance.asset_type === 'native') {
        balances['XLM'] = parseFloat(balance.balance);
      } else if (balance.asset_code) {
        balances[balance.asset_code] = parseFloat(balance.balance);
      }
    });
    
    return balances;
  } catch (error) {
    console.error('Error fetching balances:', error);
    return {};
  }
};

export const sendPayment = async (
  fromPublicKey: string,
  toPublicKey: string,
  amount: string,
  assetCode: string = 'XLM'
) => {
  try {
    const account = await server.loadAccount(fromPublicKey);
    
    let asset;
    if (assetCode === 'XLM') {
      asset = Asset.native();
    } else {
      // For demo purposes, using common asset issuers
      const assetIssuers: Record<string, string> = {
        'USDC': 'GA5ZSEJYB37JRC5AVCIA5MOP4RHTM335X2KGX3IHOJAPP5RE34K4KZVN',
        'USDT': 'GCQTGZQQ5G4PTM2GL7CDIFKUBIPEC52BROAQIAPW53XBRJVN6ZJVTG6V'
      };
      asset = new Asset(assetCode, assetIssuers[assetCode]);
    }

    const transaction = new TransactionBuilder(account, {
      fee: '100000',
      networkPassphrase: Networks.TESTNET
    })
      .addOperation(Operation.payment({
        destination: toPublicKey,
        asset: asset,
        amount: amount
      }))
      .setTimeout(30)
      .build();

    const signedTransactionResponse = await freighterApi.signTransaction(transaction.toXDR(), {
      networkPassphrase: Networks.TESTNET
    });

    const signedTransaction = TransactionBuilder.fromXDR(signedTransactionResponse.signedTxXdr, Networks.TESTNET);
    const result = await server.submitTransaction(signedTransaction);
    return result;
  } catch (error) {
    throw new Error(`Payment failed: ${error}`);
  }
};