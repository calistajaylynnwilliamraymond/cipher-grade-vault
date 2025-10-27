# CipherGrade Vault 🔐

**Privacy-preserving grade management system powered by Fully Homomorphic Encryption (FHE)**

A decentralized application that allows teachers to submit student grades in encrypted form on the blockchain, where only the students themselves can decrypt and view their grades. Built with Zama's fhEVM technology.

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Powered by Zama](https://img.shields.io/badge/Powered%20by-Zama%20FHE-blue)](https://www.zama.ai/)
[![Ethereum](https://img.shields.io/badge/Ethereum-Sepolia-lightgrey)](https://sepolia.etherscan.io/)

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Visit `http://localhost:8080` to see the application.

**For full FHE deployment:** See [QUICKSTART.md](./QUICKSTART.md)

## ✨ Features

### 🔒 Fully Homomorphic Encryption
- Grades encrypted on-chain using Zama's FHE technology
- Only students can decrypt their own grades
- Complete privacy for sensitive educational data

### 👥 Role-Based Access Control
- **Owner:** Manage teacher authorizations
- **Teacher:** Submit encrypted grades
- **Student:** Decrypt and view own grades

### 🌐 Web3 Integration
- MetaMask wallet connection
- Ethereum Sepolia testnet
- Real-time transaction updates

### 🎨 Modern UI
- Responsive design (desktop & mobile)
- Dark mode optimized
- Smooth animations and transitions
- Fully English interface

## 📚 Documentation

- **[QUICKSTART.md](./QUICKSTART.md)** - Get started in 5 minutes
- **[FHE_DEPLOYMENT_GUIDE.md](./FHE_DEPLOYMENT_GUIDE.md)** - Complete deployment guide
- **[FHE_UPGRADE_SUMMARY.md](./FHE_UPGRADE_SUMMARY.md)** - Technical upgrade details

## 🏗️ Architecture

```
Frontend (React + TypeScript)
    ↓
FHE SDK (Zama Relayer SDK)
    ↓
Smart Contract (Solidity + fhEVM)
    ↓
Ethereum Blockchain (Sepolia)
```

### Tech Stack

- **Frontend:** React 18, TypeScript, Vite
- **UI Framework:** Shadcn/ui, Tailwind CSS
- **Web3:** ethers.js v6
- **FHE:** Zama FHE Relayer SDK v0.2.0
- **Smart Contract:** Solidity 0.8.24, fhEVM
- **Network:** Ethereum Sepolia Testnet

## 🔐 How It Works

### 1. Teacher Submits Grade

```typescript
// Frontend encrypts the grade value
const { handle, inputProof } = await encryptUint32(85, contractAddress, teacherAddress);

// Encrypted data sent to blockchain
await contract.submitScore(studentAddress, handle, inputProof);
```

### 2. Blockchain Stores Encrypted Grade

```solidity
// Contract stores encrypted value
euint32 score = FHE.fromExternal(encryptedScore, inputProof);
studentScores[student] = score;

// Grant decryption permission to student only
FHE.allow(score, student);
```

### 3. Student Decrypts Grade

```typescript
// Student requests decryption
const fhe = await getFHEInstance();
const grade = await fhe.decrypt(contractAddress, studentAddress);
// Returns: 85
```

## 📁 Project Structure

```
cipher-grade-vault/
├── src/
│   ├── components/          # UI components
│   │   ├── ui/             # Shadcn UI components
│   │   ├── Layout.tsx      # Main layout with navigation
│   │   └── MockModeAlert.tsx
│   ├── pages/              # Main application pages
│   │   ├── Dashboard.tsx   # Homepage
│   │   ├── Owner.tsx       # Owner management
│   │   ├── Teacher.tsx     # Grade submission
│   │   ├── Student.tsx     # Grade viewing
│   │   ├── Settings.tsx    # Application settings
│   │   └── Events.tsx      # Audit log
│   ├── hooks/              # React hooks
│   │   ├── useWallet.ts    # Wallet connection
│   │   └── useContract.ts  # Contract interactions
│   ├── utils/              # Utility functions
│   │   ├── fhe.ts          # Real FHE SDK
│   │   └── fhe.mock.ts     # Mock for testing
│   └── config/
│       └── contract.ts     # Contract ABI & config
├── contract/
│   └── cipher.sol          # FHE smart contract
├── hardhat-project/        # Deployment tools
│   ├── contracts/
│   ├── scripts/
│   └── hardhat.config.ts
└── public/                 # Static assets
```

## 🛠️ Installation

### Prerequisites

- Node.js 18 or higher
- npm or yarn
- MetaMask browser extension
- Sepolia ETH ([Get from faucet](https://sepoliafaucet.com/))

### Setup

```bash
# Clone the repository
git clone <YOUR_GIT_URL>
cd cipher-grade-vault

# Install dependencies
npm install

# Create environment file
cp .env.example .env

# Edit .env and add your contract address
# VITE_CONTRACT_ADDRESS=0xYourContractAddress
```

## 🚀 Deployment

### Deploy Smart Contract

**Option 1: Remix (Easiest)**

1. Open [Remix IDE](https://remix.ethereum.org/)
2. Install Zama fhEVM plugin
3. Copy `contract/cipher.sol`
4. Compile with Solidity 0.8.24
5. Deploy to Sepolia using Zama plugin
6. Copy contract address to `.env`

**Option 2: Hardhat**

See [FHE_DEPLOYMENT_GUIDE.md](./FHE_DEPLOYMENT_GUIDE.md) for detailed instructions.

### Deploy Frontend

```bash
# Build production bundle
npm run build

# Deploy dist/ folder to:
# - Vercel (recommended)
# - Netlify
# - AWS S3 + CloudFront
# - Your own server
```

## 📖 Usage Guide

### As Contract Owner

1. Connect wallet (you'll be recognized as owner)
2. Navigate to "Owner" page
3. Authorize teachers by entering their addresses
4. Monitor authorization events

### As Teacher

1. Connect wallet with authorized teacher address
2. Navigate to "Teacher" page
3. Enter student address and grade (0-100)
4. Click "Submit Encrypted Grade"
5. Approve transaction in MetaMask
6. Grade is encrypted and stored on-chain

### As Student

1. Connect wallet with your student address
2. Navigate to "Student" page
3. If you have a grade, you'll see encrypted data
4. Click "Decrypt My Grade"
5. Sign decryption request in MetaMask
6. View your actual grade

## 🔍 Key Concepts

### Fully Homomorphic Encryption (FHE)

FHE allows computations on encrypted data without decrypting it. In this application:

- **Confidentiality:** Grades encrypted at rest and in transit
- **Privacy:** Only authorized parties can decrypt
- **Verifiability:** All operations recorded on blockchain
- **Immutability:** Grades cannot be altered once submitted

### Access Control

- **Owner:** Full control over teacher authorization
- **Teachers:** Can submit grades only when authorized
- **Students:** Can only decrypt their own grades
- **Third Parties:** Cannot access any grade data

## 🧪 Testing

### Test with Mock Data

```bash
npm run dev
# Application runs with test data, no blockchain needed
```

### Test with Real FHE

1. Deploy contract to Sepolia
2. Configure `.env` with contract address
3. Connect MetaMask to Sepolia
4. Test all three roles

### Testing Checklist

- [ ] Owner can authorize teachers
- [ ] Teacher can submit encrypted grades
- [ ] Student can decrypt own grades
- [ ] Unauthorized users cannot decrypt
- [ ] Events are logged correctly
- [ ] UI is responsive on mobile

## 🔧 Configuration

### Environment Variables

Create `.env` file:

```env
VITE_CONTRACT_ADDRESS=0xYourContractAddress
VITE_SEPOLIA_CHAIN_ID=11155111
VITE_SEPOLIA_RPC_URL=https://ethereum-sepolia-rpc.publicnode.com
```

### Network Configuration

Sepolia Testnet:
- Chain ID: 11155111
- RPC: https://ethereum-sepolia-rpc.publicnode.com
- Explorer: https://sepolia.etherscan.io/

## 🐛 Troubleshooting

### Common Issues

**FHE SDK initialization fails**
- Check browser console for errors
- Ensure modern browser (Chrome/Firefox/Edge)
- Try hard refresh (Ctrl+Shift+R)

**Contract not found**
- Verify contract address in `.env`
- Check contract on Sepolia Etherscan
- Ensure correct network in MetaMask

**Transaction fails**
- Check you have sufficient Sepolia ETH
- Verify you're authorized (teacher/student)
- Check network congestion

**Decryption fails**
- Ensure using correct student wallet
- Verify grade was submitted for this address
- Check permission was granted (FHE.allow)

See [FHE_DEPLOYMENT_GUIDE.md](./FHE_DEPLOYMENT_GUIDE.md) for more troubleshooting.

## 📊 Performance

### FHE Operations

- **SDK Initialization:** 2-3 seconds (first load)
- **Encryption:** 1-2 seconds per grade
- **Decryption:** 2-3 seconds (requires signature)
- **Contract Calls:** Standard Ethereum gas

### Optimization

- FHE instance cached after initialization
- Loading states for all crypto operations
- Optimized Vite build configuration
- Code splitting for faster loads

## 🔐 Security

### Best Practices

1. **Never commit `.env` files** - Contains sensitive addresses
2. **Protect owner private key** - Controls authorization
3. **Test on testnet first** - Verify before mainnet
4. **Monitor gas costs** - FHE operations are more expensive
5. **Audit contract code** - Before production deployment

### Privacy Guarantees

- ✅ Grades encrypted with FHE
- ✅ Only students can decrypt own grades
- ✅ No plaintext data on-chain
- ✅ Verifiable operations
- ✅ Tamper-proof records

## 🤝 Contributing

Contributions welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- **Zama** - For the amazing FHE technology and fhEVM
- **Ethereum** - For the blockchain infrastructure
- **Shadcn/ui** - For beautiful UI components
- **Vite** - For fast development experience

## 📞 Support

- **Documentation:** [Zama Docs](https://docs.zama.ai/fhevm)
- **Issues:** Create an issue on GitHub
- **Community:** Join Zama Discord

## 🗺️ Roadmap

- [x] FHE SDK integration
- [x] Smart contract deployment
- [x] Full UI translation to English
- [x] Responsive design
- [ ] Batch grade submissions
- [ ] Grade update history
- [ ] Mobile app (React Native)
- [ ] Analytics dashboard
- [ ] Multi-signature support
- [ ] Mainnet deployment

---

**Built with ❤️ using Zama FHE technology**

Ensuring student privacy through cutting-edge cryptography.
