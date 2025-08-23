// Validation utilities for authentication and user input

export interface ValidationResult {
  isValid: boolean;
  errors: string[];
}

export interface FieldValidationResult {
  isValid: boolean;
  error?: string;
}

// Email validation
export const validateEmail = (email: string): FieldValidationResult => {
  if (!email) {
    return { isValid: false, error: 'Email is required' };
  }

  if (email.length > 254) {
    return { isValid: false, error: 'Email is too long' };
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return { isValid: false, error: 'Please enter a valid email address' };
  }

  // Additional checks for common email issues
  if (email.includes('..')) {
    return { isValid: false, error: 'Email cannot contain consecutive dots' };
  }

  if (email.startsWith('.') || email.endsWith('.')) {
    return { isValid: false, error: 'Email cannot start or end with a dot' };
  }

  return { isValid: true };
};

// Password validation
export const validatePassword = (password: string): FieldValidationResult => {
  if (!password) {
    return { isValid: false, error: 'Password is required' };
  }

  if (password.length < 6) {
    return { isValid: false, error: 'Password must be at least 6 characters long' };
  }

  if (password.length > 128) {
    return { isValid: false, error: 'Password is too long (max 128 characters)' };
  }

  // Check for at least one letter and one number
  const hasLetter = /[a-zA-Z]/.test(password);
  const hasNumber = /\d/.test(password);

  if (!hasLetter) {
    return { isValid: false, error: 'Password must contain at least one letter' };
  }

  if (!hasNumber) {
    return { isValid: false, error: 'Password must contain at least one number' };
  }

  // Check for common weak passwords
  const commonPasswords = [
    'password', 'password123', '123456', '123456789', 'qwerty',
    'abc123', 'password1', 'admin', 'letmein', 'welcome'
  ];

  if (commonPasswords.includes(password.toLowerCase())) {
    return { isValid: false, error: 'This password is too common. Please choose a stronger password' };
  }

  return { isValid: true };
};

