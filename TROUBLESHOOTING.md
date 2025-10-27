# 故障排除指南

## FHE SDK 初始化错误

### 错误：`Cannot read properties of undefined (reading 'initSDK')`

这是 `@zama-fhe/relayer-sdk` 在 Vite 环境中的常见问题。

### 解决方案

#### 方案 1: 使用 `/web` 导入（推荐）

已经在代码中更新：

```typescript
// src/utils/fhe.ts
import {
  createInstance,
  initSDK,
  SepoliaConfig,
} from '@zama-fhe/relayer-sdk/web';  // ✅ 使用 /web 而不是 /bundle
```

#### 方案 2: 更新 Vite 配置

已添加必要的 Vite 配置来处理 WASM：

```typescript
// vite.config.ts
export default defineConfig({
  optimizeDeps: {
    exclude: ['@zama-fhe/relayer-sdk'],
    esbuildOptions: {
      target: 'esnext',
    },
  },
  build: {
    target: 'esnext',
  },
  worker: {
    format: 'es',
  },
});
```

#### 方案 3: 重启开发服务器

```bash
# 停止当前服务器 (Ctrl+C)
# 删除缓存
rm -rf node_modules/.vite

# 重新启动
npm run dev
```

#### 方案 4: 清除依赖重新安装

```bash
# 删除 node_modules
rm -rf node_modules package-lock.json

# 重新安装
npm install

# 启动
npm run dev
```

### 如果以上方法都不行

#### 临时解决方案：模拟 FHE 功能

在开发和测试期间，可以先使用模拟的 FHE 功能：

```typescript
// src/utils/fhe.mock.ts
export async function initializeFHE() {
  console.log('Using mock FHE SDK');
  return {
    createEncryptedInput: (contractAddress: string, userAddress: string) => ({
      add32: (value: number) => {},
      encrypt: async () => ({
        handles: ['0x' + '0'.repeat(64)], // 模拟 handle
        inputProof: '0x' + '0'.repeat(128), // 模拟 proof
      }),
    }),
    decrypt: async (contractAddress: string, userAddress: string) => {
      return 85; // 模拟解密结果
    },
  };
}

export async function getFHEInstance() {
  return await initializeFHE();
}

export async function encryptUint32(
  value: number,
  contractAddress: string,
  userAddress: string
) {
  console.log('Mock encrypting:', value);
  return {
    handle: '0x' + '0'.repeat(64),
    inputProof: '0x' + '0'.repeat(128),
  };
}

export async function decryptUint32(
  encryptedValue: string,
  contractAddress: string,
  userAddress: string
) {
  console.log('Mock decrypting:', encryptedValue);
  return 85; // 返回模拟分数
}
```

临时修改导入：

```typescript
// src/hooks/useContract.ts
// 临时注释掉真实的 FHE 导入
// import { encryptUint32, getFHEInstance } from '@/utils/fhe';

// 使用模拟版本
import { encryptUint32, getFHEInstance } from '@/utils/fhe.mock';
```

**注意**: 这只用于UI测试，不能用于真实的加密操作！

## 其他常见问题

### 问题：钱包连接失败

**解决**:
1. 确保安装了 MetaMask
2. 刷新页面
3. 在 MetaMask 中手动连接网站

### 问题：网络错误

**解决**:
1. 在 MetaMask 中切换到 Sepolia 测试网
2. 如果没有 Sepolia，手动添加：
   - Chain ID: 11155111
   - RPC: https://ethereum-sepolia-rpc.publicnode.com

### 问题：交易失败

**解决**:
1. 检查是否有足够的测试币
2. 检查 gas 费用设置
3. 查看浏览器控制台的详细错误

### 问题：合约地址未配置

**错误**: `Contract address not configured`

**解决**:
```bash
# 确保 .env 文件存在并配置了合约地址
cp .env.example .env

# 编辑 .env
VITE_CONTRACT_ADDRESS=0x你的合约地址
```

## 开发建议

### 1. 使用浏览器开发者工具

打开浏览器控制台 (F12) 查看详细错误信息。

### 2. 检查网络请求

在 Network 标签中查看 WASM 文件是否正确加载。

### 3. 逐步测试

先测试钱包连接 → 再测试合约调用 → 最后测试 FHE 功能。

## 获取帮助

如果问题仍未解决：

1. 查看项目 Issues
2. 查看 Zama 官方文档: https://docs.zama.ai/
3. 加入 Zama Discord 社区

## 检查清单

- [ ] Node.js 版本 >= 18
- [ ] 已安装所有依赖 (`npm install`)
- [ ] 已配置 `.env` 文件
- [ ] MetaMask 已安装
- [ ] 已切换到 Sepolia 网络
- [ ] 有足够的测试币
- [ ] 浏览器控制台无错误
- [ ] WASM 文件已正确加载

---

最后更新: 2025-10-26
