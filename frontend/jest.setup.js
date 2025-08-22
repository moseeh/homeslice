import '@testing-library/jest-dom'

// Mock window.freighter for wallet tests
global.window = global.window || {};
global.window.freighter = {
  isConnected: jest.fn().mockResolvedValue(true),
  getPublicKey: jest.fn().mockResolvedValue('GCKFBEIYTKP5RDBQMUTAPDCOOMCQIYLCY6T2NFCQHWZO6BQRMZ3CRARB'),
  requestAccess: jest.fn().mockResolvedValue(undefined),
  signTransaction: jest.fn().mockResolvedValue('mock_signed_xdr'),
  getNetwork: jest.fn().mockResolvedValue('TESTNET'),
};

// Mock localStorage
const localStorageMock = {
  getItem: jest.fn(),
  setItem: jest.fn(),
  removeItem: jest.fn(),
  clear: jest.fn(),
};
global.localStorage = localStorageMock;

// Mock console methods to reduce noise in tests
global.console = {
  ...console,
  log: jest.fn(),
  debug: jest.fn(),
  info: jest.fn(),
  warn: jest.fn(),
  error: jest.fn(),
};

// Mock setTimeout and setInterval for tests that use timers
jest.useFakeTimers();
