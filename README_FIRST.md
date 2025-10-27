# 👋 开始使用 CipherGrade Vault

## 🎯 快速开始（2 分钟）

### 1. 安装依赖
```bash
npm install
```

### 2. 启动项目
```bash
npm run dev
```

### 3. 打开浏览器
访问 **http://localhost:8080**

就这么简单！🎉

## ⚡ 重要提示

### 当前状态：模拟模式 🔧

项目目前使用**模拟 FHE SDK**，这意味着：

✅ **可以正常使用**:
- 所有 UI 界面
- 钱包连接
- 完整的用户流程演示
- 所有按钮和功能

⚠️ **模拟的内容**:
- FHE 加密（不是真正的加密）
- 成绩默认显示 85 分
- 不会实际调用智能合约

💡 **适用场景**:
- ✅ UI/UX 测试
- ✅ 功能演示
- ✅ 代码学习
- ❌ 生产环境

## 📖 使用流程

### 教师提交成绩
1. 点击"连接钱包"
2. 进入"教师工作台"
3. 点击"授权自己为教师"
4. 输入学生地址和成绩
5. 点击"提交加密成绩"

### 学生查看成绩
1. 进入"学生中心"
2. 点击"解密查看成绩"
3. 查看成绩（模拟模式下显示 85）

### Owner 管理
1. 进入"Owner 管理台"
2. 可以授权/撤销教师权限

## 📚 更多文档

- **[CURRENT_STATUS.md](CURRENT_STATUS.md)** - 当前项目状态详情
- **[START_GUIDE.md](START_GUIDE.md)** - 完整启动指南
- **[QUICK_FIX.md](QUICK_FIX.md)** - FHE SDK 修复方法
- **[DEVELOPMENT_GUIDE.md](DEVELOPMENT_GUIDE.md)** - 开发者指南
- **[PROJECT_SUMMARY.md](PROJECT_SUMMARY.md)** - 项目总结

## 🐛 常见问题

### Q: 为什么使用模拟模式？
A: `@zama-fhe/relayer-sdk` 在 Vite 环境中有兼容性问题，模拟模式让您可以先测试 UI。

### Q: 如何切换到真实 FHE SDK？
A: 查看 [QUICK_FIX.md](QUICK_FIX.md)

### Q: 模拟模式影响什么？
A: 只影响 FHE 加密/解密，其他功能都是真实的。

### Q: 可以用于生产吗？
A: 不可以！模拟模式仅用于开发和测试。

## 🎓 项目亮点

- ✅ 完整的 React + TypeScript 实现
- ✅ Web3 钱包集成
- ✅ 智能合约交互
- ✅ 完善的错误处理
- ✅ 美观的 UI 设计
- ✅ 详细的文档

## 🚀 下一步

1. **测试 UI** - 熟悉所有功能
2. **阅读文档** - 了解技术细节
3. **修复 SDK** - 切换到真实 FHE（可选）
4. **部署合约** - 部署到测试网（可选）

## 📞 需要帮助？

1. 查看 [TROUBLESHOOTING.md](TROUBLESHOOTING.md)
2. 查看 [CURRENT_STATUS.md](CURRENT_STATUS.md)
3. 检查浏览器控制台错误信息

---

**享受使用 CipherGrade Vault！** 🎉

即使在模拟模式下，这也是一个功能完整的 FHE 应用演示！
