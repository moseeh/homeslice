// Centralized error handling for the application

export enum ErrorType {
  VALIDATION = 'validation',
  AUTHENTICATION = 'authentication',
  NETWORK = 'network',
  WALLET = 'wallet',
  CONTRACT = 'contract',
  PERMISSION = 'permission',
  RATE_LIMIT = 'rate_limit',
  UNKNOWN = 'unknown',
}

export interface AppError {
  type: ErrorType;
  message: string;
  code?: string;
  details?: any;
  timestamp: number;
  userMessage: string; // User-friendly message
  retryable: boolean;
}

export class ErrorHandler {
  private static instance: ErrorHandler;
  private errorLog: AppError[] = [];
  private maxLogSize = 100;

  private constructor() {}

  public static getInstance(): ErrorHandler {
    if (!ErrorHandler.instance) {
      ErrorHandler.instance = new ErrorHandler();
    }
    return ErrorHandler.instance;
  }

  /**
   * Handle and categorize errors
   */
  public handleError(error: unknown, context?: string): AppError {
    const appError = this.categorizeError(error, context);
    this.logError(appError);
    return appError;
  }

  /**
   * Categorize error based on its characteristics
   */
  private categorizeError(error: unknown, context?: string): AppError {
    const timestamp = Date.now();
    let type = ErrorType.UNKNOWN;
    let message = 'An unexpected error occurred';
    let userMessage = 'Something went wrong. Please try again.';
    let retryable = false;
    let code: string | undefined;
    let details: any;

    if (error instanceof Error) {
      message = error.message;
      details = { stack: error.stack, context };

      // Network errors
      if (this.isNetworkError(error)) {
        type = ErrorType.NETWORK;
        userMessage = 'Network connection issue. Please check your internet connection and try again.';
        retryable = true;
      }
      // Wallet errors
      else if (this.isWalletError(error)) {
        type = ErrorType.WALLET;
        userMessage = 'Wallet connection issue. Please ensure your wallet is connected and try again.';
        retryable = true;
      }
      // Authentication errors
      else if (this.isAuthenticationError(error)) {
        type = ErrorType.AUTHENTICATION;
        userMessage = 'Authentication failed. Please check your credentials and try again.';
        retryable = false;
      }
      // Contract errors
      else if (this.isContractError(error)) {
        type = ErrorType.CONTRACT;
        userMessage = 'Smart contract error. Please try again later.';
        retryable = true;
      }
      // Permission errors
      else if (this.isPermissionError(error)) {
        type = ErrorType.PERMISSION;
        userMessage = 'You do not have permission to perform this action.';
        retryable = false;
      }
      // Rate limit errors
      else if (this.isRateLimitError(error)) {
        type = ErrorType.RATE_LIMIT;
        userMessage = 'Too many attempts. Please wait before trying again.';
        retryable = true;
      }
    }

    // Handle validation errors
    if (typeof error === 'object' && error !== null && 'isValid' in error) {
      type = ErrorType.VALIDATION;
      userMessage = 'Please check your input and try again.';
      retryable = false;
    }

    return {
      type,
      message,
      code,
      details,
      timestamp,
      userMessage,
      retryable,
    };
  }

  /**
   * Log error to internal log
   */
  private logError(error: AppError): void {
    this.errorLog.unshift(error);
    
    // Keep log size manageable
    if (this.errorLog.length > this.maxLogSize) {
      this.errorLog = this.errorLog.slice(0, this.maxLogSize);
    }

    // Log to console in development
    if (process.env.NODE_ENV === 'development') {
      console.error('App Error:', error);
    }

    // In production, you might want to send errors to a logging service
    // this.sendToLoggingService(error);
  }

  /**
   * Get recent errors
   */
  public getRecentErrors(count: number = 10): AppError[] {
    return this.errorLog.slice(0, count);
  }

  /**
   * Clear error log
   */
  public clearErrorLog(): void {
    this.errorLog = [];
  }

  /**
   * Check if error is network-related
   */
  private isNetworkError(error: Error): boolean {
    const message = error.message.toLowerCase();
    return (
      message.includes('network') ||
      message.includes('fetch') ||
      message.includes('connection') ||
      message.includes('timeout') ||
      message.includes('offline') ||
      message.includes('cors') ||
      error.name === 'NetworkError' ||
      error.name === 'TypeError' && message.includes('failed to fetch')
    );
  }

