import React, { createContext, useContext, useReducer, useEffect, ReactNode } from 'react';
import { User, SorobanUserProfile } from './types';
import { realSorobanAuthService } from './real-soroban-auth';
import { stellarWallet, WalletInfo } from './stellar-wallet';

// Authentication state interface
interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
  walletInfo: WalletInfo | null;
  sessionExpiry: number | null;
}

// Authentication actions
type AuthAction =
  | { type: 'AUTH_START' }
  | { type: 'AUTH_SUCCESS'; payload: { user: User; sessionExpiry?: number } }
  | { type: 'AUTH_FAILURE'; payload: string }
  | { type: 'LOGOUT' }
  | { type: 'WALLET_CONNECTED'; payload: WalletInfo }
  | { type: 'WALLET_DISCONNECTED' }
  | { type: 'UPDATE_USER'; payload: Partial<User> }
  | { type: 'CLEAR_ERROR' }
  | { type: 'SET_LOADING'; payload: boolean };

// Initial state
const initialState: AuthState = {
  user: null,
  isAuthenticated: false,
  isLoading: false,
  error: null,
  walletInfo: null,
  sessionExpiry: null,
};

// Auth reducer
function authReducer(state: AuthState, action: AuthAction): AuthState {
  switch (action.type) {
    case 'AUTH_START':
      return {
        ...state,
        isLoading: true,
        error: null,
      };

    case 'AUTH_SUCCESS':
      return {
        ...state,
        user: action.payload.user,
        isAuthenticated: true,
        isLoading: false,
        error: null,
        sessionExpiry: action.payload.sessionExpiry || Date.now() + 24 * 60 * 60 * 1000, // 24 hours
      };

    case 'AUTH_FAILURE':
      return {
        ...state,
        user: null,
        isAuthenticated: false,
        isLoading: false,
        error: action.payload,
        sessionExpiry: null,
      };

    case 'LOGOUT':
      return {
        ...state,
        user: null,
        isAuthenticated: false,
        error: null,
        sessionExpiry: null,
      };

    case 'WALLET_CONNECTED':
      return {
        ...state,
        walletInfo: action.payload,
      };

    case 'WALLET_DISCONNECTED':
      return {
        ...state,
        walletInfo: null,
      };

    case 'UPDATE_USER':
      return {
        ...state,
        user: state.user ? { ...state.user, ...action.payload } : null,
      };

    case 'CLEAR_ERROR':
      return {
        ...state,
        error: null,
      };

    case 'SET_LOADING':
      return {
        ...state,
        isLoading: action.payload,
      };

    default:
      return state;
  }
}

// Authentication context interface
interface AuthContextType {
  state: AuthState;
  login: (email: string, password: string) => Promise<boolean>;
  register: (email: string, fullName: string, password: string) => Promise<boolean>;
  logout: () => void;
  connectWallet: () => Promise<WalletInfo | null>;
  disconnectWallet: () => void;
  updatePassword: (oldPassword: string, newPassword: string) => Promise<boolean>;
  refreshSession: () => Promise<void>;
  clearError: () => void;
}

// Create context
const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Storage keys
const STORAGE_KEYS = {
  USER: 'homeslice_user',
  SESSION_EXPIRY: 'homeslice_session_expiry',
  WALLET_INFO: 'homeslice_wallet_info',
};

