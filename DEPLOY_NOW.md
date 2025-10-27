# 🚀 Deploy Contract to Sepolia - Step by Step Guide

## ⚡ Quick Deploy (Recommended - Remix IDE)

Follow these exact steps to deploy your FHE contract in **10 minutes**.

---

## 📋 Prerequisites Checklist

Before starting, ensure you have:

- [ ] **MetaMask wallet** installed in browser
- [ ] **Sepolia ETH** in your wallet (get from faucet below)
- [ ] **Contract code** (already in `contract/cipher.sol`)

### Get Sepolia ETH (Free)

Visit any of these faucets:
1. **Alchemy Faucet**: https://www.alchemy.com/faucets/ethereum-sepolia
2. **Infura Faucet**: https://www.infura.io/faucet/sepolia
3. **Google Cloud Faucet**: https://cloud.google.com/application/web3/faucet/ethereum/sepolia

You need approximately **0.05 Sepolia ETH** for deployment.

---

## 🎯 Deployment Steps

### Step 1: Open Remix IDE

1. Visit: **https://remix.ethereum.org/**
2. Wait for Remix to load completely

### Step 2: Install Zama FHE Plugin

1. Click on **"🔌 Plugin Manager"** icon (left sidebar, bottom)
2. Search for: **"Zama fhEVM"**
3. Click **"Activate"** on the Zama plugin
4. You should see a new Zama icon in the left sidebar

### Step 3: Create Contract File

1. Click on **"📁 File Explorer"** icon (left sidebar, top)
2. In the `contracts` folder, click the **"📄 New File"** icon
3. Name it: **`PrivateGradeSystem.sol`**
4. Click on the new file to open it

### Step 4: Copy Contract Code

1. Open your local file: `contract/cipher.sol`
2. Copy **ALL** the code (Ctrl+A, Ctrl+C)
3. Paste it into Remix: `PrivateGradeSystem.sol`
4. Remix will auto-save

**Important:** The contract code is:

```solidity
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {FHE, euint32, externalEuint32, ebool} from "@fhevm/solidity/lib/FHE.sol";
import {SepoliaConfig} from "@fhevm/solidity/config/ZamaConfig.sol";

/// @title Private Grade System using FHE
/// @notice A system where teachers can input student scores, students can decrypt their own scores,
/// and schools can only check if scores meet admission thresholds without seeing actual scores
contract PrivateGradeSystem is SepoliaConfig {
    // ... (rest of contract code)
}
```

### Step 5: Compile Contract

1. Click on **"🔨 Solidity Compiler"** icon (left sidebar)
2. Select compiler version: **0.8.24** or **0.8.24+commit.xxx**
3. Make sure "Auto compile" is checked
4. Click **"Compile PrivateGradeSystem.sol"** button
5. Wait for compilation (should show green checkmark ✓)

**Troubleshooting:**
- If you see errors about `@fhevm/solidity`, the Zama plugin will handle this automatically
- Red errors? Double-check you copied the complete contract code

### Step 6: Connect MetaMask to Sepolia

1. Open MetaMask
2. Click network dropdown (top of MetaMask)
3. Select **"Sepolia test network"**
4. If you don't see it:
   - Click "Show test networks"
   - Enable "Show test networks" in Settings
   - Go back and select Sepolia

**Verify:**
- ✓ Network shows: "Sepolia test network"
- ✓ You have Sepolia ETH balance

### Step 7: Deploy via Zama Plugin

1. Click on **"Zama fhEVM"** icon (left sidebar - you activated this in Step 2)
2. Make sure contract **"PrivateGradeSystem"** is selected
3. Click **"Deploy"** button

**What happens:**
- Zama plugin compiles contract with FHE support
- MetaMask popup appears
- Contract deployment transaction shown

### Step 8: Confirm Deployment in MetaMask

1. MetaMask popup will show:
   - **Contract deployment**
   - Gas fee estimate
   - "Confirm" button

