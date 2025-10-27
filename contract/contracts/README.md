# CipherGrade Vault - 基于 FHE 的私密成绩系统

一个使用 Zama FHE (全同态加密) 技术构建的去中心化成绩管理系统，实现了成绩数据的端到端加密存储和计算。

## 项目特性

- ✅ **完全加密**: 成绩在链上完全加密存储，链上无法看到明文
- ✅ **隐私保护**: 只有学生可以解密自己的成绩
- ✅ **权限控制**: 学生可以授权第三方（如雇主）访问成绩
- ✅ **教师授权**: Owner 可以管理授权教师列表
- ✅ **FHE 技术**: 基于 Zama fhEVM 和 FHE SDK 实现

## 技术栈

### 前端
- **React 18** + **TypeScript**
- **Vite** - 构建工具
- **Shadcn/ui** - UI 组件库
- **ethers.js v6** - Web3 交互
- **@zama-fhe/relayer-sdk@0.2.0** - FHE 加密/解密

### 智能合约
- **Solidity 0.8.24**
- **@fhevm/solidity** - FHE Solidity 库

## 快速开始

### 1. 安装依赖

```bash
npm install
```

### 2. 配置环境变量

创建 `.env` 文件：

```bash
cp .env.example .env
```

编辑填入合约地址：

```env
VITE_CONTRACT_ADDRESS=0x...
```

### 3. 启动前端

```bash
npm run dev
```

访问 `http://localhost:5173`

## 使用指南

### 教师角色
1. 连接钱包
2. 获取授权（测试模式可自授权）
3. 提交加密成绩

### 学生角色
1. 连接钱包
2. 解密查看成绩
3. 授权第三方访问

### Owner 角色
1. 授权/撤销教师权限

## License

MIT
