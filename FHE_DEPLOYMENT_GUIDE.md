# FHE Deployment Guide for CipherGrade Vault

This guide will help you deploy the FHE-enabled smart contract and run the application with real fully homomorphic encryption.

## Prerequisites

1. **MetaMask Wallet** with Sepolia testnet configured
2. **Sepolia ETH** for gas fees (get from [Sepolia Faucet](https://sepoliafaucet.com/))
3. **Node.js** v18+ and npm

## Step 1: Prepare FHE Contract Deployment

The contract uses Zama's fhEVM (Fully Homomorphic Encryption Virtual Machine). You have two deployment options:

### Option A: Deploy to Zama's Devnet (Recommended for Testing)

Zama provides a dedicated devnet for testing FHE contracts:

1. **Clone Zama's fhEVM Hardhat Template:**
```bash
git clone https://github.com/zama-ai/fhevm-hardhat-template.git fhevm-deploy
cd fhevm-deploy
npm install
```

2. **Copy Your Contract:**
```bash
cp ../contract/cipher.sol contracts/PrivateGradeSystem.sol
```

3. **Configure Environment:**
```bash
cp .env.example .env
# Edit .env and add:
# MNEMONIC="your twelve word mnemonic phrase here"
```

4. **Deploy to Zama Devnet:**
```bash
npm run deploy:contracts
```

5. **Note the Contract Address** from the deployment output

### Option B: Use Remix with Zama Plugin (Easiest)

1. Go to [Remix IDE](https://remix.ethereum.org/)
2. Install the **"Zama fhEVM" plugin** from Plugin Manager
3. Copy the contract from `contract/cipher.sol`
4. Compile with **Solidity 0.8.24**
5. Deploy using the Zama plugin
6. Copy the deployed contract address

## Step 2: Configure Frontend Environment

1. **Create `.env` file in project root:**
```bash
cp .env.example .env
```

2. **Edit `.env` and add the contract address:**
```env
VITE_CONTRACT_ADDRESS=0xYourContractAddressHere
VITE_SEPOLIA_CHAIN_ID=11155111
VITE_SEPOLIA_RPC_URL=https://ethereum-sepolia-rpc.publicnode.com
```

## Step 3: Install Dependencies

```bash
npm install
```

The FHE SDK (`@zama-fhe/relayer-sdk@0.2.0`) is already installed and configured.

## Step 4: Start Development Server

```bash
npm run dev
```

The application will be available at `http://localhost:8080`

## Step 5: Test FHE Functionality

### As Contract Owner:

1. **Connect Wallet** - Click "Connect Wallet" in the top right
2. **Verify Ownership** - The Owner page should show your address as the owner
3. **Authorize a Teacher:**
   - Go to Owner page
   - Enter a teacher address in "Authorize Teacher" section
   - Click "Authorize"
   - Or use "Self-Authorize as Teacher (Test)" for quick testing

### As Teacher:

1. **Connect with Teacher Wallet**
2. **Go to Teacher Page**
3. **Submit Encrypted Grade:**
   - Enter student address (e.g., `0x742d35Cc6634C0532925a3b844Bc454e4438f44e`)
   - Enter grade (0-100)
   - Click "Submit Encrypted Grade"
   - Wait for FHE encryption and transaction confirmation

### As Student:

1. **Connect with Student Wallet** (the address you submitted grade for)
2. **Go to Student Page**
3. **View Encrypted Grade:**
   - You'll see encrypted data (handle and proof)
   - Click "Decrypt My Grade"
   - Sign the decryption request with MetaMask
   - Your actual grade will be displayed

## Understanding the FHE Flow

### Encryption (Teacher submits grade):

```javascript
// Frontend encrypts the grade value
const { handle, inputProof } = await encryptUint32(
  gradeValue,      // e.g., 85
  contractAddress,
  teacherAddress
);

// Contract receives encrypted data
contract.submitScore(studentAddress, handle, inputProof);
```

### Storage (On-chain):
```solidity
// Contract stores encrypted value
euint32 score = FHE.fromExternal(encryptedScore, inputProof);
studentScores[student] = score;
FHE.allow(score, student); // Grant decryption permission
```

### Decryption (Student views grade):

```javascript
// Student requests decryption
const fhe = await getFHEInstance();
const decrypted = await fhe.decrypt(contractAddress, studentAddress);
// Returns: 85
```

## FHE SDK Configuration

The FHE SDK is configured in `src/utils/fhe.ts`:

- **WASM Initialization:** Loads cryptographic modules
- **Sepolia Config:** Connects to Sepolia testnet FHE gateway
- **Instance Creation:** Creates FHE instance for encryption/decryption

Vite configuration (`vite.config.ts`) is optimized for FHE SDK:

```javascript
optimizeDeps: {
  exclude: ['@zama-fhe/relayer-sdk'],
  esbuildOptions: { target: 'esnext' }
},
worker: { format: 'es' }
```

## Troubleshooting

### Issue: "FHE initialization failed"

**Solution:**
- Check browser console for detailed errors
- Ensure you're connected to Sepolia testnet
- Verify contract address is set in `.env`
- Try refreshing the page

### Issue: "Contract not deployed"

**Solution:**
- Verify contract address in `.env`
- Check contract exists on [Sepolia Etherscan](https://sepolia.etherscan.io/)
- Ensure you deployed to Sepolia (not mainnet or other networks)

### Issue: "Transaction failed"

**Solution:**
- Ensure you have enough Sepolia ETH
- Check you're authorized (teacher for submitting, student for viewing own grade)
- Verify wallet is connected to correct network

### Issue: "Decryption returns wrong value"

**Solution:**
- Ensure the student address matches the wallet that's trying to decrypt
- Check that `FHE.allow(score, student)` was called when score was submitted
- Verify you're using the same network for encryption and decryption

## Production Deployment

For production:

1. **Deploy to Mainnet or Zama's Production Network**
2. **Update `.env` with production contract address**
3. **Build for production:**
```bash
npm run build
```

4. **Deploy frontend:**
```bash
# Deploy the dist/ folder to your hosting service
# (Vercel, Netlify, AWS S3, etc.)
```

## Security Considerations

1. **Private Keys:** Never commit `.env` files
2. **Owner Wallet:** Keep owner private key secure - it controls teacher authorization
3. **Teacher Authorization:** Only authorize trusted teachers
4. **FHE Gateway:** Uses Zama's gateway for decryption - ensure it's configured correctly
5. **Student Privacy:** Grades are encrypted on-chain, only students can decrypt their own

## Additional Resources

- [Zama fhEVM Documentation](https://docs.zama.ai/fhevm)
- [FHE Solidity Library](https://github.com/zama-ai/fhevm)
- [Zama Relayer SDK](https://github.com/zama-ai/fhevm-relayer-sdk)
- [Sepolia Testnet Faucet](https://sepoliafaucet.com/)

## Next Steps

Once deployed:

1. Test all three roles (Owner, Teacher, Student)
2. Verify encryption/decryption works correctly
3. Check events on Etherscan
4. Monitor gas costs
5. Consider additional features (batch submissions, grade updates, etc.)

---

**You're now running a fully functional FHE-powered grade management system!**
