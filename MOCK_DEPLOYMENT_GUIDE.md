# Mock Contract Deployment Guide

## 问题说明

当前部署在 Sepolia 的合约 (`PrivateGradeSystem.sol`) 使用了真实的 FHE 预编译函数，但 Sepolia 是标准的以太坊测试网，**不支持 FHE 预编译**。

### 错误原因

```solidity
// PrivateGradeSystem.sol:81
euint32 score = FHE.fromExternal(encryptedScore, inputProof);  // ❌ Sepolia 不支持
```

当合约在 Sepolia 执行 `FHE.fromExternal()` 时会 revert，因为：
- FHE 预编译只存在于 Zama devnet 或配置了 FHEVM 的本地 Hardhat 网络
- Sepolia 是标准 EVM 网络，没有这些预编译

## 解决方案

创建并部署 `MockPrivateGradeSystem.sol` - 一个不使用 FHE 预编译的版本，可以在 Sepolia 上运行。

### Mock 合约特点

1. **使用 `uint32` 代替 `euint32`** - 不需要 FHE 预编译
2. **保持相同的接口** - 前端代码无需大改
3. **适合演示和测试** - 可以在任何 EVM 网络上运行

## 部署步骤

### 1. 编译 Mock 合约

```bash
cd hardhat-project
npx hardhat compile
```

### 2. 部署到 Sepolia

```bash
npx hardhat run scripts/deploy-mock.ts --network sepolia
```

部署完成后，你会看到新的合约地址，例如：
```
✅ MockPrivateGradeSystem deployed to: 0x...新地址...
```

### 3. 更新前端配置

编辑 `src/config/contract.ts`，更新合约地址：

```typescript
export const CONTRACT_ADDRESS = '0x...新的Mock合约地址...';
```

### 4. 重新生成 ABI（如果需要）

如果你修改了合约接口，需要更新 ABI：

```bash
# 从编译产物复制 ABI
cp hardhat-project/artifacts/contracts/MockPrivateGradeSystem.sol/MockPrivateGradeSystem.json src/config/
```

然后更新 `src/config/contract.ts` 中的 ABI。

## Mock 合约与真实 FHE 合约的区别

| 特性 | Mock 合约 | 真实 FHE 合约 |
|------|----------|-------------|
| 数据类型 | `uint32` | `euint32` |
| 加密 | 前端模拟 | 真实 FHE |
| 网络支持 | 任何 EVM 网络 | 仅 FHE 网络 |
| 隐私保护 | ❌ 无（演示用） | ✅ 完全加密 |
| Gas 消耗 | 低 | 高 |

## 测试流程

部署 Mock 合约后：

1. **授权教师**
   - 进入 Owner 页面
   - 点击"Self-Authorize as Teacher (Test)"按钮
   - 等待交易确认

2. **提交成绩**
   - 进入 Teacher 页面
   - 输入学生地址和成绩 (0-100)
   - 点击"Submit Encrypted Grade"
   - ✅ 应该成功提交（不再报 FHE 错误）

3. **查看成绩**
   - 切换到学生钱包地址
   - 进入 Student 页面
   - 点击"View My Grade"

## 注意事项

⚠️ **重要提示：**
- Mock 合约仅用于演示和 UI 测试
- 不提供真实的隐私保护
- 生产环境应使用真实 FHE 合约并部署到 Zama devnet

## 迁移到真实 FHE

当你准备好使用真实 FHE 时：

1. 部署 `PrivateGradeSystem.sol` 到 Zama devnet
2. 更新前端使用真实 FHE SDK（`@/utils/fhe` 而不是 `@/utils/fhe.mock`）
3. 配置 MetaMask 连接到 Zama devnet
4. 更新合约地址配置

## 网络配置

### Sepolia (当前 - 用于 Mock)
- Chain ID: 11155111
- RPC: https://sepolia.infura.io/v3/YOUR_KEY
- 用途: Mock 合约演示

### Zama Devnet (未来 - 用于真实 FHE)
- 参考 Zama 官方文档获取网络配置
- 用途: 生产级 FHE 应用
