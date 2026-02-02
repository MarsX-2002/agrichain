# AgriChain Blockchain Project - Unit 12 Assignment

**Student Name:** Mikey
**Course:** BTEC Level 6

## Project Overview
AgriChain is a decentralized supply chain solution for the agricultural sector. It utilizes Ethereum smart contracts to ensure transparency, fair payments, and product traceability.

## Contents
This submission folder contains:
1.  **Smart Contracts:** Located in `contracts/`
    *   `ProduceToken.sol` (ERC-20 Payment Token)
    *   `FarmRegistry.sol` (Identity Management)
    *   `ProcurementOrder.sol` (Escrow Logic)
2.  **Tests:** Located in `test/` (Note: Functional validation performed via Remix due to local environment constraints. See `screenshots/` and Technical Report).
3.  **Deployment Scripts:** Located in `scripts/`
4.  **Evidence:** Screenshots of deployment and interaction in `screenshots/`
5.  **Reports:**
    *   `TECHNICAL_REPORT.md`: Comprehensive analysis of architecture, consensus, and cryptography (LO1-LO3).
    *   `WHITE_PAPER.md`: Analysis of societal, legal, and economic impacts (LO4).

## Setup & Installation

### Prerequisites
*   Node.js (v18+)
*   npm

### Installation
1.  Navigate to the project directory:
    ```bash
    cd agri-chain-blockchain
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```

### Compilation
To compile the smart contracts:
```bash
npx hardhat compile
```

### Deployment (Sepolia Testnet)
To deploy the contracts to the Sepolia testnet:
1.  Create a `.env` file with `SEPOLIA_RPC_URL` and `PRIVATE_KEY`.
2.  Run:
    ```bash
    npx hardhat run scripts/deploy.js --network sepolia
    ```

### Testing
To run the automated test suite:
```bash
npx hardhat test
```
*(Note: If local tests fail due to environment versioning, please refer to the RemixScreenshots in the `screenshots` folder as proof of functional logic).*
