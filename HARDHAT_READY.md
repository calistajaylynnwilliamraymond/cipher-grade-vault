# ✅ Hardhat Deployment Setup Complete!

## 🎉 Everything is Ready!

Your FHE contract is set up and ready to deploy using Hardhat + Zama's fhEVM template.

---

## 📁 What Was Set Up

### 1. Zama's fhEVM Hardhat Template

**Location:** `/Users/zhuyingjie/code/zama/fhevm-hardhat-template/`

This is the official template from Zama for compiling and deploying FHE contracts.

### 2. Your Contract

**Copied to:** `fhevm-hardhat-template/contracts/PrivateGradeSystem.sol`

Your FHE-enabled grade management contract is ready to compile.

### 3. Deployment Script

**Created:** `fhevm-hardhat-template/scripts/deployPrivateGradeSystem.ts`

Custom deployment script that will:
- ✅ Deploy to Sepolia
- ✅ Save deployment info
- ✅ Auto-update your frontend .env
- ✅ Provide Etherscan link

### 4. Helper Scripts

**Created:**
- `checkBalance.ts` - Check your wallet balance
- `DEPLOY_INSTRUCTIONS.md` - Complete deployment guide

---

## 🚀 Deploy Now (3 Steps)

### Step 1: Configure Your Wallet (2 minutes)

```bash
cd /Users/zhuyingjie/code/zama/fhevm-hardhat-template

# Set your MetaMask mnemonic (12 words)
npx hardhat vars set MNEMONIC
```

**When prompted:** Enter your 12-word phrase (get from MetaMask → Settings → Security & Privacy → Reveal Secret Recovery Phrase)

**Optional:** Set Infura API key (or use public RPC)
```bash
npx hardhat vars set INFURA_API_KEY
```

### Step 2: Check Your Balance (30 seconds)

```bash
npx hardhat run scripts/checkBalance.ts --network sepolia
```

**Need Sepolia ETH?**
- https://sepoliafaucet.com/
- https://www.alchemy.com/faucets/ethereum-sepolia

You need **~0.05 ETH**

### Step 3: Deploy! (2 minutes)

```bash
npx hardhat run scripts/deployPrivateGradeSystem.ts --network sepolia
```

**The script will:**
1. Deploy your contract to Sepolia
2. Show the contract address
3. Auto-update `cipher-grade-vault/.env`
4. Give you Etherscan link
5. Provide next steps

---

## 📖 Detailed Instructions

See the complete guide:

```bash
cat /Users/zhuyingjie/code/zama/fhevm-hardhat-template/DEPLOY_INSTRUCTIONS.md
```

Or open: `fhevm-hardhat-template/DEPLOY_INSTRUCTIONS.md`

---

## 🎯 Quick Start (Copy-Paste)

```bash
# Navigate to template
cd /Users/zhuyingjie/code/zama/fhevm-hardhat-template

# Configure wallet
npx hardhat vars set MNEMONIC
# Enter your 12-word phrase when prompted

# Check balance
npx hardhat run scripts/checkBalance.ts --network sepolia

# Deploy contract
npx hardhat run scripts/deployPrivateGradeSystem.ts --network sepolia

# Done! Contract address will be shown and saved
```

---

## 📊 After Deployment

The deployment script automatically:

### 1. Updates Frontend .env

Your `cipher-grade-vault/.env` will be created with:
```env
VITE_CONTRACT_ADDRESS=0xYourDeployedAddress
VITE_SEPOLIA_CHAIN_ID=11155111
VITE_SEPOLIA_RPC_URL=https://ethereum-sepolia-rpc.publicnode.com
```

### 2. Saves Deployment Info

Creates `fhevm-hardhat-template/deployment-info.json` with:
- Contract address
- Deployer address
- Network info
- Transaction hash
- Etherscan link
- Timestamp

### 3. Provides Next Steps

Tells you exactly what to do next:
- Build frontend
- Test as Owner
- Test as Teacher
- Test as Student

---

## 🧪 Test After Deployment

```bash
# Build production frontend
cd /Users/zhuyingjie/code/zama/cipher-grade-vault
npm run build

# Preview
npm run preview
# Visit http://localhost:4173
```

### Test Workflow

1. **As Owner:**
   - Connect MetaMask
   - Go to "Owner" page
   - See your address as owner
   - Authorize a teacher

2. **As Teacher:**
   - Submit encrypted grade for a student
   - Wait for transaction
   - Check on Etherscan

3. **As Student:**
   - Decrypt your grade
   - Verify it's correct

---

## 📁 File Structure

