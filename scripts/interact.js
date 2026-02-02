const { ethers } = require("hardhat");

async function main() {
    const [user] = await ethers.getSigners();
    console.log("Interacting with account:", user.address);

    const TOKEN_ADDRESS = "0x1C101dBfFBE928fBe52DAB24A56Cf4AF1A104B42";
    const REGISTRY_ADDRESS = "0x18f6c1687C67caA71faB6740D3f441d756c34374";
    const ORDER_ADDRESS = "0x4fe920A0C7Cf6434Ec712552e3BB0f8f65748E5b";

    // 1. Check & Mint ProduceToken
    const token = await ethers.getContractAt("ProduceToken", TOKEN_ADDRESS);
    let balance = await token.balanceOf(user.address);
    console.log(`Current Balance: ${ethers.formatEther(balance)} AGRO`);

    if (balance < ethers.parseEther("10")) {
        console.log("Minting 100 AGRO for testing...");
        const txMint = await token.mint(user.address, ethers.parseEther("100"));
        await txMint.wait();
        balance = await token.balanceOf(user.address);
        console.log(`New Balance: ${ethers.formatEther(balance)} AGRO`);
    }

    // 2. Register Farm
    const registry = await ethers.getContractAt("FarmRegistry", REGISTRY_ADDRESS);
    const isAlreadyFarm = await registry.isFarm(user.address);
    if (!isAlreadyFarm) {
        console.log("Registering Farm...");
        const tx = await registry.registerFarm("Antigravity Labs", "Remote Cloud", "AI Verified");
        await tx.wait();
        console.log("Farm Registered!");
    } else {
        console.log("Farm already registered.");
    }

    // 3. Create Sample Order
    const orders = await ethers.getContractAt("ProcurementOrder", ORDER_ADDRESS);
    console.log("Creating Sample Order...");
    const txOrder = await orders.createOrder(user.address, ethers.parseEther("5"), "10kg Neural Carrots");
    const receipt = await txOrder.wait();
    console.log(`Order Created! TX: ${receipt.hash}`);

    console.log("\n--- Demo Successful ---");
}

main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});
