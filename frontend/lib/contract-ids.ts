// Stellar Testnet Contract IDs
// Generated automatically by deployment script

export const USER_AUTH_CONTRACT_ID = 'CCCZ6JDRMN6PAXRQJNUIEPOBFNJV4JIWCI2WB62LIT37TDMDLAB7DNSL';
export const HELLO_WORLD_CONTRACT_ID = 'CC4DCDFXHVWMKGG77F2HCMVFVU5ISCS7YOJJZJATHFCFGRS5PP5IABZI';

// Network configuration
export const STELLAR_NETWORK = 'TESTNET';
export const STELLAR_NETWORK_PASSPHRASE = 'Test SDF Network ; September 2015';

// Contract function names
export const USER_AUTH_FUNCTIONS = {
  REGISTER_USER: 'register_user',
  AUTHENTICATE_USER: 'authenticate_user',
  GET_USER_PROFILE: 'get_user_profile',
  UPDATE_PASSWORD: 'update_password',
  DEACTIVATE_USER: 'deactivate_user',
  EMAIL_EXISTS: 'email_exists',
  GET_USER_COUNT: 'get_user_count',
} as const;
