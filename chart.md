# Chart MCP Server 使用指南

本 MCP Server 基於 @antv/gpt-vis-ssr 提供圖表生成服務。經過完整測試，目前支援 8 種穩定可靠的圖表類型。

## 🎯 為 AI Agent 設計的使用指南

### 重要提醒
- 僅支援以下 8 種圖表類型，其他類型將失敗
- 每種圖表都有專門的工具，使用對應的工具名稱
- 數據格式必須嚴格遵循下述規範

## 📊 支援的圖表類型與工具

| 工具名稱 | 圖表類型 | 中文名稱 | 適用場景 | 狀態 |
|---------|---------|---------|----------|------|
| `generate_line_chart` | `line` | 折線圖 | 時間序列、趨勢分析 | ✅ 已驗證 |
| `generate_bar_chart` | `bar` | 柱狀圖 | 分類資料比較（橫向） | ✅ 已驗證 |
| `generate_column_chart` | `column` | 直條圖 | 分類資料比較（垂直） | ✅ 已驗證 |
| `generate_pie_chart` | `pie` | 圓餅圖 | 比例、構成分析 | ✅ 已驗證 |
| `generate_area_chart` | `area` | 面積圖 | 累積資料展示 | ✅ 已驗證 |
| `generate_scatter_chart` | `scatter` | 散點圖 | 相關性分析 | ✅ 已驗證 |
| `generate_treemap_chart` | `treemap` | 樹狀圖 | 層級結構數據 | ✅ 已驗證 |
| `generate_word_cloud_chart` | `word-cloud` | 文字雲 | 詞頻分析 | ✅ 已驗證 |

### 通用工具
| 工具名稱 | 說明 |
|---------|------|
| `get_supported_charts` | 獲取所有支援的圖表類型資訊 |

## 🔧 通用配置選項

所有圖表都支援以下配置：

```typescript
{
  // 必需參數
  type: string;           // 圖表類型（見上表）
  data: Array<object>;    // 數據陣列（格式見下方詳細說明）
  
  // 可選參數
  title?: string;         // 圖表標題
  width?: number;         // 圖表寬度 (100-4000，預設 800)
  height?: number;        // 圖表高度 (100-4000，預設 600)
  outputPath?: string;    // 輸出目錄路徑
  filename?: string;      // 輸出檔案名稱
  format?: 'png'|'svg'|'jpeg';  // 輸出格式（預設 png）
}
```

## 📈 各圖表類型詳細格式

> ⚠️ **重要**：請使用對應的專門工具，不要使用通用工具名稱

### 1. 折線圖 (Line Chart) - `generate_line_chart`

**用途**: 展示數據隨時間或其他連續變量的變化趨勢

**數據格式**:
```typescript
Array<{
  x: string | number;  // X軸數值（時間、序號等）
  y: number;           // Y軸數值
  series?: string;     // 系列名稱（多條線時使用）
}>
```

**調用示例**:
```javascript
// 工具名稱：generate_line_chart
{
  type: 'line',
  data: [
    { x: '2020', y: 100 },
    { x: '2021', y: 120 },
    { x: '2022', y: 150 },
    { x: '2023', y: 130 }
  ],
  title: '年度趨勢圖',
  width: 800,
  height: 400
}
```

**多系列示例**:
```javascript
{
  type: 'line',
  data: [
    { x: '2020', y: 100, series: 'A產品' },
    { x: '2020', y: 80, series: 'B產品' },
    { x: '2021', y: 120, series: 'A產品' },
    { x: '2021', y: 90, series: 'B產品' }
  ]
}
```

---

### 2. 柱狀圖 (Bar Chart) - `generate_bar_chart`

**用途**: 橫向比較不同類別的數據

**數據格式**:
```typescript
Array<{
  category: string;    // 類別名稱
  value: number;       // 數值
  series?: string;     // 系列名稱（分組柱狀圖）
}>
```

