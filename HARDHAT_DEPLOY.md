# 🔨 Deploy FHE Contract with Hardhat

## ⚠️ Important Note About FHE Contracts

**FHE contracts require special compilation tools from Zama.**

Standard Hardhat cannot compile `@fhevm/solidity` imports. You have two options:

---

## 🎯 Option 1: Use Zama's fhEVM Hardhat Template (Recommended)

This is the **official and easiest way** to deploy FHE contracts with Hardhat.

### Step 1: Clone Zama's Template

```bash
cd /Users/zhuyingjie/code/zama
git clone https://github.com/zama-ai/fhevm-hardhat-template.git
cd fhevm-hardhat-template
```

### Step 2: Install Dependencies

```bash
npm install
```

### Step 3: Copy Your Contract

```bash
# Copy your contract to the template
cp ../cipher-grade-vault/contract/cipher.sol contracts/PrivateGradeSystem.sol
```

### Step 4: Configure Environment

```bash
# Create .env file
cp .env.example .env
```

Edit `.env`:
```env
MNEMONIC="your twelve word mnemonic phrase here"
# Or use private key:
PRIVATE_KEY=your_private_key_here
```

**⚠️ Get your mnemonic from MetaMask:**
1. Open MetaMask
2. Click menu (three dots)
3. Account Details → Show Secret Recovery Phrase
4. Enter password → Copy phrase

### Step 5: Deploy to Sepolia

```bash
npm run deploy:contracts
```

This will:
- ✅ Compile with FHE support
- ✅ Deploy to Sepolia testnet
- ✅ Show contract address
- ✅ Save deployment info

### Step 6: Copy Contract Address

The script will output:
```
PrivateGradeSystem deployed to: 0x742d35Cc6634C0532925a3b844Bc454e4438f44e
```

**Save this address!**

### Step 7: Configure Frontend

```bash
cd /Users/zhuyingjie/code/zama/cipher-grade-vault

# Add to .env
echo "VITE_CONTRACT_ADDRESS=0x742d35Cc6634C0532925a3b844Bc454e4438f44e" > .env
```

---

## 🎯 Option 2: Use Existing Hardhat Project (Advanced)

If you want to use the existing hardhat-project in this repo, you need to add FHE compilation support.

### ⚠️ This is Complex!

The standard Hardhat toolchain doesn't support FHE. You would need to:

1. **Install Zama's compiler plugin** (not yet available as npm package)
2. **Configure custom compilation** for fhEVM
3. **Handle FHE-specific deployment** logic

