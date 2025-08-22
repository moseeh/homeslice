// Stellar SDK Integration
export const STELLAR_NETWORKS = {
  testnet: 'https://horizon-testnet.stellar.org',
  mainnet: 'https://horizon.stellar.org'
};

export const SUPPORTED_CRYPTOS = [
  { symbol: 'XLM', name: 'Stellar Lumens', icon: '⭐', color: 'text-blue-400' },
  { symbol: 'USDC', name: 'USD Coin', icon: '🪙', color: 'text-green-400' },
  { symbol: 'USDT', name: 'Tether', icon: '₮', color: 'text-emerald-400' },
  { symbol: 'ETH', name: 'Ethereum', icon: '♦', color: 'text-purple-400' },
  { symbol: 'BTC', name: 'Bitcoin', icon: '₿', color: 'text-orange-400' }
];
