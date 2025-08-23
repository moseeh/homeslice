// Tests for error handling utilities

import {
  ErrorHandler,
  ErrorType,
  handleAuthError,
  handleWalletError,
  handleContractError,
  handleNetworkError,
} from '../lib/error-handler';

describe('ErrorHandler', () => {
  let errorHandler: ErrorHandler;

  beforeEach(() => {
    errorHandler = ErrorHandler.getInstance();
    errorHandler.clearErrorLog();
  });

  test('should categorize network errors correctly', () => {
    const networkErrors = [
      new Error('Network connection failed'),
      new Error('Failed to fetch'),
      new Error('Connection timeout'),
      new Error('Request timed out'),
      new TypeError('Failed to fetch'),
    ];

    networkErrors.forEach(error => {
      const appError = errorHandler.handleError(error);
      expect(appError.type).toBe(ErrorType.NETWORK);
      expect(appError.retryable).toBe(true);
      expect(appError.userMessage).toContain('network');
    });
  });

  test('should categorize wallet errors correctly', () => {
    const walletErrors = [
      new Error('Wallet not connected'),
      new Error('Freighter not installed'),
      new Error('Failed to sign transaction'),
      new Error('Stellar wallet error'),
    ];

    walletErrors.forEach(error => {
      const appError = errorHandler.handleError(error);
      expect(appError.type).toBe(ErrorType.WALLET);
      expect(appError.retryable).toBe(true);
      expect(appError.userMessage).toContain('wallet');
    });
  });

  test('should categorize authentication errors correctly', () => {
    const authErrors = [
      new Error('Authentication failed'),
      new Error('Invalid credentials'),
      new Error('Login failed'),
      new Error('User not found'),
      new Error('Invalid password'),
    ];

    authErrors.forEach(error => {
      const appError = errorHandler.handleError(error);
      expect(appError.type).toBe(ErrorType.AUTHENTICATION);
      expect(appError.retryable).toBe(false);
      expect(appError.userMessage).toContain('Authentication');
    });
  });

  test('should categorize contract errors correctly', () => {
    const contractErrors = [
      new Error('Contract execution failed'),
      new Error('Soroban error'),
      new Error('Smart contract error'),
      new Error('Transaction failed'),
    ];

    contractErrors.forEach(error => {
      const appError = errorHandler.handleError(error);
      expect(appError.type).toBe(ErrorType.CONTRACT);
      expect(appError.retryable).toBe(true);
      expect(appError.userMessage).toContain('contract');
    });
  });

  test('should categorize permission errors correctly', () => {
    const permissionErrors = [
      new Error('Permission denied'),
      new Error('Access forbidden'),
      new Error('Not authorized'),
    ];

    permissionErrors.forEach(error => {
      const appError = errorHandler.handleError(error);
      expect(appError.type).toBe(ErrorType.PERMISSION);
      expect(appError.retryable).toBe(false);
      expect(appError.userMessage).toContain('permission');
    });
  });

  test('should categorize rate limit errors correctly', () => {
    const rateLimitErrors = [
      new Error('Rate limit exceeded'),
      new Error('Too many requests'),
      new Error('Request throttled'),
    ];

    rateLimitErrors.forEach(error => {
      const appError = errorHandler.handleError(error);
      expect(appError.type).toBe(ErrorType.RATE_LIMIT);
      expect(appError.retryable).toBe(true);
      expect(appError.userMessage).toContain('too often');
    });
  });

  test('should handle unknown errors', () => {
    const unknownError = new Error('Some random error');
    const appError = errorHandler.handleError(unknownError);
    
    expect(appError.type).toBe(ErrorType.UNKNOWN);
    expect(appError.message).toBe('Some random error');
    expect(appError.userMessage).toContain('Something went wrong');
  });

  test('should handle validation errors', () => {
    const validationError = {
      isValid: false,
      errors: ['Email is required', 'Password is too short'],
    };
    
    const appError = errorHandler.handleError(validationError);
    expect(appError.type).toBe(ErrorType.VALIDATION);
    expect(appError.retryable).toBe(false);
  });

  test('should log errors to internal log', () => {
    const error = new Error('Test error');
    errorHandler.handleError(error);
    
    const recentErrors = errorHandler.getRecentErrors(1);
    expect(recentErrors).toHaveLength(1);
    expect(recentErrors[0].message).toBe('Test error');
  });

  test('should limit log size', () => {
    // Create more errors than the max log size
    for (let i = 0; i < 150; i++) {
      errorHandler.handleError(new Error(`Error ${i}`));
    }
    
    const recentErrors = errorHandler.getRecentErrors(200);
    expect(recentErrors.length).toBeLessThanOrEqual(100); // Max log size
  });

  test('should clear error log', () => {
    errorHandler.handleError(new Error('Test error'));
    expect(errorHandler.getRecentErrors()).toHaveLength(1);
    
    errorHandler.clearErrorLog();
    expect(errorHandler.getRecentErrors()).toHaveLength(0);
  });

  test('should include context in error details', () => {
    const error = new Error('Test error');
    const appError = errorHandler.handleError(error, 'test-context');
    
    expect(appError.details).toBeDefined();
    expect(appError.details.context).toBe('test-context');
  });

  test('should include timestamp', () => {
    const beforeTime = Date.now();
    const error = new Error('Test error');
    const appError = errorHandler.handleError(error);
    const afterTime = Date.now();
    
    expect(appError.timestamp).toBeGreaterThanOrEqual(beforeTime);
    expect(appError.timestamp).toBeLessThanOrEqual(afterTime);
  });
});

