/**
 * 钱包连接和管理 Hook
 * 支持 MetaMask 等 EIP-1193 钱包
 */

import { useState, useEffect, useCallback } from 'react';
import { BrowserProvider } from 'ethers';
import { SEPOLIA_CONFIG } from '@/config/contract';
import { useToast } from '@/hooks/use-toast';

export interface WalletState {
  isConnected: boolean;
  address: string | null;
  chainId: number | null;
  provider: BrowserProvider | null;
  signer: any | null;
}

export function useWallet() {
  const { toast } = useToast();
  const [walletState, setWalletState] = useState<WalletState>({
    isConnected: false,
    address: null,
    chainId: null,
    provider: null,
    signer: null,
  });
  const [isConnecting, setIsConnecting] = useState(false);

  // 检查是否安装了钱包
  const isWalletInstalled = useCallback(() => {
    return typeof window !== 'undefined' && typeof window.ethereum !== 'undefined';
  }, []);

  // 连接钱包
  const connect = useCallback(async () => {
    if (!isWalletInstalled()) {
      toast({
        title: '未检测到钱包',
        description: '请安装 MetaMask 或其他 Web3 钱包',
        variant: 'destructive',
      });
      return;
    }

    try {
      setIsConnecting(true);

      // 请求连接
      const provider = new BrowserProvider(window.ethereum);
      await provider.send('eth_requestAccounts', []);

      // 获取账户和网络信息
      const signer = await provider.getSigner();
      const address = await signer.getAddress();
      const network = await provider.getNetwork();
      const chainId = Number(network.chainId);

      setWalletState({
        isConnected: true,
        address,
        chainId,
        provider,
        signer,
      });

      toast({
        title: '连接成功',
        description: `地址: ${address.slice(0, 6)}...${address.slice(-4)}`,
      });

      // 检查是否在 Sepolia 网络
      if (chainId !== SEPOLIA_CONFIG.chainId) {
        toast({
          title: '网络错误',
          description: `请切换到 ${SEPOLIA_CONFIG.chainName} 测试网`,
          variant: 'destructive',
        });
      }
    } catch (error: any) {
      console.error('Failed to connect wallet:', error);
      toast({
        title: '连接失败',
        description: error.message || '请重试',
        variant: 'destructive',
      });
    } finally {
      setIsConnecting(false);
    }
  }, [isWalletInstalled, toast]);

  // 断开连接
  const disconnect = useCallback(() => {
    setWalletState({
      isConnected: false,
      address: null,
      chainId: null,
      provider: null,
      signer: null,
    });
    toast({
      title: '已断开连接',
    });
  }, [toast]);

  // 切换到 Sepolia 网络
  const switchToSepolia = useCallback(async () => {
    if (!isWalletInstalled()) return;

    try {
      await window.ethereum.request({
        method: 'wallet_switchEthereumChain',
        params: [{ chainId: `0x${SEPOLIA_CONFIG.chainId.toString(16)}` }],
      });
    } catch (error: any) {
      // 如果网络未添加，尝试添加
      if (error.code === 4902) {
        try {
          await window.ethereum.request({
            method: 'wallet_addEthereumChain',
            params: [
              {
                chainId: `0x${SEPOLIA_CONFIG.chainId.toString(16)}`,
                chainName: SEPOLIA_CONFIG.chainName,
                rpcUrls: [SEPOLIA_CONFIG.rpcUrl],
                blockExplorerUrls: [SEPOLIA_CONFIG.blockExplorer],
              },
            ],
          });
        } catch (addError) {
          console.error('Failed to add network:', addError);
          toast({
            title: '添加网络失败',
            description: '请手动添加 Sepolia 测试网',
            variant: 'destructive',
          });
        }
      } else {
        console.error('Failed to switch network:', error);
        toast({
          title: '切换网络失败',
          description: error.message,
          variant: 'destructive',
        });
      }
    }
  }, [isWalletInstalled, toast]);

  // 监听账户变化
  useEffect(() => {
    if (!isWalletInstalled()) return;

    const handleAccountsChanged = (accounts: string[]) => {
      if (accounts.length === 0) {
        disconnect();
      } else if (accounts[0] !== walletState.address) {
        // 重新连接
        connect();
      }
    };

    const handleChainChanged = () => {
      // 刷新页面是处理链切换的最安全方式
      window.location.reload();
    };

    window.ethereum.on('accountsChanged', handleAccountsChanged);
    window.ethereum.on('chainChanged', handleChainChanged);

    return () => {
      window.ethereum.removeListener('accountsChanged', handleAccountsChanged);
      window.ethereum.removeListener('chainChanged', handleChainChanged);
    };
  }, [isWalletInstalled, walletState.address, connect, disconnect]);

  // 自动连接（如果之前已连接）
  useEffect(() => {
    const autoConnect = async () => {
      if (!isWalletInstalled()) return;

      try {
        const provider = new BrowserProvider(window.ethereum);
        const accounts = await provider.send('eth_accounts', []);

        if (accounts.length > 0) {
          // 已经连接，自动恢复状态
          const signer = await provider.getSigner();
          const address = await signer.getAddress();
          const network = await provider.getNetwork();
          const chainId = Number(network.chainId);

          setWalletState({
            isConnected: true,
            address,
            chainId,
            provider,
            signer,
          });
        }
      } catch (error) {
        console.error('Auto connect failed:', error);
      }
    };

    autoConnect();
  }, [isWalletInstalled]);

  return {
    ...walletState,
    connect,
    disconnect,
    switchToSepolia,
    isConnecting,
    isWalletInstalled: isWalletInstalled(),
    isCorrectNetwork: walletState.chainId === SEPOLIA_CONFIG.chainId,
  };
}