**調用示例**:
```javascript
// 工具名稱：generate_bar_chart
{
  type: 'bar',
  data: [
    { category: '產品A', value: 150 },
    { category: '產品B', value: 120 },
    { category: '產品C', value: 180 },
    { category: '產品D', value: 90 }
  ],
  title: '產品銷量對比'
}
```

---

### 3. 直條圖 (Column Chart) - `generate_column_chart`

**用途**: 垂直方向比較不同類別的數據

**數據格式**:
```typescript
Array<{
  category: string;    // 類別名稱
  value: number;       // 數值
  series?: string;     // 系列名稱
}>
```

**調用示例**:
```javascript
// 工具名稱：generate_column_chart
{
  type: 'column',
  data: [
    { category: 'Q1', value: 120 },
    { category: 'Q2', value: 150 },
    { category: 'Q3', value: 180 },
    { category: 'Q4', value: 200 }
  ],
  title: '季度報告'
}
```

---

### 4. 圓餅圖 (Pie Chart) - `generate_pie_chart`

**用途**: 展示部分與整體的關係，適合比例分析

**數據格式**:
```typescript
Array<{
  category: string;    // 類別名稱
  value: number;       // 數值
}>
```

**調用示例**:
```javascript
// 工具名稱：generate_pie_chart
{
  type: 'pie',
  data: [
    { category: 'Desktop', value: 60 },
    { category: 'Mobile', value: 30 },
    { category: 'Tablet', value: 10 }
  ],
  title: '設備使用分布'
}
```

---

### 5. 面積圖 (Area Chart) - `generate_area_chart`

**用途**: 展示數據隨時間的累積變化

**數據格式**:
```typescript
Array<{
  x: string | number;  // X軸數值
  y: number;           // Y軸數值
  series?: string;     // 系列名稱
}>
```

**調用示例**:
```javascript
// 工具名稱：generate_area_chart
{
  type: 'area',
  data: [
    { x: '1月', y: 100 },
    { x: '2月', y: 150 },
    { x: '3月', y: 200 },
    { x: '4月', y: 180 }
  ],
  title: '累積增長圖'
}
```

---

### 6. 散點圖 (Scatter Chart) - `generate_scatter_chart`

**用途**: 展示兩個變量之間的相關關係

**數據格式**:
```typescript
Array<{
  x: number;           // X軸數值
  y: number;           // Y軸數值
  series?: string;     // 系列名稱
  size?: number;       // 點的大小
}>
```

**調用示例**:
```javascript
// 工具名稱：generate_scatter_chart
{
  type: 'scatter',
  data: [
    { x: 10, y: 20, size: 5 },
    { x: 15, y: 25, size: 8 },
    { x: 20, y: 30, size: 6 },
    { x: 25, y: 35, size: 10 }
  ],
  title: '相關性分析'
}
```

---

### 7. 樹狀圖 (Treemap) - `generate_treemap_chart`

**用途**: 展示層級結構數據，面積代表數值大小

**數據格式**:
```typescript
Array<{
  name: string;        // 名稱
  value: number;       // 數值
  parent?: string;     // 父級名稱（可選）
}>
```

**調用示例**:
```javascript
// 工具名稱：generate_treemap_chart
{
  type: 'treemap',
  data: [
    { name: '技術部', value: 100 },
    { name: '前端', value: 40, parent: '技術部' },
    { name: '後端', value: 60, parent: '技術部' },
    { name: '業務部', value: 80 },
    { name: '銷售', value: 50, parent: '業務部' },
    { name: '市場', value: 30, parent: '業務部' }
  ],
  title: '部門結構圖'
}
```

---

### 8. 文字雲 (Word Cloud) - `generate_word_cloud_chart`

**用途**: 詞頻分析，文字大小代表重要性

**數據格式**:
```typescript
Array<{
  text: string;        // 文字內容
  value: number;       // 權重值
}>
```

**調用示例**:
```javascript
// 工具名稱：generate_word_cloud_chart
{
  type: 'word-cloud',
  data: [
    { text: 'JavaScript', value: 100 },
    { text: 'TypeScript', value: 80 },
    { text: 'React', value: 90 },
    { text: 'Vue', value: 70 },
    { text: 'Angular', value: 60 }
  ],
  title: '技術詞雲'
}
```

