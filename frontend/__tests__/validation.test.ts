// Tests for validation utilities

import {
  validateEmail,
  validatePassword,
  validateFullName,
  validateStellarAddress,
  validateRegistrationForm,
  validateLoginForm,
  validatePasswordChange,
  sanitizeInput,
  RateLimiter,
} from '../lib/validation';

describe('Email Validation', () => {
  test('should validate correct email addresses', () => {
    const validEmails = [
      'test@example.com',
      'user.name@domain.co.uk',
      'user+tag@example.org',
      'user123@test-domain.com',
    ];

    validEmails.forEach(email => {
      const result = validateEmail(email);
      expect(result.isValid).toBe(true);
      expect(result.error).toBeUndefined();
    });
  });

  test('should reject invalid email addresses', () => {
    const invalidEmails = [
      '',
      'invalid',
      '@example.com',
      'user@',
      'user..name@example.com',
      '.user@example.com',
      'user@example.com.',
      'user@.example.com',
    ];

    invalidEmails.forEach(email => {
      const result = validateEmail(email);
      expect(result.isValid).toBe(false);
      expect(result.error).toBeDefined();
    });
  });

  test('should reject emails that are too long', () => {
    const longEmail = 'a'.repeat(250) + '@example.com';
    const result = validateEmail(longEmail);
    expect(result.isValid).toBe(false);
    expect(result.error).toContain('too long');
  });
});

describe('Password Validation', () => {
  test('should validate strong passwords', () => {
    const validPasswords = [
      'password123',
      'MySecure1',
      'test123456',
      'Complex1Password',
    ];

    validPasswords.forEach(password => {
      const result = validatePassword(password);
      expect(result.isValid).toBe(true);
      expect(result.error).toBeUndefined();
    });
  });

  test('should reject weak passwords', () => {
    const weakPasswords = [
      '',
      '123',
      'short',
      'password', // too common
      '123456', // too common
      'onlyletters', // no numbers
      '12345678', // no letters
    ];

    weakPasswords.forEach(password => {
      const result = validatePassword(password);
      expect(result.isValid).toBe(false);
      expect(result.error).toBeDefined();
    });
  });

  test('should reject passwords that are too long', () => {
    const longPassword = 'a'.repeat(130) + '1';
    const result = validatePassword(longPassword);
    expect(result.isValid).toBe(false);
    expect(result.error).toContain('too long');
  });
});

describe('Full Name Validation', () => {
  test('should validate correct full names', () => {
    const validNames = [
      'John Doe',
      'Mary Jane Smith',
      "O'Connor",
      'Jean-Pierre',
      'Maria Santos',
    ];

    validNames.forEach(name => {
      const result = validateFullName(name);
      expect(result.isValid).toBe(true);
      expect(result.error).toBeUndefined();
    });
  });

  test('should reject invalid full names', () => {
    const invalidNames = [
      '',
      'A',
      'John123',
      'Name@Domain',
      '   ',
      'A'.repeat(101), // too long
    ];

    invalidNames.forEach(name => {
      const result = validateFullName(name);
      expect(result.isValid).toBe(false);
      expect(result.error).toBeDefined();
    });
  });
});

describe('Stellar Address Validation', () => {
  test('should validate correct Stellar addresses', () => {
    const validAddresses = [
      'GCKFBEIYTKP5RDBQMUTAPDCOOMCQIYLCY6T2NFCQHWZO6BQRMZ3CRARB',
      'GA7QYNF7SOWQ3GLR2BGMZEHXAVIRZA4KVWLTJJFC7MGXUA74P7UJVSGZ',
    ];

    validAddresses.forEach(address => {
      const result = validateStellarAddress(address);
      expect(result.isValid).toBe(true);
      expect(result.error).toBeUndefined();
    });
  });

  test('should reject invalid Stellar addresses', () => {
    const invalidAddresses = [
      '',
      'invalid',
      'ACKFBEIYTKP5RDBQMUTAPDCOOMCQIYLCY6T2NFCQHWZO6BQRMZ3CRARB', // starts with A
      'GCKFBEIYTKP5RDBQMUTAPDCOOMCQIYLCY6T2NFCQHWZO6BQRMZ3CRAR', // too short
      'GCKFBEIYTKP5RDBQMUTAPDCOOMCQIYLCY6T2NFCQHWZO6BQRMZ3CRARBB', // too long
    ];

    invalidAddresses.forEach(address => {
      const result = validateStellarAddress(address);
      expect(result.isValid).toBe(false);
      expect(result.error).toBeDefined();
    });
  });
});

