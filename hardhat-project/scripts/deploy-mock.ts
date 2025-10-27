import { ethers } from "hardhat";

async function main() {
  console.log("🚀 Starting Mock contract deployment...\n");

  // Get deployer account
  const [deployer] = await ethers.getSigners();
  console.log("📝 Deploying contracts with account:", deployer.address);

  // Check balance
  const balance = await ethers.provider.getBalance(deployer.address);
  console.log("💰 Account balance:", ethers.formatEther(balance), "ETH\n");

  if (balance === 0n) {
    throw new Error("❌ Deployer account has no ETH!");
  }

  // Deploy Mock contract
  console.log("📦 Deploying MockPrivateGradeSystem contract...");
  const MockPrivateGradeSystem = await ethers.getContractFactory("MockPrivateGradeSystem");

  const contract = await MockPrivateGradeSystem.deploy();
  await contract.waitForDeployment();

  const contractAddress = await contract.getAddress();

  console.log("\n✅ MockPrivateGradeSystem deployed to:", contractAddress);
  console.log("🔗 Transaction hash:", contract.deploymentTransaction()?.hash);

  // Get owner address
  const owner = await contract.owner();
  console.log("👤 Contract owner:", owner);

  // Summary
  console.log("\n" + "=".repeat(60));
  console.log("📋 DEPLOYMENT SUMMARY (MOCK VERSION)");
  console.log("=".repeat(60));
  console.log("Contract Address:", contractAddress);
  console.log("Owner Address:   ", owner);
  console.log("Network:         ", (await ethers.provider.getNetwork()).name);
  console.log("Chain ID:        ", (await ethers.provider.getNetwork()).chainId);
  console.log("=".repeat(60));

  console.log("\n📝 Next steps:");
  console.log("1. Update .env file:");
  console.log("   VITE_CONTRACT_ADDRESS=" + contractAddress);
  console.log("\n2. Verify contract on Etherscan:");
  console.log("   npx hardhat verify --network sepolia " + contractAddress);
  console.log("\n3. Update frontend config:");
  console.log("   Update CONTRACT_ADDRESS in src/config/contract.ts");

  // Save deployment info
  const fs = require("fs");
  const deploymentInfo = {
    contractName: "MockPrivateGradeSystem",
    network: (await ethers.provider.getNetwork()).name,
    chainId: Number((await ethers.provider.getNetwork()).chainId),
    contractAddress: contractAddress,
    owner: owner,
    deployer: deployer.address,
    timestamp: new Date().toISOString(),
    transactionHash: contract.deploymentTransaction()?.hash,
  };

  fs.writeFileSync(
    "deployment-mock-info.json",
    JSON.stringify(deploymentInfo, null, 2)
  );
  console.log("\n💾 Deployment info saved to deployment-mock-info.json");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error("\n❌ Deployment failed:");
    console.error(error);
    process.exit(1);
  });
