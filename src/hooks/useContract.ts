/**
 * Smart Contract Interaction Hook
 * Based on Zama FHE Complete Development Guide
 */

import { useState, useCallback } from 'react';
import { Contract } from 'ethers';
import { CONTRACT_ADDRESS, CONTRACT_ABI } from '@/config/contract';
// Using Real FHE SDK for Sepolia (supported via SepoliaConfig)
// The contract inherits SepoliaConfig, which enables FHE on Sepolia
import { encryptUint32, getFHEInstance } from '@/utils/fhe';
// import { encryptUint32, getFHEInstance } from '@/utils/fhe.mock';  // Mock FHE (for testing only)
import { useWallet } from './useWallet';
import { useToast } from './use-toast';

export function useContract() {
  const { provider, signer, address: userAddress } = useWallet();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);

  // 获取合约实例
  const getContract = useCallback(
    (needsSigner = false) => {
      if (!CONTRACT_ADDRESS) {
        throw new Error('Contract address not configured');
      }

      if (needsSigner && !signer) {
        throw new Error('Wallet not connected');
      }

      return new Contract(
        CONTRACT_ADDRESS,
        CONTRACT_ABI,
        needsSigner ? signer : provider
      );
    },
    [provider, signer]
  );

  // 1. 教师：提交加密成绩
  const submitScore = useCallback(
    async (studentAddress: string, score: number) => {
      if (!userAddress) {
        throw new Error('Please connect wallet first');
      }

      if (!studentAddress || !score || score < 0 || score > 100) {
        throw new Error('Invalid student address or score');
      }

      try {
        setIsLoading(true);

        // Note: Network check removed - Mock FHE works on any network including Sepolia
        // If you switch to Real FHE (import from '@/utils/fhe'), you'll need a FHE-enabled network
        // (local Hardhat with FHEVM or Zama devnet) because Real FHE requires FHE precompiles

        // 1. 加密分数
        console.log('Encrypting score:', score);
        const { handle, inputProof } = await encryptUint32(
          score,
          CONTRACT_ADDRESS,
          userAddress
        );

        // 2. 调用合约
        console.log('Submitting to contract...');
        const contract = getContract(true);
        const tx = await contract.submitScore(studentAddress, handle, inputProof);

        // 3. 等待确认
        console.log('Waiting for confirmation...');
        const receipt = await tx.wait();

        toast({
          title: 'Grade submitted successfully',
          description: `Transaction hash: ${receipt.hash.slice(0, 10)}...`,
        });

        return receipt;
      } catch (error: any) {
        console.error('Failed to submit score:', error);
        const isEstimateGasUnknownCustom =
          error?.code === 'CALL_EXCEPTION' &&
          error?.action === 'estimateGas' &&
          !error?.reason;

        toast({
          title: 'Submission failed',
          description: isEstimateGasUnknownCustom
            ? 'Current network likely does not support FHE precompiles. Switch to a FHE-enabled network (local Hardhat/FHEVM devnet) and try again.'
            : (error.message || 'Please check network connection and authorization status'),
          variant: 'destructive',
        });
        throw error;
      } finally {
        setIsLoading(false);
      }
    },
    [userAddress, getContract, toast]
  );

  // 2. Student: Get encrypted score
  const getStudentScore = useCallback(
    async (studentAddress?: string) => {
      const targetAddress = studentAddress || userAddress;
      if (!targetAddress) {
        throw new Error('Address not provided');
      }

      try {
        setIsLoading(true);
        // 使用 signer 以便在 eth_call 中携带 from 地址，满足 onlyStudent(student) 校验
        const contract = getContract(true);
        const encryptedScore = await contract.getStudentScore(targetAddress);
        return encryptedScore;
      } catch (error: any) {
        // Don't show toast for expected errors (will be handled by caller)
        const isExpectedError =
          error.message?.includes('Address not provided') ||
          error.message?.includes('Contract address not configured') ||
          error.message?.includes('not connected');

        if (!isExpectedError) {
          console.error('Failed to get score:', error);
          toast({
            title: 'Failed to get grade',
            description: error.message,
            variant: 'destructive',
          });
        }
        throw error;
      } finally {
        setIsLoading(false);
      }
    },
    [userAddress, getContract, toast]
  );

  // 3. 学生：解密成绩
  const decryptScore = useCallback(
    async (encryptedScore: string) => {
      if (!userAddress) {
        throw new Error('Please connect wallet first');
      }

      try {
        setIsLoading(true);
        console.log('Decrypting score...');

        const fhe = await getFHEInstance();

        // 使用 FHE SDK 解密
        // 注意：解密需要用户的私钥签名
        const decrypted = await fhe.decrypt(CONTRACT_ADDRESS, userAddress);

        console.log('Score decrypted:', decrypted);
        return decrypted;
      } catch (error: any) {
        console.error('Failed to decrypt score:', error);
        toast({
          title: 'Decryption failed',
          description: error.message,
          variant: 'destructive',
        });
        throw error;
      } finally {
        setIsLoading(false);
      }
    },
    [userAddress, toast]
  );

  // 4. 学生：授予第三方访问权限
  const grantAccess = useCallback(
    async (grantToAddress: string) => {
      if (!userAddress) {
        throw new Error('Please connect wallet first');
      }

      if (!grantToAddress) {
        throw new Error('Invalid address');
      }

      try {
        setIsLoading(true);
        const contract = getContract(true);
        const tx = await contract.grantAccess(grantToAddress);
        const receipt = await tx.wait();

        toast({
          title: 'Authorization successful',
          description: `Access granted to ${grantToAddress.slice(0, 6)}...${grantToAddress.slice(-4)}`,
        });

        return receipt;
      } catch (error: any) {
        console.error('Failed to grant access:', error);
        toast({
          title: 'Authorization failed',
          description: error.message,
          variant: 'destructive',
        });
        throw error;
      } finally {
        setIsLoading(false);
      }
    },
    [userAddress, getContract, toast]
  );

  // 5. Owner：授权教师
  const authorizeTeacher = useCallback(
    async (teacherAddress: string) => {
      if (!userAddress) {
        throw new Error('Please connect wallet first');
      }

      try {
        setIsLoading(true);
        const contract = getContract(true);
        const tx = await contract.authorizeTeacher(teacherAddress);
        const receipt = await tx.wait();

        toast({
          title: 'Teacher authorized successfully',
          description: `Teacher address: ${teacherAddress.slice(0, 6)}...${teacherAddress.slice(-4)}`,
        });

        return receipt;
      } catch (error: any) {
        console.error('Failed to authorize teacher:', error);
        toast({
          title: 'Authorization failed',
          description: error.message,
          variant: 'destructive',
        });
        throw error;
      } finally {
        setIsLoading(false);
      }
    },
    [userAddress, getContract, toast]
  );

  // 6. 授权自己为教师（测试用）
  const authorizeYouAsTeacher = useCallback(async () => {
    if (!userAddress) {
      throw new Error('Please connect wallet first');
    }

    try {
      setIsLoading(true);
      const contract = getContract(true);
      const tx = await contract.authorizeYouAsTeacher();
      const receipt = await tx.wait();

      toast({
        title: 'Authorization successful',
        description: 'You have been authorized as a teacher',
      });

      return receipt;
    } catch (error: any) {
      console.error('Failed to authorize:', error);
      toast({
        title: 'Authorization failed',
        description: error.message,
        variant: 'destructive',
      });
      throw error;
    } finally {
      setIsLoading(false);
    }
  }, [userAddress, getContract, toast]);

  // 7. Owner：取消授权教师
  const deauthorizeTeacher = useCallback(
    async (teacherAddress: string) => {
      if (!userAddress) {
        throw new Error('Please connect wallet first');
      }

      try {
        setIsLoading(true);
        const contract = getContract(true);
        const tx = await contract.deauthorizeTeacher(teacherAddress);
        const receipt = await tx.wait();

        toast({
          title: 'Deauthorization successful',
          description: `Teacher address: ${teacherAddress.slice(0, 6)}...${teacherAddress.slice(-4)}`,
        });

        return receipt;
      } catch (error: any) {
        console.error('Failed to deauthorize teacher:', error);
        toast({
          title: 'Deauthorization failed',
          description: error.message,
          variant: 'destructive',
        });
        throw error;
      } finally {
        setIsLoading(false);
      }
    },
    [userAddress, getContract, toast]
  );

  // 8. 检查是否为授权教师
  const isAuthorizedTeacher = useCallback(
    async (teacherAddress?: string) => {
      const targetAddress = teacherAddress || userAddress;
      if (!targetAddress) return false;

      try {
        const contract = getContract(false);
        const isAuthorized = await contract.authorizedTeachers(targetAddress);
        return isAuthorized;
      } catch (error) {
        console.error('Failed to check teacher authorization:', error);
        return false;
      }
    },
    [userAddress, getContract]
  );

  // 9. 获取合约 Owner
  const getOwner = useCallback(async () => {
    try {
      const contract = getContract(false);
      const owner = await contract.owner();
      return owner;
    } catch (error) {
      console.error('Failed to get owner:', error);
      return null;
    }
  }, [getContract]);

  return {
    isLoading,
    submitScore,
    getStudentScore,
    decryptScore,
    grantAccess,
    authorizeTeacher,
    authorizeYouAsTeacher,
    deauthorizeTeacher,
    isAuthorizedTeacher,
    getOwner,
  };
}
