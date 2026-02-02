const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("AgriChain Contracts", function () {
    let ProduceToken, produceToken;
    let FarmRegistry, farmRegistry;
    let ProcurementOrder, procurementOrder;
    let owner, farmer, retailer, other;

    beforeEach(async function () {
        [owner, farmer, retailer, other] = await ethers.getSigners();

        // Deploy ProduceToken
        const ProduceTokenFactory = await ethers.getContractFactory("ProduceToken");
        produceToken = await ProduceTokenFactory.deploy();

        // Deploy FarmRegistry
        const FarmRegistryFactory = await ethers.getContractFactory("FarmRegistry");
        farmRegistry = await FarmRegistryFactory.deploy();

        // Deploy ProcurementOrder
        const ProcurementOrderFactory = await ethers.getContractFactory("ProcurementOrder");
        // Wait for produceToken to be deployed (though deploy() awaits in v6, in v5 it returns contract immediately but not deployed? No, in Hardhat ethers it's usually factory.deploy())
        // Hardhat ethers v5: await factory.deploy(); await contract.deployed();
        // Hardhat ethers v6: await factory.deploy(); await contract.waitForDeployment();

        // Let's assume standard behavior for the installed version.
        await produceToken.waitForDeployment();
        await farmRegistry.waitForDeployment();

        procurementOrder = await ProcurementOrderFactory.deploy(produceToken.target);
        await procurementOrder.waitForDeployment();
    });

    describe("ProduceToken", function () {
        it("Should set the right owner", async function () {
            expect(await produceToken.owner()).to.equal(owner.address);
        });

        it("Should mint tokens", async function () {
            await produceToken.mint(retailer.address, 1000);
            expect(await produceToken.balanceOf(retailer.address)).to.equal(1000);
        });
    });

    describe("FarmRegistry", function () {
        it("Should register a farm", async function () {
            await farmRegistry.connect(farmer).registerFarm("Green Farm", "Valley", "Organic");
            const farm = await farmRegistry.farms(farmer.address);
            expect(farm.name).to.equal("Green Farm");
            expect(farm.active).to.be.true;
        });

        it("Should emit FarmRegistered event", async function () {
            await expect(farmRegistry.connect(farmer).registerFarm("Green Farm", "Valley", "Organic"))
                .to.emit(farmRegistry, "FarmRegistered")
                .withArgs(farmer.address, "Green Farm");
        });
    });

    describe("ProcurementOrder", function () {
        const amount = 100;

        beforeEach(async function () {
            // Retailer needs tokens to pay
            await produceToken.mint(retailer.address, amount);
            await produceToken.connect(retailer).approve(procurementOrder.target, amount);
        });

        it("Should create an order", async function () {
            await procurementOrder.connect(retailer).createOrder(farmer.address, amount, "Apples");
            const order = await procurementOrder.orders(0);
            expect(order.buyer).to.equal(retailer.address);
            expect(order.amount).to.equal(amount);
            expect(order.status).to.equal(0); // Created
        });

        it("Should execute full order flow", async function () {
            // Create
            await procurementOrder.connect(retailer).createOrder(farmer.address, amount, "Apples");

            // Pay
            await procurementOrder.connect(retailer).payOrder(0);
            let order = await procurementOrder.orders(0);
            expect(order.status).to.equal(1); // Paid

            // Delivery
            await procurementOrder.connect(farmer).confirmDelivery(0);
            order = await procurementOrder.orders(0);
            expect(order.status).to.equal(2); // Delivered

            // Complete
            await procurementOrder.connect(retailer).completeOrder(0);
            order = await procurementOrder.orders(0);
            expect(order.status).to.equal(3); // Completed

            // Check balances
            expect(await produceToken.balanceOf(farmer.address)).to.equal(amount);
        });
    });
});
