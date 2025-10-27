# FHE SDK Keccak Module Issue & Solutions

## Problem

When trying to use the real FHE SDK (`@zama-fhe/relayer-sdk`), you encounter this error:

```
Uncaught SyntaxError: The requested module '/node_modules/keccak/js.js?v=75ea7c37'
does not provide an export named 'default' (at web.js:2:8)
```

## Root Cause

The FHE SDK depends on the `keccak` npm package, which uses CommonJS module format. Vite uses ES modules (ESM) by default, causing an incompatibility when the SDK tries to import `keccak`.

This is a known issue with Zama's FHE SDK in Vite-based projects.

## Current Workaround

The application is currently using a **mock FHE implementation** (`src/utils/fhe.mock.ts`) which simulates encryption/decryption for UI testing without requiring the actual FHE SDK.

**File:** `src/hooks/useContract.ts:11`
```typescript
import { encryptUint32, getFHEInstance } from '@/utils/fhe.mock';
```

## Solutions (Choose One)

### Solution 1: Use Production Build (Recommended for Deployment)

The issue only affects the Vite dev server. Production builds usually work fine.

```bash
# Build for production
npm run build

# Preview production build
npm run preview
```

Then test the FHE functionality in the production build.

### Solution 2: Switch to Webpack

Zama's FHE SDK works better with Webpack than Vite.

1. **Create a new React app with Webpack:**
```bash
npx create-react-app cipher-grade-webpack
cd cipher-grade-webpack
```

2. **Copy your source files:**
```bash
cp -r ../cipher-grade-vault/src ./
cp -r ../cipher-grade-vault/contract ./
```

3. **Install dependencies:**
```bash
npm install @zama-fhe/relayer-sdk ethers@6
npm install @radix-ui/react-* # (all the UI dependencies)
```

4. **Update imports** and test

### Solution 3: Use Zama's Official Template

Zama provides an official Next.js template that's pre-configured for FHE:

```bash
git clone https://github.com/zama-ai/fhevm-react-template.git
cd fhevm-react-template
npm install
```

Then migrate your components to this template.

### Solution 4: Patch Vite Configuration (Advanced)

Try this enhanced Vite config:

**File:** `vite.config.ts`

```typescript
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";

export default defineConfig({
  server: {
    host: "::",
    port: 8080,
  },
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
      // Force specific crypto packages to use ESM versions
      "keccak": path.resolve(__dirname, "node_modules/keccak/lib/api/keccak.js"),
    },
  },
  optimizeDeps: {
    exclude: ['@zama-fhe/relayer-sdk'],
    esbuildOptions: {
      target: 'esnext',
      // Force all packages to be treated as ESM
      format: 'esm',
    },
    include: [
      'keccak',
      'ethereum-cryptography',
      'ethereum-cryptography/keccak',
    ],
  },
  build: {
    target: 'esnext',
    commonjsOptions: {
      transformMixedEsModules: true,
      include: [/node_modules/],
    },
    rollupOptions: {
      external: [],
    },
  },
  worker: {
    format: 'es',
  },
});
```

Then restart dev server:
```bash
rm -rf node_modules/.vite
npm run dev
```

### Solution 5: Use Older FHE SDK Version

Try downgrading to an earlier version:

```bash
npm uninstall @zama-fhe/relayer-sdk
npm install @zama-fhe/relayer-sdk@0.1.x
```

Update imports in `src/utils/fhe.ts` if API changed.

### Solution 6: Deploy Contract and Use Remix for Testing

For immediate testing:

1. **Deploy contract** using Remix + Zama plugin
2. **Keep using mock mode** for frontend development
3. **Test real FHE** directly in Remix IDE
4. **Production deployment** will use production build (which works)

## Recommended Path Forward

### For Development:

1. **Keep using mock mode** for UI development and testing
2. **Test contract separately** in Remix with real FHE
3. **Use production build** when you need to test real FHE integration

### For Production:

1. **Build for production:** `npm run build`
2. **Test production build:** `npm run preview`
3. **Deploy dist/ folder** to hosting service
4. **Production build works** with real FHE SDK

## Testing Real FHE Without Fixing Dev Server

You can test real FHE functionality without fixing the dev server:

### Option A: Production Build
```bash
# Switch to real SDK
# Edit src/hooks/useContract.ts line 11:
# import { encryptUint32, getFHEInstance } from '@/utils/fhe';

npm run build
npm run preview
# Visit http://localhost:4173
```

### Option B: Test in Remix
1. Deploy contract in Remix
2. Use Remix console to test encryption/decryption
3. Verify contract functions work correctly
4. Frontend can use mock for development

## Current Status

| Component | Status | Notes |
|-----------|--------|-------|
| Frontend UI | ✅ Working | Using mock FHE |
| Smart Contract | ✅ Ready | Full FHE support |
| FHE SDK (dev) | ❌ Issue | Keccak module error |
| FHE SDK (prod) | ✅ Should work | Build and test |
| Mock FHE | ✅ Working | UI testing only |

## When to Enable Real FHE

Enable real FHE (`src/utils/fhe.ts`) when:

1. You've successfully built for production
2. You've tested the production build
3. You're ready to deploy
4. OR you've successfully implemented one of the solutions above

## Switching to Real FHE

When ready, update `src/hooks/useContract.ts`:

```typescript
// Enable real FHE SDK
import { encryptUint32, getFHEInstance } from '@/utils/fhe';
// import { encryptUint32, getFHEInstance } from '@/utils/fhe.mock';
```

Then restart server or rebuild.

## Additional Resources

- [Zama FHE Documentation](https://docs.zama.ai/fhevm)
- [Vite CommonJS Issues](https://vitejs.dev/guide/dep-pre-bundling.html#commonjs)
- [Zama Discord Community](https://discord.gg/zama) - Ask for help here
- [GitHub Issue Template](https://github.com/zama-ai/fhevm-relayer-sdk/issues)

## Reporting the Issue

If you want to help fix this for everyone:

1. Create issue on [Zama's GitHub](https://github.com/zama-ai/fhevm-relayer-sdk/issues)
2. Include:
   - Error message
   - Vite version
   - Node version
   - FHE SDK version
   - `vite.config.ts` content

## Summary

**For now:** Mock mode allows full UI development and testing
**For production:** Build and deploy - should work with real FHE
**For real FHE testing:** Use production build or deploy contract to test separately

The mock implementation provides the same interface as real FHE, so switching is just changing one import line.

---

**Don't let this block your progress!** The mock mode is fully functional for development, and production builds should work fine with real FHE.