// Auth provider component
export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(authReducer, initialState);

  // Load persisted auth state on mount
  useEffect(() => {
    loadPersistedState();
  }, []);

  // Auto-logout on session expiry
  useEffect(() => {
    if (state.sessionExpiry && Date.now() > state.sessionExpiry) {
      logout();
    }
  }, [state.sessionExpiry]);

  // Persist auth state to localStorage
  useEffect(() => {
    if (state.user && state.isAuthenticated) {
      localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(state.user));
      if (state.sessionExpiry) {
        localStorage.setItem(STORAGE_KEYS.SESSION_EXPIRY, state.sessionExpiry.toString());
      }
    } else {
      localStorage.removeItem(STORAGE_KEYS.USER);
      localStorage.removeItem(STORAGE_KEYS.SESSION_EXPIRY);
    }

    if (state.walletInfo) {
      localStorage.setItem(STORAGE_KEYS.WALLET_INFO, JSON.stringify(state.walletInfo));
    } else {
      localStorage.removeItem(STORAGE_KEYS.WALLET_INFO);
    }
  }, [state.user, state.isAuthenticated, state.sessionExpiry, state.walletInfo]);

  const loadPersistedState = async () => {
    try {
      // Load user data
      const userStr = localStorage.getItem(STORAGE_KEYS.USER);
      const sessionExpiryStr = localStorage.getItem(STORAGE_KEYS.SESSION_EXPIRY);
      const walletInfoStr = localStorage.getItem(STORAGE_KEYS.WALLET_INFO);

      if (userStr && sessionExpiryStr) {
        const user = JSON.parse(userStr);
        const sessionExpiry = parseInt(sessionExpiryStr);

        // Check if session is still valid
        if (Date.now() < sessionExpiry) {
          dispatch({ type: 'AUTH_SUCCESS', payload: { user, sessionExpiry } });
        } else {
          // Session expired, clear storage
          localStorage.removeItem(STORAGE_KEYS.USER);
          localStorage.removeItem(STORAGE_KEYS.SESSION_EXPIRY);
        }
      }

      // Load wallet info
      if (walletInfoStr) {
        const walletInfo = JSON.parse(walletInfoStr);
        dispatch({ type: 'WALLET_CONNECTED', payload: walletInfo });
      }

      // Check current wallet connection
      const currentWalletInfo = await stellarWallet.getWalletInfo();
      if (currentWalletInfo) {
        dispatch({ type: 'WALLET_CONNECTED', payload: currentWalletInfo });
      }
    } catch (error) {
      console.error('Error loading persisted auth state:', error);
    }
  };

  const login = async (email: string, password: string): Promise<boolean> => {
    dispatch({ type: 'AUTH_START' });

    try {
      const result = await realSorobanAuthService.authenticateUser({ email, password });

      if (result.success && result.user) {
        const user = convertSorobanUserToUser(result.user);
        dispatch({ type: 'AUTH_SUCCESS', payload: { user } });
        return true;
      } else {
        dispatch({ type: 'AUTH_FAILURE', payload: result.error || 'Authentication failed' });
        return false;
      }
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Login failed';
      dispatch({ type: 'AUTH_FAILURE', payload: errorMessage });
      return false;
    }
  };

  const register = async (email: string, fullName: string, password: string): Promise<boolean> => {
    dispatch({ type: 'AUTH_START' });

    try {
      // Connect wallet first
      const walletInfo = await connectWallet();
      if (!walletInfo) {
        dispatch({ type: 'AUTH_FAILURE', payload: 'Wallet connection required for registration' });
        return false;
      }

      const result = await realSorobanAuthService.registerUser({
        email,
        fullName,
        password,
        stellarAddress: walletInfo.publicKey,
      });

      if (result.success && result.user) {
        const user = convertSorobanUserToUser(result.user);
        dispatch({ type: 'AUTH_SUCCESS', payload: { user } });
        return true;
      } else {
        dispatch({ type: 'AUTH_FAILURE', payload: result.error || 'Registration failed' });
        return false;
      }
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Registration failed';
      dispatch({ type: 'AUTH_FAILURE', payload: errorMessage });
      return false;
    }
  };

  const logout = () => {
    dispatch({ type: 'LOGOUT' });
    stellarWallet.disconnect();
    dispatch({ type: 'WALLET_DISCONNECTED' });
  };

  const connectWallet = async (): Promise<WalletInfo | null> => {
    try {
      const walletInfo = await stellarWallet.connect();
      if (walletInfo) {
        dispatch({ type: 'WALLET_CONNECTED', payload: walletInfo });
        
        // Update user with wallet info if authenticated
        if (state.user) {
          dispatch({
            type: 'UPDATE_USER',
            payload: {
              stellarAddress: walletInfo.publicKey,
              walletConnected: true,
            },
          });
        }
      }
      return walletInfo;
    } catch (error) {
      console.error('Failed to connect wallet:', error);
      return null;
    }
  };

  const disconnectWallet = () => {
    stellarWallet.disconnect();
    dispatch({ type: 'WALLET_DISCONNECTED' });
    
    // Update user to reflect disconnected wallet
    if (state.user) {
      dispatch({
        type: 'UPDATE_USER',
        payload: {
          walletConnected: false,
        },
      });
    }
  };

  const updatePassword = async (oldPassword: string, newPassword: string): Promise<boolean> => {
    if (!state.user?.stellarAddress) {
      return false;
    }

    try {
      const success = await realSorobanAuthService.updatePassword(
        state.user.stellarAddress,
        oldPassword,
        newPassword
      );
      return success;
    } catch (error) {
      console.error('Failed to update password:', error);
      return false;
    }
  };

  const refreshSession = async (): Promise<void> => {
    if (!state.user?.email) {
      return;
    }

    try {
      const userProfile = await realSorobanAuthService.getUserProfile(state.user.stellarAddress!);
      if (userProfile) {
        const updatedUser = convertSorobanUserToUser(userProfile);
        dispatch({ type: 'AUTH_SUCCESS', payload: { user: updatedUser } });
      }
    } catch (error) {
      console.error('Failed to refresh session:', error);
    }
  };

  const clearError = () => {
    dispatch({ type: 'CLEAR_ERROR' });
  };

  // Helper function to convert Soroban user to app User
  const convertSorobanUserToUser = (sorobanUser: SorobanUserProfile): User => {
    return {
      id: Date.now(), // Generate a temporary ID
      name: sorobanUser.full_name,
      email: sorobanUser.email,
      kycStatus: 'verified',
      walletConnected: !!state.walletInfo,
      stellarAddress: sorobanUser.stellar_address,
      balances: {},
      isAuthenticated: true,
      createdAt: sorobanUser.created_at,
      isActive: sorobanUser.is_active,
    };
  };

  const contextValue: AuthContextType = {
    state,
    login,
    register,
    logout,
    connectWallet,
    disconnectWallet,
    updatePassword,
    refreshSession,
    clearError,
  };

  return <AuthContext.Provider value={contextValue}>{children}</AuthContext.Provider>;
};

// Hook to use auth context
export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
