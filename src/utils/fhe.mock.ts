/**
 * FHE SDK 模拟版本
 * 用于开发和 UI 测试
 * ⚠️ 注意：这不是真正的加密，仅用于测试 UI 流程
 */

// 模拟 FHE 实例
let mockFheInstance: any = null;

/**
 * 模拟初始化 FHE SDK
 */
export async function initializeFHE() {
  console.log('🔧 [MOCK] Initializing FHE SDK...');

  // 模拟加载延迟
  await new Promise(resolve => setTimeout(resolve, 500));

  mockFheInstance = {
    createEncryptedInput: (contractAddress: string, userAddress: string) => {
      console.log('🔧 [MOCK] Creating encrypted input for:', contractAddress, userAddress);

      let storedValue: number = 0;

      return {
        add32: (value: number) => {
          console.log('🔧 [MOCK] Adding uint32 value:', value);
          storedValue = value;
        },
        encrypt: async () => {
          console.log('🔧 [MOCK] Encrypting value:', storedValue);

          // 模拟加密延迟
          await new Promise(resolve => setTimeout(resolve, 300));

          // 生成模拟的 handle 和 proof
          // 将实际值编码到 handle 中用于后续解密（仅用于演示）
          const valueHex = storedValue.toString(16).padStart(8, '0');
          const handle = '0x' + valueHex + '0'.repeat(56);
          const inputProof = '0x' + Array(128).fill('a').join('');

          console.log('🔧 [MOCK] Encryption result:', { handle, proof: inputProof.substring(0, 20) + '...' });

          return {
            handles: [handle],
            inputProof: inputProof,
          };
        },
      };
    },

    decrypt: async (contractAddress: string, userAddress: string) => {
      console.log('🔧 [MOCK] Decrypting for:', userAddress);

      // 模拟解密延迟
      await new Promise(resolve => setTimeout(resolve, 500));

      // 返回模拟的解密值
      return 85; // 模拟分数
    },

    publicDecrypt: async (encryptedValues: string[]) => {
      console.log('🔧 [MOCK] Public decrypting:', encryptedValues);

      // 模拟解密延迟
      await new Promise(resolve => setTimeout(resolve, 500));

      // 从 handle 中提取值（如果可能）
      const results = encryptedValues.map(value => {
        if (value && value.startsWith('0x') && value.length >= 10) {
          // 尝试从 handle 中提取原始值
          const hexValue = value.substring(2, 10);
          const decoded = parseInt(hexValue, 16);
          return decoded > 0 && decoded <= 100 ? decoded : 85;
        }
        return 85; // 默认模拟分数
      });

      console.log('🔧 [MOCK] Decryption results:', results);
      return results;
    },
  };

  console.log('✅ [MOCK] FHE SDK initialized (mock mode)');
  return mockFheInstance;
}

/**
 * 获取模拟 FHE 实例
 */
export async function getFHEInstance() {
  if (!mockFheInstance) {
    return await initializeFHE();
  }
  return mockFheInstance;
}

/**
 * 模拟加密 uint32 值
 */
export async function encryptUint32(
  value: number,
  contractAddress: string,
  userAddress: string
) {
  console.log('🔧 [MOCK] encryptUint32 called with value:', value);

  try {
    const fhe = await getFHEInstance();
    const input = fhe.createEncryptedInput(contractAddress, userAddress);
    input.add32(value);
    const { handles, inputProof } = await input.encrypt();

    return {
      handle: handles[0],
      inputProof
    };
  } catch (error) {
    console.error('🔧 [MOCK] Encryption failed:', error);
    throw error;
  }
}

/**
 * 模拟解密 uint32 值
 */
export async function decryptUint32(
  encryptedValue: string,
  contractAddress: string,
  userAddress: string
) {
  console.log('🔧 [MOCK] decryptUint32 called with:', encryptedValue);

  try {
    const fhe = await getFHEInstance();
    const decrypted = await fhe.publicDecrypt([encryptedValue]);

    console.log('🔧 [MOCK] Decryption successful:', decrypted[0]);
    return decrypted[0];
  } catch (error) {
    console.error('🔧 [MOCK] Decryption failed:', error);
    throw error;
  }
}

/**
 * 创建加密输入
 */
export async function createEncryptedInput(
  contractAddress: string,
  userAddress: string
) {
  const fhe = await getFHEInstance();
  return fhe.createEncryptedInput(contractAddress, userAddress);
}

/**
 * 重置实例
 */
export function resetFHEInstance() {
  mockFheInstance = null;
  console.log('🔧 [MOCK] FHE instance reset');
}

// 显示警告
console.warn(`
⚠️⚠️⚠️ WARNING ⚠️⚠️⚠️
You are using MOCK FHE SDK!
This is NOT real encryption and should only be used for UI testing.
To use real FHE SDK, fix the import in src/utils/fhe.ts
⚠️⚠️⚠️⚠️⚠️⚠️⚠️⚠️⚠️
`);