2. Check gas fee (should be reasonable, ~0.005-0.01 ETH)
3. Click **"Confirm"**
4. Wait for transaction to be mined (~15-30 seconds)

### Step 9: Copy Contract Address

1. After deployment succeeds, Remix will show:
   - **Deployed Contracts** section
   - Your contract instance with address

2. Find the contract address (starts with `0x`)
3. Click the **📋 Copy** icon next to address
4. **Save this address** - you'll need it!

**Example address:**
```
0x742d35Cc6634C0532925a3b844Bc454e4438f44e
```

### Step 10: Verify on Etherscan

1. Go to: **https://sepolia.etherscan.io/**
2. Paste your contract address in search
3. You should see:
   - ✓ Contract creation transaction
   - ✓ Contract deployed
   - ✓ Balance: 0 ETH

4. Click on contract address
5. You'll see the contract page

**Save this link!** You can view all transactions here.

---

## ✅ Deployment Complete!

Congratulations! Your FHE contract is now live on Sepolia.

**What you have now:**
- ✅ Contract deployed to Sepolia testnet
- ✅ Contract address copied
- ✅ Verified on Etherscan
- ✅ Ready to use with frontend

---

## 🔧 Configure Frontend

Now let's connect your deployed contract to the frontend.

### Step 1: Create .env File

```bash
cd /Users/zhuyingjie/code/zama/cipher-grade-vault
cp .env.example .env
```

### Step 2: Edit .env File

Open `.env` and add your contract address:

```env
# Replace with YOUR contract address from Step 9
VITE_CONTRACT_ADDRESS=0x742d35Cc6634C0532925a3b844Bc454e4438f44e

# These are already correct
VITE_SEPOLIA_CHAIN_ID=11155111
VITE_SEPOLIA_RPC_URL=https://ethereum-sepolia-rpc.publicnode.com
```

### Step 3: Build for Production

```bash
npm run build
```

This creates an optimized production build with **real FHE SDK**.

### Step 4: Preview Production Build

```bash
npm run preview
```

Visit: **http://localhost:4173**

---

## 🧪 Test Your Deployed Contract

### Test 1: Connect Wallet

1. Open application: http://localhost:4173
2. Click **"Connect Wallet"**
3. Approve MetaMask connection
4. You should see your address in top right

### Test 2: As Owner (Authorize Teacher)

1. Go to **"Owner"** page
2. You should see:
   - ✓ Your address as Owner
   - ✓ Contract address displayed
3. Click **"Self-Authorize as Teacher (Test)"**
4. Approve MetaMask transaction
5. Wait for confirmation
6. You're now an authorized teacher!

### Test 3: As Teacher (Submit Grade)

1. Go to **"Teacher"** page
2. You should see: "✓ You are authorized as a teacher"
3. Enter:
   - **Student Address**: Use another address or your own
   - **Grade**: 85
4. Click **"Submit Encrypted Grade"**
5. Wait for:
   - ⏳ FHE encryption (~2-3 seconds)
   - ⏳ MetaMask transaction approval
   - ⏳ Transaction mining (~15-30 seconds)
6. Success! Grade is now encrypted on-chain

### Test 4: As Student (View Grade)

1. Switch MetaMask to the student address (or use same if testing)
2. Go to **"Student"** page
3. You should see:
   - Encrypted data (handle and proof)
   - **"Decrypt My Grade"** button
4. Click **"Decrypt My Grade"**
5. Sign decryption request in MetaMask
6. Wait ~2-3 seconds
7. See your actual grade: **85**

### Test 5: Verify on Etherscan

1. Go to your contract on Etherscan
2. Click **"Events"** tab
3. You should see:
   - `TeacherAuthorized` event
   - `ScoreSubmitted` event
4. Click on transactions to see details

---

## 🎉 Success!

You now have:

- ✅ **Contract deployed** to Sepolia
- ✅ **Frontend configured** with contract address
- ✅ **Real FHE encryption** working
- ✅ **Full privacy** for student grades
- ✅ **Verifiable on Etherscan**