// Full name validation
export const validateFullName = (fullName: string): FieldValidationResult => {
  if (!fullName) {
    return { isValid: false, error: 'Full name is required' };
  }

  if (fullName.trim().length < 2) {
    return { isValid: false, error: 'Full name must be at least 2 characters long' };
  }

  if (fullName.length > 100) {
    return { isValid: false, error: 'Full name is too long (max 100 characters)' };
  }

  // Check for valid characters (letters, spaces, hyphens, apostrophes)
  const nameRegex = /^[a-zA-Z\s\-']+$/;
  if (!nameRegex.test(fullName)) {
    return { isValid: false, error: 'Full name can only contain letters, spaces, hyphens, and apostrophes' };
  }

  // Check for at least one letter
  if (!/[a-zA-Z]/.test(fullName)) {
    return { isValid: false, error: 'Full name must contain at least one letter' };
  }

  return { isValid: true };
};

// Stellar address validation
export const validateStellarAddress = (address: string): FieldValidationResult => {
  if (!address) {
    return { isValid: false, error: 'Stellar address is required' };
  }

  // Stellar addresses start with 'G' and are 56 characters long
  const stellarAddressRegex = /^G[A-Z2-7]{55}$/;
  if (!stellarAddressRegex.test(address)) {
    return { isValid: false, error: 'Invalid Stellar address format' };
  }

  return { isValid: true };
};

// Registration form validation
export const validateRegistrationForm = (
  email: string,
  fullName: string,
  password: string,
  confirmPassword?: string
): ValidationResult => {
  const errors: string[] = [];

  const emailValidation = validateEmail(email);
  if (!emailValidation.isValid) {
    errors.push(emailValidation.error!);
  }

  const nameValidation = validateFullName(fullName);
  if (!nameValidation.isValid) {
    errors.push(nameValidation.error!);
  }

  const passwordValidation = validatePassword(password);
  if (!passwordValidation.isValid) {
    errors.push(passwordValidation.error!);
  }

  // Confirm password validation if provided
  if (confirmPassword !== undefined) {
    if (!confirmPassword) {
      errors.push('Please confirm your password');
    } else if (password !== confirmPassword) {
      errors.push('Passwords do not match');
    }
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
};

// Login form validation
export const validateLoginForm = (email: string, password: string): ValidationResult => {
  const errors: string[] = [];

  if (!email) {
    errors.push('Email is required');
  } else {
    const emailValidation = validateEmail(email);
    if (!emailValidation.isValid) {
      errors.push(emailValidation.error!);
    }
  }

  if (!password) {
    errors.push('Password is required');
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
};

// Password change validation
export const validatePasswordChange = (
  currentPassword: string,
  newPassword: string,
  confirmNewPassword: string
): ValidationResult => {
  const errors: string[] = [];

  if (!currentPassword) {
    errors.push('Current password is required');
  }

  const newPasswordValidation = validatePassword(newPassword);
  if (!newPasswordValidation.isValid) {
    errors.push(newPasswordValidation.error!);
  }

  if (!confirmNewPassword) {
    errors.push('Please confirm your new password');
  } else if (newPassword !== confirmNewPassword) {
    errors.push('New passwords do not match');
  }

  if (currentPassword === newPassword) {
    errors.push('New password must be different from current password');
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
};

// Sanitize input to prevent XSS
export const sanitizeInput = (input: string): string => {
  return input
    .trim()
    .replace(/[<>]/g, '') // Remove potential HTML tags
    .replace(/javascript:/gi, '') // Remove javascript: protocol
    .replace(/on\w+=/gi, ''); // Remove event handlers
};

// Rate limiting helper
export class RateLimiter {
  private attempts: Map<string, { count: number; lastAttempt: number }> = new Map();
  private maxAttempts: number;
  private windowMs: number;

  constructor(maxAttempts: number = 5, windowMs: number = 15 * 60 * 1000) {
    this.maxAttempts = maxAttempts;
    this.windowMs = windowMs;
  }

  isAllowed(identifier: string): boolean {
    const now = Date.now();
    const record = this.attempts.get(identifier);

    if (!record) {
      this.attempts.set(identifier, { count: 1, lastAttempt: now });
      return true;
    }

    // Reset if window has passed
    if (now - record.lastAttempt > this.windowMs) {
      this.attempts.set(identifier, { count: 1, lastAttempt: now });
      return true;
    }

    // Increment attempt count
    record.count++;
    record.lastAttempt = now;

    return record.count <= this.maxAttempts;
  }

  getRemainingTime(identifier: string): number {
    const record = this.attempts.get(identifier);
    if (!record || record.count <= this.maxAttempts) {
      return 0;
    }

    const elapsed = Date.now() - record.lastAttempt;
    return Math.max(0, this.windowMs - elapsed);
  }

  reset(identifier: string): void {
    this.attempts.delete(identifier);
  }
}

// Create rate limiters for different operations
export const loginRateLimiter = new RateLimiter(5, 15 * 60 * 1000); // 5 attempts per 15 minutes
export const registrationRateLimiter = new RateLimiter(3, 60 * 60 * 1000); // 3 attempts per hour

// Error message helpers
export const getErrorMessage = (error: unknown): string => {
  if (error instanceof Error) {
    return error.message;
  }
  if (typeof error === 'string') {
    return error;
  }
  return 'An unexpected error occurred';
};

export const formatValidationErrors = (errors: string[]): string => {
  if (errors.length === 0) {
    return '';
  }
  if (errors.length === 1) {
    return errors[0];
  }
  return `• ${errors.join('\n• ')}`;
};

// Network error detection
export const isNetworkError = (error: unknown): boolean => {
  if (error instanceof Error) {
    const message = error.message.toLowerCase();
    return (
      message.includes('network') ||
      message.includes('fetch') ||
      message.includes('connection') ||
      message.includes('timeout') ||
      message.includes('offline')
    );
  }
  return false;
};

// Wallet error detection
export const isWalletError = (error: unknown): boolean => {
  if (error instanceof Error) {
    const message = error.message.toLowerCase();
    return (
      message.includes('wallet') ||
      message.includes('freighter') ||
      message.includes('stellar') ||
      message.includes('sign') ||
      message.includes('transaction')
    );
  }
  return false;
};