  /**
   * Check if error is wallet-related
   */
  private isWalletError(error: Error): boolean {
    const message = error.message.toLowerCase();
    return (
      message.includes('wallet') ||
      message.includes('freighter') ||
      message.includes('stellar') ||
      message.includes('sign') ||
      message.includes('transaction') ||
      message.includes('not installed') ||
      message.includes('not connected')
    );
  }

  /**
   * Check if error is authentication-related
   */
  private isAuthenticationError(error: Error): boolean {
    const message = error.message.toLowerCase();
    return (
      message.includes('authentication') ||
      message.includes('unauthorized') ||
      message.includes('invalid credentials') ||
      message.includes('login failed') ||
      message.includes('invalid password') ||
      message.includes('user not found')
    );
  }

  /**
   * Check if error is contract-related
   */
  private isContractError(error: Error): boolean {
    const message = error.message.toLowerCase();
    return (
      message.includes('contract') ||
      message.includes('soroban') ||
      message.includes('transaction failed') ||
      message.includes('invoke') ||
      message.includes('smart contract')
    );
  }

  /**
   * Check if error is permission-related
   */
  private isPermissionError(error: Error): boolean {
    const message = error.message.toLowerCase();
    return (
      message.includes('permission') ||
      message.includes('forbidden') ||
      message.includes('access denied') ||
      message.includes('not authorized') ||
      error.name === 'PermissionError'
    );
  }

  /**
   * Check if error is rate limit-related
   */
  private isRateLimitError(error: Error): boolean {
    const message = error.message.toLowerCase();
    return (
      message.includes('rate limit') ||
      message.includes('too many') ||
      message.includes('throttle') ||
      message.includes('429') ||
      error.name === 'RateLimitError'
    );
  }

  /**
   * Create user-friendly error messages for specific scenarios
   */
  public static createUserFriendlyMessage(error: AppError): string {
    switch (error.type) {
      case ErrorType.NETWORK:
        return 'Unable to connect to the network. Please check your internet connection and try again.';
      
      case ErrorType.WALLET:
        return 'There was an issue with your wallet. Please ensure it\'s connected and try again.';
      
      case ErrorType.AUTHENTICATION:
        return 'Login failed. Please check your email and password.';
      
      case ErrorType.VALIDATION:
        return 'Please check your input and correct any errors.';
      
      case ErrorType.CONTRACT:
        return 'There was an issue with the blockchain transaction. Please try again.';
      
      case ErrorType.PERMISSION:
        return 'You don\'t have permission to perform this action.';
      
      case ErrorType.RATE_LIMIT:
        return 'You\'re doing that too often. Please wait a moment before trying again.';
      
      default:
        return 'Something went wrong. Please try again later.';
    }
  }

  /**
   * Get retry delay based on error type
   */
  public static getRetryDelay(error: AppError): number {
    switch (error.type) {
      case ErrorType.NETWORK:
        return 2000; // 2 seconds
      
      case ErrorType.WALLET:
        return 1000; // 1 second
      
      case ErrorType.CONTRACT:
        return 3000; // 3 seconds
      
      case ErrorType.RATE_LIMIT:
        return 10000; // 10 seconds
      
      default:
        return 1000; // 1 second
    }
  }
}

// Export singleton instance
export const errorHandler = ErrorHandler.getInstance();

// Utility functions for common error scenarios
export const handleAuthError = (error: unknown): AppError => {
  return errorHandler.handleError(error, 'authentication');
};

export const handleWalletError = (error: unknown): AppError => {
  return errorHandler.handleError(error, 'wallet');
};

export const handleContractError = (error: unknown): AppError => {
  return errorHandler.handleError(error, 'contract');
};

export const handleNetworkError = (error: unknown): AppError => {
  return errorHandler.handleError(error, 'network');
};

// React hook for error handling
export const useErrorHandler = () => {
  const [lastError, setLastError] = React.useState<AppError | null>(null);

  const handleError = React.useCallback((error: unknown, context?: string) => {
    const appError = errorHandler.handleError(error, context);
    setLastError(appError);
    return appError;
  }, []);

  const clearError = React.useCallback(() => {
    setLastError(null);
  }, []);

  return {
    lastError,
    handleError,
    clearError,
  };
};

// React import for the hook
import React from 'react';
