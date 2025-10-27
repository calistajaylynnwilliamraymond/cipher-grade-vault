# 快速启动指南

## 前提条件

1. 已安装 Node.js (v18+)
2. 已安装 MetaMask 钱包
3. 钱包中有 Sepolia 测试币

## 5分钟启动

### 1. 安装依赖

```bash
npm install
```

### 2. 配置环境变量

```bash
# 复制环境变量模板
cp .env.example .env

# 编辑 .env 文件，填入合约地址
# VITE_CONTRACT_ADDRESS=0x你的合约地址
```

### 3. 启动开发服务器

```bash
npm run dev
```

### 4. 打开浏览器

访问 `http://localhost:5173`

### 5. 连接钱包

点击页面上的"连接钱包"按钮，连接 MetaMask

### 6. 测试功能

#### 作为教师：
1. 进入"教师工作台"页面
2. 点击"授权自己为教师"（测试模式）
3. 输入学生地址和成绩
4. 点击"提交加密成绩"

#### 作为学生：
1. 进入"学生中心"页面
2. 点击"解密查看成绩"
3. 查看解密后的成绩

## 注意事项

1. **网络**: 确保钱包已切换到 Sepolia 测试网
2. **Gas费**: 每次交易需要少量 Sepolia ETH
3. **授权**: 教师需要先获得授权才能提交成绩
4. **解密**: 只有学生本人可以解密自己的成绩

## 获取测试币

Sepolia 测试币水龙头：
- https://sepoliafaucet.com/
- https://www.alchemy.com/faucets/ethereum-sepolia

## 故障排除

### 问题1: 无法连接钱包

**解决**: 
- 检查是否安装 MetaMask
- 刷新页面重试

### 问题2: 交易失败

**解决**:
- 检查是否在 Sepolia 网络
- 检查是否有足够的测试币
- 查看浏览器控制台错误信息

### 问题3: FHE SDK 初始化失败

**解决**:
- 检查网络连接
- 清除浏览器缓存
- 刷新页面重试

## 项目结构速览

```
src/
├── pages/
│   ├── Teacher.tsx   # 教师提交成绩
│   ├── Student.tsx   # 学生查看成绩
│   └── Owner.tsx     # 管理员页面
├── hooks/
│   ├── useWallet.ts  # 钱包连接
│   └── useContract.ts # 合约交互
├── utils/
│   └── fhe.ts        # FHE 加密/解密
└── config/
    └── contract.ts   # 合约配置
```

## 下一步

- 阅读 [README.md](README.md) 了解项目详情
- 阅读 [DEVELOPMENT_GUIDE.md](DEVELOPMENT_GUIDE.md) 了解技术细节
- 查看 [FHE_COMPLETE_GUIDE_FULL_CN.md](FHE_COMPLETE_GUIDE_FULL_CN.md) 学习 FHE 技术

---

开始使用 CipherGrade Vault 吧！🚀
