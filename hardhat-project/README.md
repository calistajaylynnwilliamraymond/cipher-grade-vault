# CipherGrade Vault - Hardhat 部署项目

智能合约部署工具包，用于将 PrivateGradeSystem 合约部署到 Sepolia 测试网。

## 快速开始

```bash
# 1. 安装依赖
npm install

# 2. 配置环境变量
cp .env.example .env
# 编辑 .env，填入你的私钥

# 3. 编译合约
npm run compile

# 4. 部署到 Sepolia
npm run deploy
```

## 项目结构

```
hardhat-project/
├── contracts/
│   └── PrivateGradeSystem.sol    # 智能合约
├── scripts/
│   └── deploy.ts                 # 部署脚本
├── test/                         # 测试文件
├── hardhat.config.ts             # Hardhat 配置
├── .env.example                  # 环境变量模板
├── DEPLOYMENT_GUIDE.md           # 详细部署指南
└── README.md                     # 本文件
```

## 可用命令

```bash
npm run compile      # 编译合约
npm run test         # 运行测试
npm run deploy       # 部署到 Sepolia
npm run deploy:local # 部署到本地网络
npm run node         # 启动本地节点
```

## 环境变量

创建 `.env` 文件并配置以下变量：

```env
SEPOLIA_RPC_URL=https://ethereum-sepolia-rpc.publicnode.com
PRIVATE_KEY=你的私钥
ETHERSCAN_API_KEY=你的Etherscan_API密钥（可选）
```

## 部署

### 部署到 Sepolia 测试网

1. 确保有足够的 Sepolia ETH（约 0.02 ETH）
2. 配置 `.env` 文件
3. 运行部署命令：

```bash
npm run deploy
```

4. 记录输出的合约地址
5. 更新前端配置

### 验证合约

```bash
npx hardhat verify --network sepolia <合约地址>
```

## 详细指南

查看 [DEPLOYMENT_GUIDE.md](DEPLOYMENT_GUIDE.md) 获取完整的部署指南。

## 合约功能

**PrivateGradeSystem** 合约提供：
- ✅ 基于 FHE 的加密成绩存储
- ✅ 教师授权管理
- ✅ 学生成绩解密
- ✅ 细粒度权限控制

## 技术栈

- **Hardhat** - 开发框架
- **ethers.js v6** - 以太坊库
- **TypeScript** - 类型安全
- **Solidity 0.8.24** - 智能合约语言

## 网络配置

### Sepolia 测试网
- Chain ID: 11155111
- RPC: https://ethereum-sepolia-rpc.publicnode.com
- Explorer: https://sepolia.etherscan.io

## 获取测试币

- https://sepoliafaucet.com/
- https://www.alchemy.com/faucets/ethereum-sepolia
- https://sepolia-faucet.pk910.de/

## 故障排除

### 编译错误

```bash
# 清除缓存
rm -rf cache artifacts
npm run compile
```

### 部署失败

1. 检查账户余额
2. 检查网络连接
3. 查看错误信息

### Nonce 错误

```bash
# 等待几秒后重试
npm run deploy
```

## 安全提示

⚠️ **重要**:
- 永远不要提交 `.env` 文件到 git
- 不要分享私钥
- 只在测试网使用测试私钥
- 生产环境使用硬件钱包

## License

MIT

---

**需要帮助?** 查看 [DEPLOYMENT_GUIDE.md](DEPLOYMENT_GUIDE.md)
