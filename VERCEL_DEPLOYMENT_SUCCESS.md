# 🎉 Vercel 部署成功！

## 部署信息

### 生产环境 URL
**主 URL:** https://cipher-grade-vault-izqar5ssy-zees-projects-9fb46ed0.vercel.app

### 部署状态
✅ **状态:** Ready
✅ **环境:** Production
✅ **构建时间:** ~17s

## 环境变量配置

已配置以下环境变量：

```bash
VITE_CONTRACT_ADDRESS=0xc4C3cAb5ba43D9451EF57f94b603399c08614eC1
VITE_SEPOLIA_CHAIN_ID=11155111
VITE_SEPOLIA_RPC_URL=https://ethereum-sepolia-rpc.publicnode.com
```

## 部署详情

### 项目配置
- **框架:** Vite + React + TypeScript
- **构建命令:** `npm run build`
- **输出目录:** `dist`
- **包大小:** ~280 KB (gzipped)

### 包含的 FHE 组件
- ✅ Zama FHE SDK (`@zama-fhe/relayer-sdk`)
- ✅ WASM 模块
  - `kms_lib_bg.wasm` (652.86 KB)
  - `tfhe_bg.wasm` (4,613.17 KB)

### 智能合约
- **合约地址:** `0xc4C3cAb5ba43D9451EF57f94b603399c08614eC1`
- **网络:** Sepolia Testnet
- **FHE 支持:** ✅ 通过 SepoliaConfig

## 如何使用

### 1. 访问应用
打开浏览器访问：
```
https://cipher-grade-vault-izqar5ssy-zees-projects-9fb46ed0.vercel.app
```

### 2. 连接 MetaMask
- 确保 MetaMask 已安装
- 切换到 Sepolia 测试网络
- 点击应用中的"Connect Wallet"按钮

### 3. 获取测试 ETH
如果你的钱包没有 Sepolia ETH，可以从以下水龙头获取：
- https://sepoliafaucet.com/
- https://www.infura.io/faucet/sepolia

### 4. 使用应用

#### Owner 页面
1. 访问 `/owner` 路径
2. 点击"Self-Authorize as Teacher (Test)"授权自己为教师
3. 或使用"Authorize Teacher"授权其他地址

#### Teacher 页面
1. 访问 `/teacher` 路径
2. 确保已被授权为教师
3. 输入学生地址和成绩 (0-100)
4. 点击"Submit Encrypted Grade"提交加密成绩

#### Student 页面
1. 访问 `/student` 路径
2. 点击"View My Grade"查看自己的加密成绩
3. 点击"Decrypt My Grade"解密成绩

## 技术栈

### 前端
- **框架:** React 18
- **构建工具:** Vite 5
- **语言:** TypeScript
- **UI 库:** Shadcn UI + Radix UI
- **样式:** Tailwind CSS
- **路由:** React Router v6

### Web3
- **库:** ethers.js v6
- **FHE:** @zama-fhe/relayer-sdk v0.2.0
- **网络:** Ethereum Sepolia

### 部署
- **平台:** Vercel
- **CI/CD:** 自动构建和部署
- **环境:** Production

## 后续步骤

### 1. 配置自定义域名（可选）
```bash
vercel --token=YOUR_TOKEN domains add your-domain.com
```

### 2. 监控部署
```bash
# 查看部署日志
vercel --token=YOUR_TOKEN logs

# 查看项目信息
vercel --token=YOUR_TOKEN inspect
```

### 3. 更新部署
当你修改代码后，重新部署：
```bash
vercel --token=YOUR_TOKEN --prod
```

或者推送到 GitHub（如果配置了自动部署）：
```bash
git add .
git commit -m "Update features"
git push origin main
```

## 重要提示

⚠️ **安全提醒：**
- 不要在公开仓库中提交 `.env` 文件
- 不要分享你的 Vercel token
- 生产环境建议使用自己的 RPC endpoint

⚠️ **网络提醒：**
- 当前部署使用 Sepolia 测试网
- 不要在测试网上使用真实资金
- 生产环境需要迁移到主网或 Zama 专用网络

## Vercel 项目链接

访问 Vercel 仪表板管理部署：
```
https://vercel.com/zees-projects-9fb46ed0/cipher-grade-vault
```

## 故障排查

### 应用无法加载
- 检查浏览器控制台错误
- 确认环境变量已正确配置
- 查看 Vercel 部署日志

### 无法连接钱包
- 确认 MetaMask 已安装
- 检查网络是否为 Sepolia
- 刷新页面重试

### 交易失败
- 确认钱包有足够的 Sepolia ETH
- 检查是否已授权为教师（Teacher 页面）
- 查看 MetaMask 错误信息

## 支持

如有问题，请查看：
- 项目 README.md
- Vercel 部署日志
- 浏览器控制台

---

**部署时间:** 2025-10-26
**部署者:** zee820232-8431
**状态:** ✅ 成功
