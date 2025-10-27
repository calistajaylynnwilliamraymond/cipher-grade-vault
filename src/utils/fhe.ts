/**
 * FHE SDK 工具函数
 * 基于 Zama FHE 完整开发指南
 */

import {
  createInstance,
  initSDK,
  SepoliaConfig,
} from '@zama-fhe/relayer-sdk/web';

// FHE 实例缓存
let fheInstance: any = null;
let isSDKInitialized = false;

/**
 * 初始化 FHE SDK
 * 必须在创建实例之前调用，加载 WASM 模块
 */
export async function initializeFHE() {
  try {
    // 1. 检查是否已初始化
    if (fheInstance) {
      console.log('FHE instance already exists, reusing...');
      return fheInstance;
    }

    // 2. 初始化 WASM（只需调用一次）
    if (!isSDKInitialized) {
      console.log('Initializing FHE WASM...');
      await initSDK();
      isSDKInitialized = true;
      console.log('FHE WASM initialized successfully');
    }

    // 3. 创建 FHE 实例（使用 SepoliaConfig）
    console.log('Creating FHE instance with SepoliaConfig...');
    fheInstance = await createInstance(SepoliaConfig);
    console.log('FHE instance created successfully');

    return fheInstance;
  } catch (error) {
    console.error('Failed to initialize FHE:', error);
    throw new Error(`FHE initialization failed: ${error}`);
  }
}

/**
 * 获取当前 FHE 实例
 * 如果未初始化，会自动初始化
 */
export async function getFHEInstance() {
  if (!fheInstance) {
    return await initializeFHE();
  }
  return fheInstance;
}

/**
 * 创建加密输入
 * @param contractAddress 合约地址
 * @param userAddress 用户地址
 */
export async function createEncryptedInput(
  contractAddress: string,
  userAddress: string
) {
  const fhe = await getFHEInstance();
  return fhe.createEncryptedInput(contractAddress, userAddress);
}

/**
 * 加密 uint32 值并生成证明
 * @param value 要加密的值（0-100 的分数）
 * @param contractAddress 合约地址
 * @param userAddress 用户地址
 * @returns { handles, inputProof }
 */
export async function encryptUint32(
  value: number,
  contractAddress: string,
  userAddress: string
) {
  try {
    const fhe = await getFHEInstance();

    // 创建加密输入
    const input = fhe.createEncryptedInput(contractAddress, userAddress);

    // 添加 uint32 值
    input.add32(value);

    // 生成 handle 和 proof
    const { handles, inputProof } = await input.encrypt();

    console.log('Encryption successful:', {
      handle: handles[0],
      proofType: typeof inputProof,
      proofLength: inputProof?.length || 0,
    });

    return { handle: handles[0], inputProof };
  } catch (error) {
    console.error('Encryption failed:', error);
    throw new Error(`Failed to encrypt value: ${error}`);
  }
}

/**
 * 解密 euint32 值
 * @param encryptedValue 加密的值（从合约返回）
 * @param contractAddress 合约地址
 * @param userAddress 用户地址
 */
export async function decryptUint32(
  encryptedValue: string,
  contractAddress: string,
  userAddress: string
) {
  try {
    const fhe = await getFHEInstance();

    // 使用 FHE SDK 解密
    const decrypted = await fhe.publicDecrypt([encryptedValue]);

    console.log('Decryption successful:', decrypted[0]);

    return decrypted[0];
  } catch (error) {
    console.error('Decryption failed:', error);
    throw new Error(`Failed to decrypt value: ${error}`);
  }
}

/**
 * 重置 FHE 实例（用于测试或重新初始化）
 */
export function resetFHEInstance() {
  fheInstance = null;
  isSDKInitialized = false;
  console.log('FHE instance reset');
}
