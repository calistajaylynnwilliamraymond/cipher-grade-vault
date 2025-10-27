# CipherGrade Vault - 开发指南

本文档基于 **Zama FHE 完整开发指南** 实现，包含完整的前端-合约交互流程。

## 一、项目架构

### 1.1 技术选型

根据 Zama FHE 完整开发指南的强制版本要求：

**前端依赖**:
```json
{
  "@zama-fhe/relayer-sdk": "0.2.0",  // 必须使用 /bundle 路径导入
  "ethers": "^6.13.0",               // v6 系列
  "react": "^18.3.1"
}
```

**合约依赖**:
```solidity
pragma solidity ^0.8.24;  // 强制 0.8.24

import { FHE, euint32, externalEuint32 } from "@fhevm/solidity/lib/FHE.sol";
import { SepoliaConfig } from "@fhevm/solidity/config/ZamaConfig.sol";
```

### 1.2 核心模块

```
src/
├── utils/fhe.ts          # FHE SDK 初始化和加密/解密工具
├── hooks/
│   ├── useWallet.ts      # 钱包连接和管理
│   └── useContract.ts    # 智能合约交互
├── config/contract.ts    # 合约 ABI 和配置
└── pages/
    ├── Teacher.tsx       # 教师提交加密成绩
    ├── Student.tsx       # 学生解密查看成绩
    └── Owner.tsx         # Owner 管理教师权限
```

## 二、FHE SDK 使用指南

### 2.1 SDK 初始化

**关键点**:
1. 必须使用 `/bundle` 路径导入
2. 必须先调用 `initSDK()`
3. 然后使用 `SepoliaConfig` 创建实例

```typescript
// src/utils/fhe.ts
import {
  createInstance,
  initSDK,
  SepoliaConfig
} from '@zama-fhe/relayer-sdk/bundle';  // ✅ 必须使用 /bundle

let fheInstance: any = null;
let isSDKInitialized = false;

export async function initializeFHE() {
  // 1. 初始化 WASM（只需一次）
  if (!isSDKInitialized) {
    await initSDK();
    isSDKInitialized = true;
  }

  // 2. 创建实例
  fheInstance = await createInstance(SepoliaConfig);
  return fheInstance;
}
```

### 2.2 加密流程（教师提交成绩）

```typescript
// 完整的加密参数流程
export async function encryptUint32(
  value: number,
  contractAddress: string,
  userAddress: string
) {
  const fhe = await getFHEInstance();

  // 1. 创建加密输入
  const input = fhe.createEncryptedInput(contractAddress, userAddress);

  // 2. 添加 uint32 值（成绩）
  input.add32(value);

  // 3. 加密生成 handle 和 proof
  const { handles, inputProof } = await input.encrypt();

  return {
    handle: handles[0],      // externalEuint32
    inputProof: inputProof   // bytes
  };
}
```

**调用合约**:
```typescript
const { handle, inputProof } = await encryptUint32(score, contractAddress, userAddress);
await contract.submitScore(studentAddress, handle, inputProof);
```

### 2.3 合约端处理

```solidity
function submitScore(
    address student,
    externalEuint32 encryptedScore,  // 前端传来的 handle
    bytes calldata inputProof        // 前端传来的 proof
) external onlyAuthorizedTeacher {
    // 1. 导入加密数据
    euint32 score = FHE.fromExternal(encryptedScore, inputProof);

    // 2. 存储
    studentScores[student] = score;

    // 3. 授权访问
    FHE.allowThis(score);           // 合约自己可以访问
    FHE.allow(score, student);      // 学生可以访问
}
```

### 2.4 解密流程（学生查看成绩）

```typescript
// 1. 获取加密成绩
const encryptedScore = await contract.getStudentScore(studentAddress);

// 2. 解密
const fhe = await getFHEInstance();
const decrypted = await fhe.decrypt(contractAddress, userAddress);
```

## 三、前端-合约完整交互流程

### 3.1 教师提交成绩

```typescript
// src/hooks/useContract.ts
const submitScore = async (studentAddress: string, score: number) => {
  // 1. 加密分数
  const { handle, inputProof } = await encryptUint32(
    score,
    CONTRACT_ADDRESS,
    userAddress  // 教师地址
  );

  // 2. 调用合约
  const contract = new Contract(CONTRACT_ADDRESS, ABI, signer);
  const tx = await contract.submitScore(studentAddress, handle, inputProof);

  // 3. 等待确认
  await tx.wait();
};
```

### 3.2 学生解密成绩

```typescript
const decryptScore = async () => {
  // 1. 获取加密数据
  const encryptedScore = await contract.getStudentScore(userAddress);

  // 2. 解密
  const fhe = await getFHEInstance();
  const decrypted = await fhe.decrypt(CONTRACT_ADDRESS, userAddress);

  return decrypted;
};
```

