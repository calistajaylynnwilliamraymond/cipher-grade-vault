# 🚀 合约部署指南

## 准备工作

### 1. 获取 Sepolia 测试币

你需要一些 Sepolia ETH 来支付 gas 费用。

**水龙头地址**:
- https://sepoliafaucet.com/
- https://www.alchemy.com/faucets/ethereum-sepolia
- https://sepolia-faucet.pk910.de/

**所需金额**: 约 0.01 - 0.02 ETH（部署成本）

### 2. 准备私钥

从 MetaMask 导出私钥：
1. 打开 MetaMask
2. 点击账户 > 账户详情
3. 点击"导出私钥"
4. 输入密码
5. 复制私钥（不包含 0x 前缀）

⚠️ **重要**: 永远不要分享或提交私钥到 git！

### 3. 配置环境变量

```bash
# 复制环境变量模板
cp .env.example .env

# 编辑 .env 文件
nano .env
```

填入以下信息：
```env
SEPOLIA_RPC_URL=https://ethereum-sepolia-rpc.publicnode.com
PRIVATE_KEY=你的私钥（不带0x前缀）
ETHERSCAN_API_KEY=你的Etherscan_API密钥（可选）
```

## 部署步骤

### 步骤 1: 安装依赖

```bash
npm install
```

### 步骤 2: 编译合约

```bash
npm run compile
```

你应该看到：
```
Compiled 1 Solidity file successfully
```

### 步骤 3: 部署到 Sepolia

```bash
npm run deploy
```

**预期输出**:
```
🚀 Starting deployment...

📝 Deploying contracts with account: 0x...
💰 Account balance: 0.05 ETH

📦 Deploying PrivateGradeSystem contract...

✅ PrivateGradeSystem deployed to: 0xABCD1234...
🔗 Transaction hash: 0x789...
👤 Contract owner: 0x...

============================================================
📋 DEPLOYMENT SUMMARY
============================================================
Contract Address: 0xABCD1234...
Owner Address:    0x...
Network:          sepolia
Chain ID:         11155111
============================================================

📝 Next steps:
1. Update .env file:
   VITE_CONTRACT_ADDRESS=0xABCD1234...

2. Verify contract on Etherscan:
   npx hardhat verify --network sepolia 0xABCD1234...

3. Update frontend config:
   Update CONTRACT_ADDRESS in src/config/contract.ts

💾 Deployment info saved to deployment-info.json
```

### 步骤 4: 验证合约（可选但推荐）

```bash
npx hardhat verify --network sepolia <合约地址>
```

例如：
```bash
npx hardhat verify --network sepolia 0xABCD1234...
```

成功后，你可以在 Etherscan 上看到验证的源码。

## 更新前端配置

### 1. 更新根目录 .env

```bash
cd ..
nano .env
```

添加或更新：
```env
VITE_CONTRACT_ADDRESS=0x你的合约地址
```

### 2. 更新前端配置文件

编辑 `src/config/contract.ts`:

```typescript
export const CONTRACT_ADDRESS = import.meta.env.VITE_CONTRACT_ADDRESS || '0x你的合约地址';
```

### 3. 重启前端

```bash
npm run dev
```

## 验证部署

### 1. 在 Etherscan 查看

访问：`https://sepolia.etherscan.io/address/你的合约地址`

你应该能看到：
- ✅ 合约代码（如果已验证）
- ✅ 交易记录
- ✅ 事件日志

### 2. 测试合约功能

1. 连接钱包到前端
2. 进入"教师工作台"
3. 点击"授权自己为教师"
4. 提交测试成绩

## 常见问题

### Q: 部署失败：insufficient funds

**A**: 账户 ETH 不足，需要从水龙头获取更多 Sepolia ETH。

### Q: 部署失败：nonce too low

**A**: Nonce 冲突，等待几秒后重试，或者：
```bash
# 清除缓存
rm -rf cache artifacts
npm run compile
npm run deploy
```

### Q: 验证失败：already verified

**A**: 合约已经验证过了，无需重复验证。

### Q: 如何重新部署？

**A**: 直接运行 `npm run deploy`，会部署一个新的合约实例。

⚠️ 注意：每次部署都会创建新的合约地址，需要更新前端配置。

### Q: 如何查看部署信息？

**A**: 查看 `deployment-info.json` 文件：
```bash
cat deployment-info.json
```

## 部署检查清单

部署前：
- [ ] 已获取 Sepolia 测试币（≥0.02 ETH）
- [ ] 已配置 `.env` 文件
- [ ] 已安装所有依赖
- [ ] 已成功编译合约

部署后：
- [ ] 记录合约地址
- [ ] 验证合约（推荐）
- [ ] 更新前端配置
- [ ] 测试基本功能
- [ ] 备份部署信息

## Gas 费用估算

| 操作 | Gas 费用 | ETH (约) |
|------|---------|----------|
| 部署合约 | ~2,500,000 | ~0.005 ETH |
| 授权教师 | ~50,000 | ~0.0001 ETH |
| 提交成绩 | ~150,000 | ~0.0003 ETH |
| 解密成绩 | ~100,000 | ~0.0002 ETH |

*注：实际费用取决于当时的 gas price*

## 支持

如遇到问题：
1. 查看 Hardhat 错误信息
2. 检查 Etherscan 交易状态
3. 查看浏览器控制台日志

## 备份

**重要文件**（请备份）:
- `deployment-info.json` - 部署信息
- `.env` - 环境变量（含私钥）
- 合约地址记录

---

**准备好了吗？开始部署吧！** 🚀

```bash
npm run deploy
```