describe('Error Handler Utilities', () => {
  test('should create user-friendly messages', () => {
    const networkError = { type: ErrorType.NETWORK } as any;
    const walletError = { type: ErrorType.WALLET } as any;
    const authError = { type: ErrorType.AUTHENTICATION } as any;
    
    expect(ErrorHandler.createUserFriendlyMessage(networkError)).toContain('network');
    expect(ErrorHandler.createUserFriendlyMessage(walletError)).toContain('wallet');
    expect(ErrorHandler.createUserFriendlyMessage(authError)).toContain('Login failed');
  });

  test('should provide appropriate retry delays', () => {
    const networkError = { type: ErrorType.NETWORK } as any;
    const walletError = { type: ErrorType.WALLET } as any;
    const rateLimitError = { type: ErrorType.RATE_LIMIT } as any;
    
    expect(ErrorHandler.getRetryDelay(networkError)).toBe(2000);
    expect(ErrorHandler.getRetryDelay(walletError)).toBe(1000);
    expect(ErrorHandler.getRetryDelay(rateLimitError)).toBe(10000);
  });
});

describe('Specific Error Handlers', () => {
  test('should handle auth errors with correct context', () => {
    const error = new Error('Login failed');
    const appError = handleAuthError(error);
    
    expect(appError.details.context).toBe('authentication');
  });

  test('should handle wallet errors with correct context', () => {
    const error = new Error('Wallet connection failed');
    const appError = handleWalletError(error);
    
    expect(appError.details.context).toBe('wallet');
  });

  test('should handle contract errors with correct context', () => {
    const error = new Error('Contract execution failed');
    const appError = handleContractError(error);
    
    expect(appError.details.context).toBe('contract');
  });

  test('should handle network errors with correct context', () => {
    const error = new Error('Network connection failed');
    const appError = handleNetworkError(error);
    
    expect(appError.details.context).toBe('network');
  });
});

describe('Error Type Detection', () => {
  test('should detect network errors by name', () => {
    const networkError = new Error('Connection failed');
    networkError.name = 'NetworkError';
    
    const errorHandler = ErrorHandler.getInstance();
    const appError = errorHandler.handleError(networkError);
    
    expect(appError.type).toBe(ErrorType.NETWORK);
  });

  test('should detect permission errors by name', () => {
    const permissionError = new Error('Access denied');
    permissionError.name = 'PermissionError';
    
    const errorHandler = ErrorHandler.getInstance();
    const appError = errorHandler.handleError(permissionError);
    
    expect(appError.type).toBe(ErrorType.PERMISSION);
  });

  test('should detect rate limit errors by name', () => {
    const rateLimitError = new Error('Too many requests');
    rateLimitError.name = 'RateLimitError';
    
    const errorHandler = ErrorHandler.getInstance();
    const appError = errorHandler.handleError(rateLimitError);
    
    expect(appError.type).toBe(ErrorType.RATE_LIMIT);
  });
});

describe('Error Message Patterns', () => {
  test('should detect CORS errors as network errors', () => {
    const corsError = new Error('CORS policy blocked the request');
    const errorHandler = ErrorHandler.getInstance();
    const appError = errorHandler.handleError(corsError);
    
    expect(appError.type).toBe(ErrorType.NETWORK);
  });

  test('should detect offline errors as network errors', () => {
    const offlineError = new Error('User is offline');
    const errorHandler = ErrorHandler.getInstance();
    const appError = errorHandler.handleError(offlineError);
    
    expect(appError.type).toBe(ErrorType.NETWORK);
  });

  test('should detect 429 status as rate limit error', () => {
    const rateLimitError = new Error('HTTP 429 Too Many Requests');
    const errorHandler = ErrorHandler.getInstance();
    const appError = errorHandler.handleError(rateLimitError);
    
    expect(appError.type).toBe(ErrorType.RATE_LIMIT);
  });
});
