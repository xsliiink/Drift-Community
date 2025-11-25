import { ethers } from "hardhat";

async function main() {
  const UserRegistry = await ethers.getContractFactory("UserRegistry");
  const userRegistry = await UserRegistry.deploy();
  await userRegistry.deployed();

  console.log("UserRegistry deployed to:",userRegistry.address)
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
