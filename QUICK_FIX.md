# FHE SDK 快速修复指南

## 问题：FHE SDK 加载失败

如果您看到错误：`Cannot read properties of undefined (reading 'initSDK')`

## 临时解决方案：使用模拟 SDK

我已经创建了一个模拟版本的 FHE SDK，可以让您先测试 UI 功能。

### 步骤 1: 切换到模拟模式

编辑 `src/hooks/useContract.ts` 文件：

找到第 5 行：
```typescript
import { encryptUint32, getFHEInstance } from '@/utils/fhe';
```

改为：
```typescript
import { encryptUint32, getFHEInstance } from '@/utils/fhe.mock';
```

### 步骤 2: 重启开发服务器

```bash
# 停止当前服务器 (Ctrl+C)
npm run dev
```

### 步骤 3: 测试 UI

现在您可以：
- ✅ 连接钱包
- ✅ 测试教师提交成绩功能
- ✅ 测试学生查看成绩功能
- ✅ 测试授权功能

**注意**：
- 🔧 所有加密操作都是模拟的
- 🔧 控制台会显示 [MOCK] 标记
- 🔧 不会真正调用智能合约
- 🔧 仅用于测试 UI 流程

## 长期解决方案

### 方案 A: 等待重新构建

```bash
# 清除缓存
rm -rf node_modules/.vite
rm -rf dist

# 重新启动
npm run dev
```

### 方案 B: 检查导入路径

确保 `src/utils/fhe.ts` 使用正确的导入：

```typescript
// 尝试 /web
import { createInstance, initSDK, SepoliaConfig } from '@zama-fhe/relayer-sdk/web';

// 或者尝试直接导入
import { createInstance, initSDK, SepoliaConfig } from '@zama-fhe/relayer-sdk';
```

### 方案 C: 降级到旧版本

如果新版本有问题，可以尝试：

```bash
npm install @zama-fhe/relayer-sdk@0.1.0
```

## 切换回真实 SDK

当 SDK 问题解决后：

1. 编辑 `src/hooks/useContract.ts`
2. 改回：
```typescript
import { encryptUint32, getFHEInstance } from '@/utils/fhe';
```
3. 重启服务器

## 验证是否使用模拟模式

打开浏览器控制台，如果看到：
```
⚠️⚠️⚠️ WARNING ⚠️⚠️⚠️
You are using MOCK FHE SDK!
```

说明正在使用模拟模式。

## 当前状态

- ✅ 模拟 SDK 已创建: `src/utils/fhe.mock.ts`
- ✅ 真实 SDK 已配置: `src/utils/fhe.ts`
- ⏸️ 需要手动切换导入路径

## 快速测试命令

```bash
# 1. 重启开发服务器
npm run dev

# 2. 在浏览器中打开
# http://localhost:8080

# 3. 打开控制台 (F12)
# 4. 查看是否有 [MOCK] 标记
```

---

**推荐**: 先使用模拟模式测试 UI，等 FHE SDK 问题解决后再切换回真实模式。
