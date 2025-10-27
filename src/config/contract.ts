/**
 * 智能合约配置
 */

// Sepolia 测试网配置
export const SEPOLIA_CONFIG = {
  chainId: 11155111,
  chainName: 'Sepolia',
  rpcUrl: 'https://ethereum-sepolia-rpc.publicnode.com',
  blockExplorer: 'https://sepolia.etherscan.io',
};

// 合约地址（部署后需要更新）
export const CONTRACT_ADDRESS = (import.meta.env.VITE_CONTRACT_ADDRESS || '').trim();

// 如果没有设置环境变量，提示用户
if (!CONTRACT_ADDRESS) {
  console.warn(
    'Contract address not set. Please set VITE_CONTRACT_ADDRESS in .env file'
  );
}

// 合约 ABI
export const CONTRACT_ABI = [
  {
    inputs: [],
    stateMutability: 'nonpayable',
    type: 'constructor',
  },
  {
    inputs: [
      {
        internalType: 'address',
        name: 'teacher',
        type: 'address',
      },
    ],
    name: 'authorizeTeacher',
    outputs: [],
    stateMutability: 'nonpayable',
    type: 'function',
  },
  {
    inputs: [],
    name: 'authorizeYouAsTeacher',
    outputs: [],
    stateMutability: 'nonpayable',
    type: 'function',
  },
  {
    inputs: [
      {
        internalType: 'address',
        name: '',
        type: 'address',
      },
    ],
    name: 'authorizedTeachers',
    outputs: [
      {
        internalType: 'bool',
        name: '',
        type: 'bool',
      },
    ],
    stateMutability: 'view',
    type: 'function',
  },
  {
    inputs: [
      {
        internalType: 'address',
        name: 'teacher',
        type: 'address',
      },
    ],
    name: 'deauthorizeTeacher',
    outputs: [],
    stateMutability: 'nonpayable',
    type: 'function',
  },
  {
    inputs: [
      {
        internalType: 'address',
        name: 'student',
        type: 'address',
      },
    ],
    name: 'getStudentScore',
    outputs: [
      {
        internalType: 'euint32',
        name: '',
        type: 'uint256',
      },
    ],
    stateMutability: 'view',
    type: 'function',
  },
  {
    inputs: [
      {
        internalType: 'address',
        name: 'user',
        type: 'address',
      },
    ],
    name: 'grantAccess',
    outputs: [],
    stateMutability: 'nonpayable',
    type: 'function',
  },
  {
    inputs: [],
    name: 'owner',
    outputs: [
      {
        internalType: 'address',
        name: '',
        type: 'address',
      },
    ],
    stateMutability: 'view',
    type: 'function',
  },
  {
    inputs: [
      {
        internalType: 'address',
        name: 'student',
        type: 'address',
      },
      {
        internalType: 'externalEuint32',
        name: 'encryptedScore',
        type: 'bytes32',
      },
      {
        internalType: 'bytes',
        name: 'inputProof',
        type: 'bytes',
      },
    ],
    name: 'submitScore',
    outputs: [],
    stateMutability: 'nonpayable',
    type: 'function',
  },
  {
    anonymous: false,
    inputs: [
      {
        indexed: true,
        internalType: 'address',
        name: 'student',
        type: 'address',
      },
      {
        indexed: true,
        internalType: 'address',
        name: 'teacher',
        type: 'address',
      },
    ],
    name: 'ScoreSubmitted',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      {
        indexed: true,
        internalType: 'address',
        name: 'student',
        type: 'address',
      },
      {
        indexed: true,
        internalType: 'address',
        name: 'teacher',
        type: 'address',
      },
    ],
    name: 'ScoreUpdated',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      {
        indexed: true,
        internalType: 'address',
        name: 'teacher',
        type: 'address',
      },
    ],
    name: 'TeacherAuthorized',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      {
        indexed: true,
        internalType: 'address',
        name: 'teacher',
        type: 'address',
      },
    ],
    name: 'TeacherDeauthorized',
    type: 'event',
  },
];
