use warp::Filter;
use serde::{Deserialize, Serialize};

#[derive(Debug, Deserialize, Serialize, Clone)]
struct ContractInfo {
    contract_id: String,
    network: String,
    rpc_url: String,
}

#[derive(Debug, Deserialize, Serialize, Clone)]
struct HealthResponse {
    status: String,
    message: String,
    contract_info: ContractInfo,
}

#[tokio::main]
async fn main() {
    println!("🚀 Starting HomeSlice Backend Server...");

    // Contract configuration
    let contract_info = ContractInfo {
        contract_id: "CCCZ6JDRMN6PAXRQJNUIEPOBFNJV4JIWCI2WB62LIT37TDMDLAB7DNSL".to_string(),
        network: "testnet".to_string(),
        rpc_url: "https://soroban-testnet.stellar.org".to_string(),
    };

    // CORS configuration
    let cors = warp::cors()
        .allow_any_origin()
        .allow_headers(vec!["content-type"])
        .allow_methods(vec!["GET", "POST", "PUT", "DELETE"]);

    // Health check endpoint
    let health = warp::path("health")
        .and(warp::get())
        .map(move || {
            let response = HealthResponse {
                status: "healthy".to_string(),
                message: "HomeSlice Backend is running".to_string(),
                contract_info: ContractInfo {
                    contract_id: "CCCZ6JDRMN6PAXRQJNUIEPOBFNJV4JIWCI2WB62LIT37TDMDLAB7DNSL".to_string(),
                    network: "testnet".to_string(),
                    rpc_url: "https://soroban-testnet.stellar.org".to_string(),
                },
            };
            warp::reply::json(&response)
        });

    // Contract info endpoint
    let contract_info_clone = contract_info.clone();
    let contract_info_route = warp::path("contract")
        .and(warp::path("info"))
        .and(warp::get())
        .map(move || {
            warp::reply::json(&contract_info_clone)
        });

    // API routes
    let api = warp::path("api")
        .and(health.or(contract_info_route));

    // Combine all routes
    let routes = api.with(cors);

    println!("✅ Server starting on http://localhost:3001");
    println!("📋 Available endpoints:");
    println!("   GET /api/health - Health check");
    println!("   GET /api/contract/info - Contract information");
    println!("");
    println!("🔗 Contract ID: CCCZ6JDRMN6PAXRQJNUIEPOBFNJV4JIWCI2WB62LIT37TDMDLAB7DNSL");
    println!("🌐 Network: Stellar Testnet");

    warp::serve(routes)
        .run(([127, 0, 0, 1], 3001))
        .await;
}
