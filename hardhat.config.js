require("@nomicfoundation/hardhat-toolbox");
require("dotenv").config();

const SEPOLIA_RPC_URL = process.env.SEPOLIA_RPC_URL || "https://sepolia.infura.io/v3/";
const PRIVATE_KEY = process.env.PRIVATE_KEY;

// Only use private key if it's a valid hex string (32 bytes = 64 hex chars + 0x = 66, or just check length > 60)
const accounts = (PRIVATE_KEY && PRIVATE_KEY.length > 60) ? [PRIVATE_KEY] : [];

/** @type import('hardhat/config').HardhatUserConfig */
module.exports = {
    solidity: "0.8.20",
    networks: {
        hardhat: {
            chainId: 31337,
        },
        sepolia: {
            url: SEPOLIA_RPC_URL,
            accounts: accounts,
        },
    },
};
