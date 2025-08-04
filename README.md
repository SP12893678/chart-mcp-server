# Chart MCP Server - 使用說明

## 🎉 Phase 1 實作完成！

Chart MCP Server 的基礎版本已經成功實作完成。以下是已實現的功能：

## ✅ 已實現功能

### 1. 核心架構
- ✅ MCP 伺服器基礎設施
- ✅ 模組化架構 (tools/, services/, types/, utils/)
- ✅ TypeScript 支援和編譯
- ✅ @antv/gpt-vis-ssr 整合

### 2. MCP 工具
- ✅ **generate_chart**: 生成圖表並保存到檔案系統
- ✅ **get_supported_charts**: 獲取支援的圖表類型列表

### 3. 圖表類型支援
- ✅ line (折線圖)
- ✅ bar (柱狀圖)
- ✅ pie (圓餅圖)
- ✅ scatter (散點圖)
- ✅ area (面積圖)

### 4. 功能特性
- ✅ 自動檔案命名 (時間戳 + 圖表類型)
- ✅ 可自定義輸出路徑和檔名
- ✅ 支援 PNG、SVG、JPEG 格式
- ✅ 完整的錯誤處理
- ✅ 參數驗證 (使用 Zod)

## 🚀 使用方式

### 作為 MCP 伺服器
Chart MCP Server 設計為在 MCP 生態系統中使用，供 LLM 調用生成圖表。

### 編譯和運行
```bash
# 編譯專案
npm run build

# 作為 MCP 伺服器運行 (stdio 模式)
./build/index.js
```

### 程式化使用 (測試)
```bash
# 運行測試腳本
node build/test.js
```

## 📊 MCP 工具詳情

### 1. generate_chart

生成圖表並保存到檔案系統。

**參數**:
- `type`: 圖表類型 (`line`, `bar`, `pie`, `scatter`, `area` 等)
- `data`: 圖表數據陣列
- `config`: 可選配置 (標題、尺寸等)
- `outputPath`: 可選輸出路徑 (預設: `./charts/`)
- `filename`: 可選檔名 (預設: 自動生成)
- `format`: 可選格式 (`png`, `svg`, `jpeg`，預設: `png`)

**返回**:
```json
{
  "success": true,
  "filePath": "charts/chart-line-2025-08-04T01-44-11-267Z.png",
  "message": "Chart generated successfully: line",
  "chartInfo": {
    "type": "line",
    "dataPoints": 5,
    "fileSize": "99.22 KB"
  }
}
```

### 2. get_supported_charts

獲取支援的圖表類型列表及其說明。

**參數**: 無

**返回**:
```json
{
  "supportedCharts": [
    {
      "type": "line",
      "name": "折線圖",
      "description": "用於展示數據隨時間或其他連續變量的變化趨勢",
      "useCases": ["時間序列分析", "趨勢展示", "數據對比"],
      "requiredDataStructure": "Array of objects with x and y values",
      "example": [{"time": 2020, "value": 100}, {"time": 2021, "value": 120}]
    }
  ],
  "totalCount": 5
}
```

## 📝 使用範例

### 生成折線圖
```typescript
{
  "type": "line",
  "data": [
    { "time": 2018, "value": 91.9 },
    { "time": 2019, "value": 99.1 },
    { "time": 2020, "value": 101.6 },
    { "time": 2021, "value": 114.4 },
    { "time": 2022, "value": 121 }
  ],
  "config": {
    "title": "年度成長趨勢",
    "width": 800,
    "height": 600
  }
}
```

### 生成柱狀圖
```typescript
{
  "type": "bar",
  "data": [
    { "category": "產品A", "value": 100 },
    { "category": "產品B", "value": 80 },
    { "category": "產品C", "value": 120 }
  ],
  "config": {
    "title": "產品銷售比較"
  }
}
```

## 🔧 技術細節

### 架構
- **MCP 協議**: 使用 `@modelcontextprotocol/sdk`
- **圖表引擎**: `@antv/gpt-vis-ssr`
- **驗證**: Zod
- **語言**: TypeScript
- **模組系統**: ES2022 + Node16

### 檔案結構
```
src/
├── index.ts              # MCP 伺服器主程式
├── services/
│   ├── chart-service.ts  # 圖表生成服務
│   └── file-service.ts   # 檔案管理服務
├── tools/
│   ├── chart-generator.ts # 圖表生成工具
│   └── chart-info.ts     # 圖表信息工具
├── types/
│   └── chart-types.ts    # 型別定義
└── utils/
    └── validators.ts     # 參數驗證
```

## 🎯 測試結果

✅ **基本功能測試通過**:
- 圖表生成: 成功生成 99.22 KB 的 PNG 圖表
- 檔案管理: 自動創建目錄和唯一檔名
- 型別驗證: Zod 驗證正常工作
- 錯誤處理: 完整的錯誤捕獲和回報

## 🔄 下一階段規劃

### Phase 2: 增強功能
- [ ] 數據分析工具 (`analyze_data`)
- [ ] 更多圖表類型支援
- [ ] 進階配置選項
- [ ] 更完善的錯誤處理

### Phase 3: 完善
- [ ] 效能優化
- [ ] 單元測試
- [ ] 文檔完善
- [ ] 部署指南

## 🎉 總結

Phase 1 的 MVP 版本已經成功實現！Chart MCP Server 現在可以：

1. **接收 LLM 的圖表生成請求**
2. **使用 @antv/gpt-vis-ssr 生成高品質圖表**
3. **自動管理檔案輸出**
4. **提供圖表類型信息**
5. **穩定運行作為 MCP 工具提供者**

這個基礎版本為後續的功能擴展奠定了堅實的基礎！🚀
