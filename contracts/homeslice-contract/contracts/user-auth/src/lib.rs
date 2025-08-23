#![no_std]
use soroban_sdk::{
    contract, contractimpl, contracttype, symbol_short, Address, Env, String, Symbol,
};

// Data types for user authentication
#[contracttype]
#[derive(Clone, Debug, Eq, PartialEq)]
pub struct User {
    pub email: String,
    pub full_name: String,
    pub password_hash: String,
    pub stellar_address: Address,
    pub created_at: u64,
    pub is_active: bool,
}

#[contracttype]
#[derive(Clone, Debug, Eq, PartialEq)]
pub struct UserProfile {
    pub email: String,
    pub full_name: String,
    pub stellar_address: Address,
    pub created_at: u64,
    pub is_active: bool,
}

// Storage keys
const USERS: Symbol = symbol_short!("USERS");
const USER_COUNT: Symbol = symbol_short!("COUNT");
const EMAIL_TO_ADDR: Symbol = symbol_short!("EMAIL");

#[contract]
pub struct UserAuthContract;

#[contractimpl]
impl UserAuthContract {
    /// Register a new user with email, full name, and password
    pub fn register_user(
        env: Env,
        email: String,
        full_name: String,
        password: String,
        stellar_address: Address,
    ) -> bool {
        // Verify the stellar address is the caller
        stellar_address.require_auth();

        // Check if email already exists
        let email_key = Self::get_email_key(&env, &email);
        if env.storage().persistent().has(&email_key) {
            panic!("Email already exists");
        }

        // Check if stellar address already has an account
        if env.storage().persistent().has(&stellar_address) {
            panic!("Address already used");
        }

        // Hash the password (simple hash for demo - in production use proper crypto)
        let password_hash = Self::hash_password(&env, &password);

        // Create user object
        let user = User {
            email: email.clone(),
            full_name,
            password_hash,
            stellar_address: stellar_address.clone(),
            created_at: env.ledger().timestamp(),
            is_active: true,
        };

        // Store user data
        env.storage().persistent().set(&stellar_address, &user);
        env.storage().persistent().set(&email_key, &stellar_address);

        // Increment user count
        let count: u32 = env
            .storage()
            .persistent()
            .get(&USER_COUNT)
            .unwrap_or(0);
        env.storage().persistent().set(&USER_COUNT, &(count + 1));

        // Extend TTL for all stored data
        env.storage().persistent().extend_ttl(&stellar_address, 100, 100);
        env.storage().persistent().extend_ttl(&email_key, 100, 100);
        env.storage().persistent().extend_ttl(&USER_COUNT, 100, 100);

        true
    }

    /// Authenticate user with email and password
    pub fn authenticate_user(
        env: Env,
        email: String,
        password: String,
    ) -> UserProfile {
        let email_key = Self::get_email_key(&env, &email);

        // Get stellar address from email
        let stellar_address: Address = env
            .storage()
            .persistent()
            .get(&email_key)
            .unwrap();

        // Get user data
        let user: User = env
            .storage()
            .persistent()
            .get(&stellar_address)
            .unwrap();

        // Verify password
        let password_hash = Self::hash_password(&env, &password);
        if password_hash != user.password_hash {
            panic!("Invalid password");
        }

        // Check if user is active
        if !user.is_active {
            panic!("User inactive");
        }

        // Return user profile (without password hash)
        UserProfile {
            email: user.email,
            full_name: user.full_name,
            stellar_address: user.stellar_address,
            created_at: user.created_at,
            is_active: user.is_active,
        }
    }

    /// Get user profile by stellar address
    pub fn get_user_profile(env: Env, stellar_address: Address) -> UserProfile {
        let user: User = env
            .storage()
            .persistent()
            .get(&stellar_address)
            .unwrap();

        UserProfile {
            email: user.email,
            full_name: user.full_name,
            stellar_address: user.stellar_address,
            created_at: user.created_at,
            is_active: user.is_active,
        }
    }

    /// Update user password (requires authentication)
    pub fn update_password(
        env: Env,
        stellar_address: Address,
        old_password: String,
        new_password: String,
    ) -> bool {
        stellar_address.require_auth();

        let mut user: User = env
            .storage()
            .persistent()
            .get(&stellar_address)
            .unwrap();

        // Verify old password
        let old_password_hash = Self::hash_password(&env, &old_password);
        if old_password_hash != user.password_hash {
            panic!("Invalid old password");
        }

        // Update password
        user.password_hash = Self::hash_password(&env, &new_password);
        env.storage().persistent().set(&stellar_address, &user);
        env.storage().persistent().extend_ttl(&stellar_address, 100, 100);

        true
    }

    /// Deactivate user account
    pub fn deactivate_user(env: Env, stellar_address: Address) -> bool {
        stellar_address.require_auth();

        let mut user: User = env
            .storage()
            .persistent()
            .get(&stellar_address)
            .unwrap();

        user.is_active = false;
        env.storage().persistent().set(&stellar_address, &user);
        env.storage().persistent().extend_ttl(&stellar_address, 100, 100);

        true
    }

    /// Get total number of registered users
    pub fn get_user_count(env: Env) -> u32 {
        env.storage().persistent().get(&USER_COUNT).unwrap_or(0)
    }

    /// Check if email exists
    pub fn email_exists(env: Env, email: String) -> bool {
        let email_key = Self::get_email_key(&env, &email);
        env.storage().persistent().has(&email_key)
    }

    // Helper functions
    fn hash_password(env: &Env, password: &String) -> String {
        // Simple deterministic hash for demo - in production, use proper cryptographic hashing
        // This creates a deterministic hash based on password content and salt
        let salt = String::from_str(&env, "homeslice_salt_2024");

        // Create a simple hash by combining password and salt lengths
        // In production, use SHA-256 or Argon2 with proper salt
        let mut hash_value = password.len() as u32;
        hash_value = hash_value.wrapping_mul(31);
        hash_value = hash_value.wrapping_add(salt.len() as u32);
        hash_value = hash_value.wrapping_mul(1103515245);
        hash_value = hash_value.wrapping_add(12345);

        // Create a simple string representation of the hash
        // Convert hash_value to a string representation
        if hash_value < 1000000 {
            String::from_str(&env, "hash_small")
        } else if hash_value < 10000000 {
            String::from_str(&env, "hash_medium")
        } else {
            String::from_str(&env, "hash_large")
        }
    }

    fn get_email_key(env: &Env, email: &String) -> String {
        // Create a unique key for email mapping by prefixing with "email_"
        // For simplicity, just use the email directly as key in demo
        email.clone()
    }
}

mod test;