```
/Users/zhuyingjie/code/zama/
│
├── cipher-grade-vault/           # Your main project
│   ├── src/                      # Frontend
│   ├── contract/                 # Original contract
│   ├── .env                      # ← Auto-created by deploy script
│   ├── HARDHAT_READY.md         # ← This file
│   └── HARDHAT_DEPLOY.md        # ← Detailed guide
│
└── fhevm-hardhat-template/       # Deployment environment
    ├── contracts/
    │   └── PrivateGradeSystem.sol
    ├── scripts/
    │   ├── deployPrivateGradeSystem.ts  ← Deploy script
    │   └── checkBalance.ts               ← Balance checker
    ├── deployment-info.json              ← Created after deploy
    ├── DEPLOY_INSTRUCTIONS.md            ← How to deploy
    └── node_modules/                     ← FHE dependencies
```

---

## 🔗 Important Files

| File | Purpose |
|------|---------|
| `fhevm-hardhat-template/DEPLOY_INSTRUCTIONS.md` | **Read this to deploy** |
| `fhevm-hardhat-template/scripts/deployPrivateGradeSystem.ts` | Deployment script |
| `fhevm-hardhat-template/contracts/PrivateGradeSystem.sol` | Your contract |
| `cipher-grade-vault/HARDHAT_DEPLOY.md` | Detailed technical guide |
| `cipher-grade-vault/.env` | Auto-created with address |

---

## 🐛 Common Issues

### "Cannot find module"

**Solution:** Install dependencies
```bash
cd /Users/zhuyingjie/code/zama/fhevm-hardhat-template
npm install
```

### "Invalid mnemonic"

**Solution:**
- Make sure you entered all 12 words
- Words should be space-separated
- No quotes needed
- Try again: `npx hardhat vars set MNEMONIC`

### "Insufficient funds"

**Solution:**
- Get Sepolia ETH from faucets
- Need ~0.05 ETH for deployment

### "Network error"

**Solution:**
- Use public RPC instead of Infura
- Edit `hardhat.config.ts`
- Change URL to: `https://ethereum-sepolia-rpc.publicnode.com`

---

## 💡 Pro Tips

1. **Save your contract address** - You'll need it!
2. **Check Etherscan** - Verify deployment succeeded
3. **Test thoroughly** - All three roles (Owner, Teacher, Student)
4. **Monitor transactions** - Watch on Etherscan
5. **Keep deployment-info.json** - Backup important info

---

## 🎓 What Happens During Deployment

```
1. Connect to Sepolia network
   ↓
2. Compile contract with FHE support
   ↓
3. Deploy to Sepolia testnet
   ↓
4. Wait for transaction confirmation
   ↓
5. Get contract address
   ↓
6. Save deployment info
   ↓
7. Update frontend .env
   ↓
8. Show success message + next steps
```

---

## 📞 Need Help?

1. **Read deployment instructions:**
   ```bash
   cat fhevm-hardhat-template/DEPLOY_INSTRUCTIONS.md
   ```

2. **Check balance:**
   ```bash
   cd fhevm-hardhat-template
   npx hardhat run scripts/checkBalance.ts --network sepolia
   ```

3. **Review configuration:**
   ```bash
   npx hardhat vars list
   ```

---

## ✅ Pre-Deployment Checklist

Before running deployment:

- [ ] Template cloned and dependencies installed
- [ ] Contract copied to contracts folder
- [ ] Mnemonic configured (`npx hardhat vars set MNEMONIC`)
- [ ] Have at least 0.05 Sepolia ETH
- [ ] MetaMask on Sepolia network
- [ ] Ready to approve transaction

---

## 🚀 Ready to Deploy!

Everything is set up. When you're ready:

```bash
cd /Users/zhuyingjie/code/zama/fhevm-hardhat-template
npx hardhat run scripts/deployPrivateGradeSystem.ts --network sepolia
```

**The deployment will take ~2-3 minutes total:**
- 30 seconds: Compilation
- 30 seconds: Transaction submission
- 30-60 seconds: Mining confirmation
- 30 seconds: Saving info

---

## 🎉 After Successful Deployment

You'll see output like:

```
✅ Contract Deployed Successfully!

Contract Address: 0x742d35Cc6634C0532925a3b844Bc454e4438f44e
Etherscan: https://sepolia.etherscan.io/address/0x742d...

✅ Updated cipher-grade-vault/.env with contract address!

🎉 NEXT STEPS:
1. Verify contract on Etherscan
2. Test contract with frontend
3. Test as Owner
4. Test as Teacher
5. Test as Student
```

Then just follow the next steps!

---

**🎯 Start Deployment:**

```bash
cd /Users/zhuyingjie/code/zama/fhevm-hardhat-template
npx hardhat vars set MNEMONIC
npx hardhat run scripts/deployPrivateGradeSystem.ts --network sepolia
```

Good luck! 🚀
