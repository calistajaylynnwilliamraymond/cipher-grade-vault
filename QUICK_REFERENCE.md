# 🚀 CipherGrade Vault - Quick Reference

## 📌 Essential Information

### Contract Details
- **Contract Name:** `PrivateGradeSystem`
- **Solidity Version:** 0.8.24
- **Network:** Sepolia Testnet
- **Chain ID:** 11155111

### After Deployment
```
Contract Address: [PASTE YOUR ADDRESS HERE]
Etherscan: https://sepolia.etherscan.io/address/[YOUR_ADDRESS]
Owner Address: [YOUR WALLET ADDRESS]
```

---

## ⚡ Quick Commands

### Development
```bash
npm run dev              # Start dev server (Mock FHE)
```

### Production (Real FHE)
```bash
npm run build           # Build with real FHE
npm run preview         # Preview production
```

### Utilities
```bash
npm install             # Install dependencies
npm run lint           # Check code quality
```

---

## 🔗 Important Links

### Tools
- **Remix IDE:** https://remix.ethereum.org/
- **MetaMask:** https://metamask.io/
- **Sepolia Faucet:** https://sepoliafaucet.com/
- **Sepolia Explorer:** https://sepolia.etherscan.io/

### Documentation
- **Zama Docs:** https://docs.zama.ai/fhevm
- **FHE SDK:** https://github.com/zama-ai/fhevm-relayer-sdk
- **Solidity Docs:** https://docs.soliditylang.org/

---

## 📁 Project Structure

```
cipher-grade-vault/
├── src/
│   ├── components/      # UI components
│   ├── pages/          # Main pages
│   ├── hooks/          # React hooks
│   ├── utils/          # Utilities
│   │   ├── fhe.ts      # Real FHE SDK
│   │   └── fhe.mock.ts # Mock FHE
│   └── config/         # Configuration
├── contract/
│   └── cipher.sol      # Smart contract
└── .env               # Environment vars
```

---

## 🔑 Key Files

| File | Purpose |
|------|---------|
| `contract/cipher.sol` | FHE smart contract |
| `src/utils/fhe.ts` | Real FHE SDK |
| `src/hooks/useContract.ts` | Contract interactions |
| `.env` | Contract address config |
| `DEPLOY_NOW.md` | Deployment guide |

---

## 🎯 Common Tasks

### Configure Contract Address
```bash
# Create .env file
cp .env.example .env

# Edit .env
VITE_CONTRACT_ADDRESS=0xYourAddress
```

### Switch to Real FHE
```typescript
// src/hooks/useContract.ts line 11
import { encryptUint32, getFHEInstance } from '@/utils/fhe';
```

### Build for Production
```bash
npm run build
npm run preview
```

---

## 👥 User Roles

### Owner
- Authorize teachers
- Deauthorize teachers
- View contract info

### Teacher
- Submit encrypted grades
- Update grades
- View authorization status

### Student
- View encrypted grade
- Decrypt own grade
- Grant access to others

---

## 🔐 FHE Operations

### Encryption (Teacher)
```typescript
const { handle, inputProof } = await encryptUint32(
  grade,           // e.g., 85
  contractAddress,
  teacherAddress
);
```

### Decryption (Student)
```typescript
const fhe = await getFHEInstance();
const grade = await fhe.decrypt(
  contractAddress,
  studentAddress
);
```

---

## 📊 Gas Estimates

| Operation | Gas Cost (approx) | Sepolia ETH |
|-----------|------------------|-------------|
| Deploy Contract | ~3,000,000 | ~0.01 ETH |
| Authorize Teacher | ~50,000 | ~0.0002 ETH |
| Submit Grade | ~200,000 | ~0.0007 ETH |
| Decrypt Grade | Free (off-chain) | 0 ETH |

---

## 🐛 Quick Fixes

### "Contract address not configured"
```bash
# Create .env with contract address
echo "VITE_CONTRACT_ADDRESS=0xYourAddress" > .env
npm run build
```

### "FHE SDK not working"
```bash
# Use production build
npm run build
npm run preview
```

### "Wallet not connecting"
```bash
# Install MetaMask
# Switch to Sepolia network
# Refresh page
```

### "No Sepolia ETH"
```bash
# Visit faucet
https://sepoliafaucet.com/
# Request ETH
# Wait 1-2 minutes
```

---

## 📞 Troubleshooting Checklist

