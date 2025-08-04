# NPM 發布指南

## 🚀 發布到 NPM

您的 MCP Server 現在已經正確配置，可以發布到 npm 並使用 npx 執行。

### 1. 確保您已登入 npm
```bash
npm login
```

### 2. 發布 scoped package
```bash
npm publish --access public
```

### 3. 使用方式

發布後，用戶可以通過以下方式使用：

```bash
# 直接執行 (推薦)
npx @sp12893678/chart-mcp-server

# 或者安裝後使用
npm install -g @sp12893678/chart-mcp-server
chart-mcp-server
```

## 🔧 修正的問題

1. **添加了 Shebang**: `#!/usr/bin/env node` 確保系統知道如何執行文件
2. **修正了 package 名稱**: 改為 scoped package `@sp12893678/chart-mcp-server`
3. **修正了 main 欄位**: 指向正確的 build/index.js
4. **添加了描述和關鍵字**: 提高 npm 搜索性
5. **確保了文件權限**: chmod 755 確保文件可執行

## 📝 配置檢查清單

- ✅ Shebang 已添加到 index.js
- ✅ 文件具有執行權限 (755)
- ✅ Package 名稱為 scoped (@sp12893678/chart-mcp-server)
- ✅ bin 欄位正確配置
- ✅ files 欄位包含 build 目錄
- ✅ main 欄位指向正確路徑

## 🎯 使用說明

### 作為 MCP Server 在 Claude Desktop 中使用

在 Claude Desktop 配置文件中添加：

```json
{
  "mcpServers": {
    "chart-generator": {
      "command": "npx",
      "args": ["@sp12893678/chart-mcp-server"]
    }
  }
}
```

### 直接從命令行測試

```bash
echo '{"jsonrpc": "2.0", "method": "initialize", "params": {"protocolVersion": "2024-11-05", "capabilities": {}, "clientInfo": {"name": "test", "version": "1.0.0"}}, "id": 1}' | npx @sp12893678/chart-mcp-server
```

## 🔍 故障排除

如果遇到權限問題：
```bash
chmod +x ./build/index.js
```

如果遇到模組解析問題，確保：
- package.json 中 "type": "module" 已設置
- 所有 import 語句使用 .js 擴展名