### 3.3 授权第三方访问

```typescript
const grantAccess = async (grantToAddress: string) => {
  // 调用合约授权
  const tx = await contract.grantAccess(grantToAddress);
  await tx.wait();
};
```

**合约实现**:
```solidity
function grantAccess(address user) external {
    FHE.allow(studentScores[msg.sender], user);
}
```

## 四、常见错误及解决方案

### 4.1 SDK 初始化错误

**错误**: `Error: WASM not initialized`

**原因**: 忘记调用 `initSDK()` 或导入路径错误

**解决**:
```typescript
// ✅ 正确
import { initSDK } from '@zama-fhe/relayer-sdk/bundle';
await initSDK();

// ❌ 错误
import { initSDK } from '@zama-fhe/relayer-sdk';
```

### 4.2 参数类型不匹配

**错误**: `Error: invalid argument type`

**原因**: 前端传递的参数类型与合约不匹配

**解决**: 确保参数顺序和类型正确
```typescript
// ✅ 正确的参数顺序
await contract.submitScore(
  studentAddress,   // address
  handles[0],       // externalEuint32 (bytes32)
  inputProof        // bytes
);
```

### 4.3 权限错误

**错误**: `Error: Only authorized teachers can submit scores`

**原因**: 未授权为教师

**解决**: 先调用授权函数
```typescript
await contract.authorizeYouAsTeacher();
// 或者 Owner 授权
await contract.authorizeTeacher(teacherAddress);
```

### 4.4 网络错误

**错误**: `Error: unsupported network`

**原因**: 钱包未切换到 Sepolia

**解决**:
```typescript
await window.ethereum.request({
  method: 'wallet_switchEthereumChain',
  params: [{ chainId: '0xaa36a7' }]  // Sepolia chainId
});
```

## 五、最佳实践

### 5.1 FHE SDK 单例模式

```typescript
// ✅ 推荐：全局单例
let fheInstance: any = null;

export async function getFHEInstance() {
  if (!fheInstance) {
    await initSDK();
    fheInstance = await createInstance(SepoliaConfig);
  }
  return fheInstance;
}

// ❌ 不推荐：每次创建新实例
export async function getFHEInstance() {
  await initSDK();
  return await createInstance(SepoliaConfig);
}
```

### 5.2 错误处理

```typescript
try {
  await submitScore(studentAddress, score);
} catch (error: any) {
  if (error.code === 4001) {
    // 用户拒绝交易
    toast({ title: "交易已取消" });
  } else if (error.message.includes('Only authorized')) {
    // 权限错误
    toast({ title: "请先获取教师授权", variant: "destructive" });
  } else {
    // 其他错误
    toast({ title: "提交失败", description: error.message });
  }
}
```

### 5.3 加载状态管理

```typescript
const [isLoading, setIsLoading] = useState(false);

const submitScore = async (studentAddress: string, score: number) => {
  setIsLoading(true);
  try {
    // 执行操作
  } finally {
    setIsLoading(false);
  }
};
```

### 5.4 权限检查

```typescript
// 在提交前检查权限
useEffect(() => {
  const checkAuth = async () => {
    if (address) {
      const authorized = await contract.authorizedTeachers(address);
      setIsAuthorized(authorized);
    }
  };
  checkAuth();
}, [address]);
```

## 六、部署流程

### 6.1 合约部署

1. 确保有 Sepolia 测试币
2. 配置 `.env`
3. 部署合约（如使用 Hardhat）
4. 记录合约地址

### 6.2 前端配置

```env
VITE_CONTRACT_ADDRESS=0x你的合约地址
VITE_SEPOLIA_CHAIN_ID=11155111
VITE_SEPOLIA_RPC_URL=https://ethereum-sepolia-rpc.publicnode.com
```

### 6.3 测试流程

1. Owner 授权教师
2. 教师提交加密成绩
3. 学生解密查看成绩
4. 学生授权第三方
5. 第三方查看成绩

## 七、参考资料

- [Zama FHE 完整开发指南](FHE_COMPLETE_GUIDE_FULL_CN.md)
- [Zama 官方文档](https://docs.zama.ai/)
- [fhEVM Solidity](https://github.com/zama-ai/fhevm)
- [Relayer SDK](https://www.npmjs.com/package/@zama-fhe/relayer-sdk)

## 八、下一步

- [ ] 添加事件监听
- [ ] 实现批量提交
- [ ] 添加成绩历史记录
- [ ] 优化 UI/UX
- [ ] 添加单元测试

---

**重要提示**: 本项目严格遵循 Zama FHE 完整开发指南的最佳实践和版本要求。