- [ ] MetaMask installed and unlocked
- [ ] Connected to Sepolia network
- [ ] Have Sepolia ETH (check balance)
- [ ] Contract address in .env file
- [ ] Built production version (npm run build)
- [ ] Browser cache cleared
- [ ] Using latest Chrome/Firefox/Edge

---

## 🎓 Testing Workflow

### 1. Deploy Contract
Use Remix IDE + Zama plugin → Get contract address

### 2. Configure Frontend
```bash
echo "VITE_CONTRACT_ADDRESS=0xYourAddress" > .env
npm run build
npm run preview
```

### 3. Test as Owner
- Connect wallet
- Go to Owner page
- Authorize teacher

### 4. Test as Teacher
- Go to Teacher page
- Submit encrypted grade
- Wait for transaction

### 5. Test as Student
- Go to Student page
- Decrypt grade
- Verify result

### 6. Verify on Etherscan
- View contract
- Check events
- Confirm transactions

---

## 📈 Performance Tips

- **Cache FHE instance** (already implemented)
- **Show loading states** (already implemented)
- **Batch operations** when possible
- **Monitor gas prices** before transactions

---

## 🔒 Security Reminders

- ✅ Never commit `.env` files
- ✅ Never share private keys
- ✅ Test on testnet first
- ✅ Audit before mainnet
- ✅ Monitor all transactions

---

## 📚 Documentation Index

| Document | When to Use |
|----------|-------------|
| [DEPLOY_NOW.md](DEPLOY_NOW.md) | **Deploy contract now** |
| [HOW_TO_USE.md](HOW_TO_USE.md) | Get started using app |
| [QUICKSTART.md](QUICKSTART.md) | 5-minute quick start |
| [README.md](README.md) | Project overview |
| [FHE_DEPLOYMENT_GUIDE.md](FHE_DEPLOYMENT_GUIDE.md) | Detailed deployment |
| [FHE_SDK_ISSUE.md](FHE_SDK_ISSUE.md) | Fix SDK issues |
| [FINAL_STATUS.md](FINAL_STATUS.md) | Current status |
| [QUICK_REFERENCE.md](QUICK_REFERENCE.md) | This file |

---

## 💡 Pro Tips

1. **Always test on Sepolia** before mainnet
2. **Keep track of contract address** - save it multiple places
3. **Monitor Etherscan** - watch all transactions
4. **Use production build** for real FHE testing
5. **Read error messages** - they usually point to solution
6. **Check gas prices** - avoid high congestion times
7. **Backup .env file** - but never commit it
8. **Document everything** - record all addresses and transactions

---

## 🎯 Success Metrics

Your deployment is successful when:

- ✅ Contract deployed and verified on Etherscan
- ✅ Frontend connects to contract
- ✅ Owner can authorize teachers
- ✅ Teachers can submit encrypted grades
- ✅ Students can decrypt their grades
- ✅ All events showing on Etherscan
- ✅ No console errors
- ✅ Privacy fully working

---

## 🆘 Emergency Contacts

### If Something Goes Wrong

1. **Check Etherscan** - Is transaction confirmed?
2. **Check MetaMask** - Correct network? Enough gas?
3. **Check Console** - Any error messages?
4. **Check .env** - Contract address correct?
5. **Rebuild** - `npm run build && npm run preview`

### Common Error Messages

| Error | Solution |
|-------|----------|
| "Insufficient funds" | Get more Sepolia ETH |
| "Wrong network" | Switch to Sepolia in MetaMask |
| "Contract not found" | Check contract address in .env |
| "Not authorized" | Check you're authorized teacher |
| "Already deployed" | Use existing contract or deploy new |

---

## 🎉 Final Checklist

Before going live:

- [ ] Contract deployed successfully
- [ ] Contract address saved in .env
- [ ] Tested as Owner
- [ ] Tested as Teacher
- [ ] Tested as Student
- [ ] All transactions verified on Etherscan
- [ ] No errors in console
- [ ] Ready to show stakeholders!

---

## 📞 Quick Help

**Stuck?** Check these in order:

1. Browser console (F12)
2. MetaMask network/balance
3. Etherscan transaction status
4. `.env` file contents
5. Documentation above

**Still stuck?** Read [DEPLOY_NOW.md](DEPLOY_NOW.md) step by step.

---

**🚀 You're ready to deploy!**

Follow [DEPLOY_NOW.md](DEPLOY_NOW.md) for complete deployment instructions.