**Recommendation:** Use Option 1 instead (Zama's template).

---

## 🚀 Quick Deploy (Using Zama Template)

Here's the complete workflow in one code block:

```bash
# Navigate to zama directory
cd /Users/zhuyingjie/code/zama

# Clone Zama's template
git clone https://github.com/zama-ai/fhevm-hardhat-template.git
cd fhevm-hardhat-template

# Install dependencies
npm install

# Copy your contract
cp ../cipher-grade-vault/contract/cipher.sol contracts/PrivateGradeSystem.sol

# Setup environment
cp .env.example .env
# Edit .env and add your MNEMONIC or PRIVATE_KEY

# Deploy to Sepolia
npm run deploy:contracts

# Note the contract address from output
# Example: 0x742d35Cc6634C0532925a3b844Bc454e4438f44e

# Go back to your project
cd ../cipher-grade-vault

# Configure frontend
echo "VITE_CONTRACT_ADDRESS=0xYourAddressHere" > .env

# Build and test
npm run build
npm run preview
```

---

## 📋 Prerequisites

### What You Need

- ✅ **Sepolia ETH** (~0.05 ETH) - Get from faucets
- ✅ **MetaMask wallet** with mnemonic phrase
- ✅ **Git** installed
- ✅ **Node.js** 18+
- ✅ **Internet connection**

### Get Your Mnemonic/Private Key

**Option A: Mnemonic (Recommended)**
1. Open MetaMask
2. Settings → Security & Privacy
3. Reveal Secret Recovery Phrase
4. Enter password
5. Copy the 12 words

**Option B: Private Key**
1. Open MetaMask
2. Click account menu
3. Account Details
4. Export Private Key
5. Enter password
6. Copy private key

⚠️ **NEVER share these with anyone!**

---

## 🔧 Detailed Steps

### 1. Setup Zama Template

```bash
cd /Users/zhuyingjie/code/zama
git clone https://github.com/zama-ai/fhevm-hardhat-template.git
cd fhevm-hardhat-template
npm install
```

Expected output:
```
✓ Dependencies installed
✓ Hardhat configured for FHE
✓ Ready to deploy
```

### 2. Add Your Contract

```bash
# Remove example contract (optional)
rm contracts/MyERC20.sol

# Copy your contract
cp ../cipher-grade-vault/contract/cipher.sol contracts/PrivateGradeSystem.sol
```

Verify:
```bash
ls contracts/
# Should show: PrivateGradeSystem.sol
```

### 3. Configure Deployment Script

Create or edit `scripts/deploy.ts`:

```typescript
import { ethers } from "hardhat";

async function main() {
  console.log("Deploying PrivateGradeSystem...");

  const PrivateGradeSystem = await ethers.getContractFactory("PrivateGradeSystem");
  const contract = await PrivateGradeSystem.deploy();

  await contract.waitForDeployment();

  const address = await contract.getAddress();
  console.log("PrivateGradeSystem deployed to:", address);

  // Save to file
  const fs = require('fs');
  const deployInfo = {
    contract: "PrivateGradeSystem",
    address: address,
    network: "sepolia",
    deployer: (await ethers.getSigners())[0].address,
    timestamp: new Date().toISOString()
  };

  fs.writeFileSync(
    'deployment.json',
    JSON.stringify(deployInfo, null, 2)
  );

  console.log("\n✅ Deployment Info:");
  console.log("Contract Address:", address);
  console.log("Network: Sepolia");
  console.log("Deployer:", deployInfo.deployer);
  console.log("\n📝 Saved to deployment.json");
  console.log("\n🔗 View on Etherscan:");
  console.log(`https://sepolia.etherscan.io/address/${address}`);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
```

### 4. Setup Environment

```bash
cp .env.example .env
```

Edit `.env`:
```env
# Use EITHER mnemonic OR private key (not both)

# Option A: Mnemonic (12 words from MetaMask)
MNEMONIC="word1 word2 word3 ... word12"

# Option B: Private Key (from MetaMask export)
# PRIVATE_KEY=0xYourPrivateKeyHere

# RPC URL (default is fine)
SEPOLIA_RPC_URL=https://ethereum-sepolia-rpc.publicnode.com
```

### 5. Check Balance

```bash
# Get your address
npx hardhat run scripts/getAddress.ts
```

Make sure you have **at least 0.05 Sepolia ETH**.

### 6. Deploy Contract

```bash
npm run deploy:contracts
```

Or manually:
```bash
npx hardhat run scripts/deploy.ts --network sepolia
```

Expected output:
```
Deploying PrivateGradeSystem...
PrivateGradeSystem deployed to: 0x742d35Cc6634C0532925a3b844Bc454e4438f44e

✅ Deployment Info:
Contract Address: 0x742d35Cc6634C0532925a3b844Bc454e4438f44e
Network: Sepolia
Deployer: 0xYourAddress

📝 Saved to deployment.json

🔗 View on Etherscan:
https://sepolia.etherscan.io/address/0x742d35Cc6634C0532925a3b844Bc454e4438f44e
```

### 7. Verify Deployment

Visit Etherscan link from output. You should see:
- ✅ Contract created
- ✅ Transaction confirmed
- ✅ Contract address

### 8. Configure Frontend

```bash
cd /Users/zhuyingjie/code/zama/cipher-grade-vault

# Create .env with contract address
cat > .env << EOF
VITE_CONTRACT_ADDRESS=0x742d35Cc6634C0532925a3b844Bc454e4438f44e
VITE_SEPOLIA_CHAIN_ID=11155111
VITE_SEPOLIA_RPC_URL=https://ethereum-sepolia-rpc.publicnode.com
EOF

# Build production
npm run build

# Test
npm run preview
```

---

## 🧪 Test Deployment

### 1. Test Owner Functions

```bash
cd fhevm-hardhat-template

# Create test script
cat > scripts/test.ts << 'EOF'
import { ethers } from "hardhat";

async function main() {
  const contractAddress = "0xYourContractAddress";
  const contract = await ethers.getContractAt("PrivateGradeSystem", contractAddress);

  const owner = await contract.owner();
  console.log("Contract Owner:", owner);

  const signer = (await ethers.getSigners())[0];
  console.log("Your Address:", signer.address);

  if (owner.toLowerCase() === signer.address.toLowerCase()) {
    console.log("✅ You are the owner!");
  }
}

main();
EOF

npx hardhat run scripts/test.ts --network sepolia
```

### 2. Test in Frontend

```bash
cd /Users/zhuyingjie/code/zama/cipher-grade-vault
npm run preview
```

Visit http://localhost:4173 and:
1. Connect wallet
2. Go to Owner page
3. Verify contract address matches
4. Test authorizing a teacher

---

## 📊 Deployment Checklist

- [ ] Cloned Zama's fhEVM Hardhat template
- [ ] Installed dependencies (`npm install`)
- [ ] Copied contract to `contracts/` folder
- [ ] Created `.env` with MNEMONIC or PRIVATE_KEY
- [ ] Have at least 0.05 Sepolia ETH
- [ ] Ran `npm run deploy:contracts`
- [ ] Contract deployed successfully
- [ ] Contract address copied
- [ ] Verified on Sepolia Etherscan
- [ ] Updated frontend `.env` file
- [ ] Built production (`npm run build`)
- [ ] Tested in browser

---

## 🐛 Troubleshooting

### "Cannot find module '@fhevm/solidity'"

**Solution:** You're trying to compile with standard Hardhat. Use Zama's template instead.

### "Insufficient funds"

**Solution:** Get more Sepolia ETH from faucets.

### "Invalid mnemonic"

**Solution:**
- Check you copied all 12 words
- Words should be space-separated
- No extra quotes or characters

### "Network error"

**Solution:**
- Check internet connection
- Try different RPC: https://rpc.sepolia.org
- Check Sepolia is not congested

### "Compilation failed"

**Solution:**
- Ensure using Zama's template
- Check Solidity version is 0.8.24
- Verify contract code is complete

---

## 📁 Project Structure After Deployment

```
zama/
├── cipher-grade-vault/          # Your main project
│   ├── src/                     # Frontend
│   ├── contract/                # Original contract
│   ├── .env                     # Contract address config
│   └── ...
│
└── fhevm-hardhat-template/      # Zama's template
    ├── contracts/               # FHE contracts
    │   └── PrivateGradeSystem.sol
    ├── scripts/                 # Deployment scripts
    │   └── deploy.ts
    ├── deployment.json          # Deployment info
    ├── .env                     # Private key/mnemonic
    └── ...
```

---

## 💡 Pro Tips

1. **Keep Zama template** - Reuse for future FHE deployments
2. **Save deployment.json** - Contains important info
3. **Backup .env** - But never commit it!
4. **Test on Sepolia first** - Always before mainnet
5. **Monitor gas prices** - Deploy during low congestion
6. **Use Etherscan** - Track all transactions
7. **Document everything** - Save all addresses and txs

---

## 🔗 Useful Links

- **Zama fhEVM Template:** https://github.com/zama-ai/fhevm-hardhat-template
- **Zama Docs:** https://docs.zama.ai/fhevm
- **Hardhat Docs:** https://hardhat.org/docs
- **Sepolia Faucet:** https://sepoliafaucet.com/
- **Sepolia Explorer:** https://sepolia.etherscan.io/

---

## 🎯 Summary

**To deploy FHE contract with Hardhat:**

1. ✅ Use Zama's fhEVM Hardhat template
2. ✅ Copy your contract
3. ✅ Configure .env with mnemonic
4. ✅ Run deploy script
5. ✅ Update frontend .env
6. ✅ Test everything

**The key:** Standard Hardhat can't compile FHE contracts. Zama's template has the special tooling needed.

---

**Ready to deploy? Follow the "Quick Deploy" section above!**
