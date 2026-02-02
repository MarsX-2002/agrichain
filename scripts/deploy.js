const { ethers } = require("hardhat");

async function main() {
    const [deployer] = await ethers.getSigners();

    console.log("Deploying contracts with the account:", deployer.address);

    // Deploy ProduceToken
    const ProduceToken = await ethers.getContractFactory("ProduceToken");
    const produceToken = await ProduceToken.deploy();
    await produceToken.waitForDeployment();
    const tokenAddress = await produceToken.getAddress();
    console.log(`ProduceToken deployed to: ${tokenAddress}`);

    // Deploy FarmRegistry
    const FarmRegistry = await ethers.getContractFactory("FarmRegistry");
    const farmRegistry = await FarmRegistry.deploy();
    await farmRegistry.waitForDeployment();
    const registryAddress = await farmRegistry.getAddress();
    console.log(`FarmRegistry deployed to: ${registryAddress}`);

    // Deploy ProcurementOrder
    const ProcurementOrder = await ethers.getContractFactory("ProcurementOrder");
    const procurementOrder = await ProcurementOrder.deploy(tokenAddress);
    await procurementOrder.waitForDeployment();
    const orderAddress = await procurementOrder.getAddress();
    console.log(`ProcurementOrder deployed to: ${orderAddress}`);

    console.log("Deployment complete!");
}

main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});