## ✅ 成功案例

以下是經過驗證的實際調用案例：

### 銷售數據折線圖
```javascript
// 使用工具：generate_line_chart
{
  type: 'line',
  data: [
    { x: '1月', y: 1000 },
    { x: '2月', y: 1200 },
    { x: '3月', y: 1100 },
    { x: '4月', y: 1500 }
  ],
  title: '月度銷售趨勢',
  width: 800,
  height: 400
}
```

### 市場份額圓餅圖
```javascript
// 使用工具：generate_pie_chart
{
  type: 'pie',
  data: [
    { category: '產品A', value: 45 },
    { category: '產品B', value: 30 },
    { category: '產品C', value: 25 }
  ],
  title: '產品市場份額'
}
```

### 技術詞頻文字雲
```javascript
// 使用工具：generate_word_cloud_chart
{
  type: 'word-cloud',
  data: [
    { text: 'AI', value: 100 },
    { text: 'Machine Learning', value: 80 },
    { text: 'Deep Learning', value: 70 },
    { text: 'Neural Network', value: 60 }
  ]
}
```

## ❌ 常見錯誤

### 1. 使用不支援的圖表類型
```javascript
// ❌ 錯誤：histogram 不支援
{
  type: 'histogram',  // 會失敗
  data: [...]
}

// ✅ 正確：使用支援的類型
{
  type: 'column',     // 使用直條圖代替
  data: [...]
}
```

### 2. 數據格式錯誤
```javascript
// ❌ 錯誤：圓餅圖使用錯誤的欄位名稱
{
  type: 'pie',
  data: [
    { name: 'A', count: 100 }  // 應該是 category 和 value
  ]
}

// ✅ 正確
{
  type: 'pie',
  data: [
    { category: 'A', value: 100 }
  ]
}
```

### 3. 使用錯誤的工具名稱
```javascript
// ❌ 錯誤：使用通用工具名稱
// 調用 generate_chart

// ✅ 正確：使用專門工具
// 調用 generate_pie_chart
```

## 🚨 重要提醒給 AI Agent

1. **僅支援 8 種圖表類型**：line, bar, column, pie, area, scatter, treemap, word-cloud
2. **使用專門工具**：每種圖表都有對應的 `generate_[type]_chart` 工具
3. **嚴格遵循數據格式**：不同圖表類型要求不同的數據結構
4. **必填參數**：`type` 和 `data` 是必需的
5. **數據驗證**：數據陣列不能為空，數值型態要正確

## 🎯 最佳實踐

### 1. 選擇合適的圖表類型
- **趨勢分析** → 折線圖或面積圖
- **分類比較** → 柱狀圖或直條圖
- **比例分析** → 圓餅圖
- **相關性分析** → 散點圖
- **層級結構** → 樹狀圖
- **詞頻分析** → 文字雲

### 2. 優化視覺效果
- 設定合適的寬高比例
- 使用有意義的標題
- 確保數據點數量適中（建議 < 1000 個）

### 3. 性能考量
- 大數據集請先進行抽樣或分頁
- 圖表尺寸不要超過 4000px
- 複雜圖表可能需要較長處理時間

## 📊 輸出結果

成功生成的圖表會保存為圖片檔案，支援以下格式：
- **PNG**（預設）：適合一般用途
- **SVG**：向量格式，適合縮放
- **JPEG**：壓縮格式，檔案較小

回傳結果包含：
- 圖表檔案路徑
- 生成狀態（成功/失敗）
- 圖表資訊（類型、數據點數、檔案大小）
- 錯誤訊息（如有）

---

## � 相關資源

- [MCP Server 專案](https://github.com/your-org/chart-mcp-server)
- [@antv/gpt-vis-ssr 文檔](https://github.com/antvis/GPT-Vis)
- [AntV 圖表庫](https://antv.vision/)

---

*最後更新：2025年8月21日*
*本文檔基於實際測試結果，確保所有案例都能成功執行*
