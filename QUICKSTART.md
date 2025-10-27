# Quick Start - CipherGrade Vault with FHE

Get your FHE-powered grade management system running in 5 minutes!

## Prerequisites

- MetaMask wallet
- Sepolia ETH ([Get from faucet](https://sepoliafaucet.com/))
- Node.js 18+

## Option 1: Quick Test with Mock Data (No Deployment)

**Start in 30 seconds:**

```bash
# Install dependencies
npm install

# Start dev server
npm run dev
```

Visit `http://localhost:8080` and explore the UI with test data.

## Option 2: Full FHE Deployment (Recommended)

### Step 1: Deploy Contract (5 minutes)

**Easiest Method - Use Remix:**

1. Open [Remix IDE](https://remix.ethereum.org/)
2. Install **"Zama fhEVM"** plugin
3. Create new file: `PrivateGradeSystem.sol`
4. Copy content from `contract/cipher.sol`
5. Compile with Solidity 0.8.24
6. Deploy using Zama plugin to Sepolia
7. **Copy the contract address** ← Important!

### Step 2: Configure Frontend (1 minute)

```bash
# Create environment file
cp .env.example .env

# Edit .env and add your contract address:
# VITE_CONTRACT_ADDRESS=0xYourContractAddressHere
```

### Step 3: Run Application (1 minute)

```bash
# Install dependencies (if not done)
npm install

# Start development server
npm run dev
```

Visit `http://localhost:8080`

### Step 4: Test FHE Features (3 minutes)

#### As Owner (Your Wallet):

1. Click "Connect Wallet"
2. Go to "Owner" page
3. Click "Self-Authorize as Teacher (Test)"

#### As Teacher:

1. Go to "Teacher" page
2. Enter any student address (can be your own for testing)
3. Enter a grade (0-100)
4. Click "Submit Encrypted Grade"
5. ✨ **Watch the FHE encryption happen!**
6. Approve MetaMask transaction

#### As Student:

1. Go to "Student" page
2. Click "Decrypt My Grade"
3. Sign decryption request
4. 🎉 **See your decrypted grade!**

## What Makes This Special?

### Traditional System:
```
Teacher → Plaintext Grade (85) → Database → Anyone can read
```

### FHE System (This App):
```
Teacher → Encrypted (0xabc123...) → Blockchain → Only student can decrypt
```

### Privacy Benefits:

- ✅ Grades encrypted on-chain
- ✅ Only student can decrypt
- ✅ No one else can see actual grades
- ✅ Verifiable and tamper-proof
- ✅ Fully decentralized

## Key Features

| Feature | Status |
|---------|--------|
| FHE Encryption | ✓ Real Zama SDK |
| Wallet Connection | ✓ MetaMask |
| Teacher Authorization | ✓ Owner-controlled |
| Encrypted Submission | ✓ FHE-powered |
| Secure Decryption | ✓ Student-only |
| English UI | ✓ Fully translated |
| Responsive Design | ✓ Mobile-friendly |

## Architecture

```
┌─────────────────────────────────────────────────────────┐
│                      Frontend (React)                     │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐  │
│  │    Owner     │  │   Teacher    │  │   Student    │  │
│  │  Dashboard   │  │   Portal     │  │   Center     │  │
│  └──────────────┘  └──────────────┘  └──────────────┘  │
│         │                  │                  │          │
│         └──────────────────┼──────────────────┘          │
│                            │                              │
│                    ┌───────▼────────┐                    │
│                    │   FHE SDK      │                    │
│                    │  (Encryption)  │                    │
│                    └───────┬────────┘                    │
└────────────────────────────┼─────────────────────────────┘
                             │
                    ┌────────▼────────┐
                    │   Ethereum      │
                    │   (Sepolia)     │
                    └────────┬────────┘
                             │
                    ┌────────▼────────┐
                    │  FHE Contract   │
                    │  (Encrypted     │
                    │   Storage)      │
                    └─────────────────┘
```

## Tech Stack

- **Frontend:** React 18 + TypeScript + Vite
- **UI:** Shadcn/ui + Tailwind CSS
- **Web3:** ethers.js v6
- **FHE:** Zama FHE SDK (relayer-sdk@0.2.0)
- **Smart Contract:** Solidity 0.8.24 + fhEVM
- **Network:** Sepolia Testnet

## File Structure

```
cipher-grade-vault/
├── src/
│   ├── components/      # UI components
│   ├── pages/          # Main pages (Owner, Teacher, Student)
│   ├── hooks/          # React hooks (useWallet, useContract)
│   ├── utils/          # FHE utilities
│   └── config/         # Contract config
├── contract/           # Solidity contract
├── hardhat-project/    # Deployment tools
└── public/            # Static assets
```

## Important Files

- **`src/utils/fhe.ts`** - FHE encryption/decryption
- **`src/hooks/useContract.ts`** - Smart contract interactions
- **`contract/cipher.sol`** - FHE-enabled smart contract
- **`.env`** - Configuration (create from .env.example)

## Troubleshooting

### Dev Server Won't Start
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
npm run dev
```

### Contract Errors
- Ensure contract is deployed to Sepolia
- Verify contract address in `.env`
- Check you have Sepolia ETH

### FHE Initialization Fails
- Check browser console for errors
- Ensure using modern browser (Chrome/Firefox/Edge)
- Try hard refresh (Ctrl+Shift+R)

### MetaMask Issues
- Switch to Sepolia network (Chain ID: 11155111)
- Add Sepolia RPC if needed: `https://ethereum-sepolia-rpc.publicnode.com`

## Next Steps

Once you have it running:

1. ✅ Test all three roles
2. ✅ Verify encryption works
3. ✅ Check decryption requires correct wallet
4. ✅ View transactions on Sepolia Etherscan
5. 📚 Read [FHE_DEPLOYMENT_GUIDE.md](./FHE_DEPLOYMENT_GUIDE.md) for production deployment

## Need Help?

- **FHE SDK Issues:** Check [Zama Documentation](https://docs.zama.ai/fhevm)
- **Contract Issues:** Verify on [Sepolia Etherscan](https://sepolia.etherscan.io/)
- **Frontend Issues:** Check browser console for errors

## Production Deployment

When ready for production:

```bash
# Build optimized bundle
npm run build

# Deploy dist/ folder to:
# - Vercel (recommended)
# - Netlify
# - AWS S3 + CloudFront
# - Your own server
```

---

**That's it! You're now running a privacy-preserving grade system with FHE! 🚀**

Grades are encrypted on-chain and only students can decrypt their own grades.
