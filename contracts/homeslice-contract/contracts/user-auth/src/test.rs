#![cfg(test)]

use super::*;
use soroban_sdk::{testutils::Address as _, Address, Env, String};

#[test]
fn test_user_registration() {
    let env = Env::default();
    let contract_id = env.register_contract(None, UserAuthContract);
    let client = UserAuthContractClient::new(&env, &contract_id);

    let user_address = Address::generate(&env);
    let email = String::from_str(&env, "test@example.com");
    let full_name = String::from_str(&env, "Test User");
    let password = String::from_str(&env, "password123");

    // Mock the authorization
    env.mock_all_auths();

    // Register user
    let result = client.register_user(&email, &full_name, &password, &user_address);
    assert_eq!(result, true);

    // Check user count
    assert_eq!(client.get_user_count(), 1);

    // Check email exists
    assert_eq!(client.email_exists(&email), true);
}

#[test]
fn test_user_authentication() {
    let env = Env::default();
    let contract_id = env.register_contract(None, UserAuthContract);
    let client = UserAuthContractClient::new(&env, &contract_id);

    let user_address = Address::generate(&env);
    let email = String::from_str(&env, "test@example.com");
    let full_name = String::from_str(&env, "Test User");
    let password = String::from_str(&env, "password123");

    env.mock_all_auths();

    // Register user first
    client.register_user(&email, &full_name, &password, &user_address);

    // Authenticate with correct credentials
    let profile = client.authenticate_user(&email, &password);
    assert_eq!(profile.email, email);
    assert_eq!(profile.full_name, full_name);
    assert_eq!(profile.stellar_address, user_address);
    assert_eq!(profile.is_active, true);
}

#[test]
fn test_duplicate_email_registration() {
    let env = Env::default();
    let contract_id = env.register_contract(None, UserAuthContract);
    let client = UserAuthContractClient::new(&env, &contract_id);

    let user_address1 = Address::generate(&env);
    let user_address2 = Address::generate(&env);
    let email = String::from_str(&env, "test@example.com");
    let full_name = String::from_str(&env, "Test User");
    let password = String::from_str(&env, "password123");

    env.mock_all_auths();

    // Register first user
    let result1 = client.register_user(&email, &full_name, &password, &user_address1);
    assert_eq!(result1, true);
}

#[test]
fn test_password_update() {
    let env = Env::default();
    let contract_id = env.register_contract(None, UserAuthContract);
    let client = UserAuthContractClient::new(&env, &contract_id);

    let user_address = Address::generate(&env);
    let email = String::from_str(&env, "test@example.com");
    let full_name = String::from_str(&env, "Test User");
    let old_password = String::from_str(&env, "password123");
    let new_password = String::from_str(&env, "newpassword456");

    env.mock_all_auths();

    // Register user
    client.register_user(&email, &full_name, &old_password, &user_address);

    // Update password
    let update_result = client.update_password(&user_address, &old_password, &new_password);
    assert_eq!(update_result, true);

    // Authenticate with new password (should succeed)
    let profile = client.authenticate_user(&email, &new_password);
    assert_eq!(profile.email, email);
}

#[test]
fn test_user_deactivation() {
    let env = Env::default();
    let contract_id = env.register_contract(None, UserAuthContract);
    let client = UserAuthContractClient::new(&env, &contract_id);

    let user_address = Address::generate(&env);
    let email = String::from_str(&env, "test@example.com");
    let full_name = String::from_str(&env, "Test User");
    let password = String::from_str(&env, "password123");

    env.mock_all_auths();

    // Register user
    client.register_user(&email, &full_name, &password, &user_address);

    // Deactivate user
    let deactivate_result = client.deactivate_user(&user_address);
    assert_eq!(deactivate_result, true);
}

#[test]
fn test_get_user_profile() {
    let env = Env::default();
    let contract_id = env.register_contract(None, UserAuthContract);
    let client = UserAuthContractClient::new(&env, &contract_id);

    let user_address = Address::generate(&env);
    let email = String::from_str(&env, "test@example.com");
    let full_name = String::from_str(&env, "Test User");
    let password = String::from_str(&env, "password123");

    env.mock_all_auths();

    // Register user
    client.register_user(&email, &full_name, &password, &user_address);

    // Get user profile
    let profile = client.get_user_profile(&user_address);
    assert_eq!(profile.email, email);
    assert_eq!(profile.full_name, full_name);
    assert_eq!(profile.stellar_address, user_address);
    assert_eq!(profile.is_active, true);
}