---

## 📊 What Just Happened?

### The Full Flow

```
1. Teacher enters grade (85)
       ↓
2. Frontend encrypts with FHE SDK
       ↓
3. Encrypted data sent to blockchain
       ↓
4. Contract stores encrypted euint32
       ↓
5. Only student can decrypt
       ↓
6. Student sees actual grade (85)
```

### On-Chain Privacy

- **Stored on blockchain:** Encrypted data only
- **Network transmission:** Encrypted
- **Contract state:** Encrypted euint32
- **Visible to others:** Nothing (just encrypted bytes)
- **Decryptable by:** Student only (with their private key)

---

## 🚀 Next Steps

### For Development

1. **Test all roles** - Owner, Teacher, Student
2. **Try different grades** - Test various scores
3. **Multiple students** - Submit grades for different addresses
4. **Grant access** - Test the `grantAccess` function
5. **Monitor transactions** - Watch on Etherscan

### For Production

1. **Deploy to mainnet** (when ready)
2. **Get security audit** (recommended)
3. **Set up monitoring** (transaction tracking)
4. **Document admin procedures** (teacher authorization, etc.)
5. **Deploy frontend** to hosting service

---

## 🐛 Troubleshooting

### Issue: "Insufficient funds"

**Solution:** Get more Sepolia ETH from faucets (see Prerequisites)

### Issue: "Transaction failed"

**Solutions:**
1. Check you have enough Sepolia ETH
2. Try increasing gas limit in MetaMask
3. Check Sepolia network is not congested

### Issue: "Contract address not showing in frontend"

**Solutions:**
1. Verify `.env` file exists in project root
2. Check `VITE_CONTRACT_ADDRESS` is set correctly
3. Rebuild: `npm run build`
4. Restart preview: `npm run preview`

### Issue: "FHE encryption fails"

**Solutions:**
1. Make sure you're using production build (`npm run build`)
2. Check browser console for errors
3. Verify you're on Sepolia network
4. Try hard refresh (Ctrl+Shift+R)

### Issue: "Can't decrypt grade"

**Solutions:**
1. Ensure student address matches wallet address
2. Check grade was submitted for this student
3. Verify you're connected with correct wallet
4. Check contract gave permission (FHE.allow was called)

---

## 📞 Need Help?

If you encounter issues:

1. **Check browser console** for error messages
2. **Check Etherscan** for transaction status
3. **Verify MetaMask** is on Sepolia
4. **Check .env file** has correct contract address
5. **Read error messages** carefully

### Resources

- **Zama Docs**: https://docs.zama.ai/fhevm
- **Remix Docs**: https://remix-ide.readthedocs.io/
- **Sepolia Faucet**: https://sepoliafaucet.com/
- **Sepolia Explorer**: https://sepolia.etherscan.io/

---

## 🎯 Deployment Checklist

Before considering deployment complete:

- [ ] Contract compiled successfully in Remix
- [ ] Deployed to Sepolia via Zama plugin
- [ ] Contract address copied and saved
- [ ] Verified on Sepolia Etherscan
- [ ] `.env` file created and configured
- [ ] Production build created (`npm run build`)
- [ ] Frontend tested with real contract
- [ ] Owner can authorize teachers
- [ ] Teacher can submit encrypted grades
- [ ] Student can decrypt their grade
- [ ] All transactions visible on Etherscan

---

## 🏆 You Did It!

Your privacy-preserving grade management system is now live on Ethereum Sepolia testnet with **real fully homomorphic encryption**!

Student grades are now:
- ✅ Encrypted on-chain
- ✅ Only decryptable by students
- ✅ Verifiable and tamper-proof
- ✅ Completely private

**This is production-ready FHE technology! 🎊**

---

**Contract Address:** `YOUR_ADDRESS_HERE`
**Etherscan:** `https://sepolia.etherscan.io/address/YOUR_ADDRESS_HERE`
**Frontend:** `http://localhost:4173`

Enjoy your fully functional FHE application!