describe('Form Validation', () => {
  test('should validate complete registration form', () => {
    const result = validateRegistrationForm(
      'test@example.com',
      'John Doe',
      'password123'
    );
    expect(result.isValid).toBe(true);
    expect(result.errors).toHaveLength(0);
  });

  test('should validate registration form with password confirmation', () => {
    const result = validateRegistrationForm(
      'test@example.com',
      'John Doe',
      'password123',
      'password123'
    );
    expect(result.isValid).toBe(true);
    expect(result.errors).toHaveLength(0);
  });

  test('should reject registration form with mismatched passwords', () => {
    const result = validateRegistrationForm(
      'test@example.com',
      'John Doe',
      'password123',
      'different123'
    );
    expect(result.isValid).toBe(false);
    expect(result.errors).toContain('Passwords do not match');
  });

  test('should validate complete login form', () => {
    const result = validateLoginForm('test@example.com', 'password123');
    expect(result.isValid).toBe(true);
    expect(result.errors).toHaveLength(0);
  });

  test('should reject incomplete login form', () => {
    const result = validateLoginForm('', '');
    expect(result.isValid).toBe(false);
    expect(result.errors.length).toBeGreaterThan(0);
  });
});

describe('Password Change Validation', () => {
  test('should validate correct password change', () => {
    const result = validatePasswordChange(
      'oldpassword123',
      'newpassword456',
      'newpassword456'
    );
    expect(result.isValid).toBe(true);
    expect(result.errors).toHaveLength(0);
  });

  test('should reject password change with same password', () => {
    const result = validatePasswordChange(
      'password123',
      'password123',
      'password123'
    );
    expect(result.isValid).toBe(false);
    expect(result.errors).toContain('New password must be different from current password');
  });

  test('should reject password change with mismatched confirmation', () => {
    const result = validatePasswordChange(
      'oldpassword123',
      'newpassword456',
      'different456'
    );
    expect(result.isValid).toBe(false);
    expect(result.errors).toContain('New passwords do not match');
  });
});

describe('Input Sanitization', () => {
  test('should sanitize potentially dangerous input', () => {
    const dangerousInputs = [
      '<script>alert("xss")</script>',
      'javascript:alert("xss")',
      'onclick=alert("xss")',
      '  normal text  ',
    ];

    const expectedOutputs = [
      'alert("xss")',
      'alert("xss")',
      'alert("xss")',
      'normal text',
    ];

    dangerousInputs.forEach((input, index) => {
      const result = sanitizeInput(input);
      expect(result).toBe(expectedOutputs[index]);
    });
  });
});

describe('Rate Limiter', () => {
  test('should allow requests within limit', () => {
    const limiter = new RateLimiter(3, 1000); // 3 attempts per second
    
    expect(limiter.isAllowed('user1')).toBe(true);
    expect(limiter.isAllowed('user1')).toBe(true);
    expect(limiter.isAllowed('user1')).toBe(true);
  });

  test('should block requests exceeding limit', () => {
    const limiter = new RateLimiter(2, 1000); // 2 attempts per second
    
    expect(limiter.isAllowed('user1')).toBe(true);
    expect(limiter.isAllowed('user1')).toBe(true);
    expect(limiter.isAllowed('user1')).toBe(false);
  });

  test('should reset after time window', async () => {
    const limiter = new RateLimiter(1, 100); // 1 attempt per 100ms
    
    expect(limiter.isAllowed('user1')).toBe(true);
    expect(limiter.isAllowed('user1')).toBe(false);
    
    // Wait for window to reset
    await new Promise(resolve => setTimeout(resolve, 150));
    
    expect(limiter.isAllowed('user1')).toBe(true);
  });

  test('should track different users separately', () => {
    const limiter = new RateLimiter(1, 1000);
    
    expect(limiter.isAllowed('user1')).toBe(true);
    expect(limiter.isAllowed('user2')).toBe(true);
    expect(limiter.isAllowed('user1')).toBe(false);
    expect(limiter.isAllowed('user2')).toBe(false);
  });

  test('should calculate remaining time correctly', () => {
    const limiter = new RateLimiter(1, 1000);
    
    limiter.isAllowed('user1');
    limiter.isAllowed('user1'); // This should exceed limit
    
    const remainingTime = limiter.getRemainingTime('user1');
    expect(remainingTime).toBeGreaterThan(0);
    expect(remainingTime).toBeLessThanOrEqual(1000);
  });

  test('should reset user attempts', () => {
    const limiter = new RateLimiter(1, 1000);
    
    expect(limiter.isAllowed('user1')).toBe(true);
    expect(limiter.isAllowed('user1')).toBe(false);
    
    limiter.reset('user1');
    expect(limiter.isAllowed('user1')).toBe(true);
  });
});
