# Phase 1: 圖表生成核心功能 - 執行策略

## 執行概述

第一階段目標是實現基本的線圖生成功能，建立穩固的基礎架構，為第二階段的 MCP 整合做準備。採用漸進式開發策略，從最小可行產品 (MVP) 開始，逐步完善功能。

## 開發里程碑

### 🎯 **Milestone 1: 基礎環境搭建** (1-2 天)

#### 目標
- 設定開發環境和專案結構
- 安裝核心依賴套件
- 建立基本的構建和測試流程

#### 任務清單
- [ ] **更新 package.json 依賴**
  ```json
  {
    "dependencies": {
      "@modelcontextprotocol/sdk": "^1.17.1",
      "chart.js": "^4.4.0",
      "canvas": "^2.11.2",
      "sharp": "^0.33.0",
      "dayjs": "^1.11.10",
      "zod": "^3.25.76"
    },
    "devDependencies": {
      "@types/node": "^24.1.0",
      "typescript": "^5.9.2",
      "jest": "^29.7.0",
      "@types/jest": "^29.5.12",
      "ts-jest": "^29.1.2"
    }
  }
  ```

- [ ] **建立基礎目錄結構**
  ```
  src/
  ├── charts/
  ├── data/
  ├── utils/
  ├── config/
  └── index.ts
  ```

- [ ] **設定 Jest 測試環境**
  - 建立 `jest.config.js`
  - 設定 TypeScript 測試支援
  - 建立 `tests/` 目錄結構

- [ ] **建立 output 目錄**
  - 自動建立 `output/charts/` 目錄
  - 設定 .gitignore 忽略生成檔案

#### 驗收標準
- ✅ 所有依賴正確安裝
- ✅ TypeScript 編譯無錯誤
- ✅ Jest 測試框架運行正常
- ✅ 基本目錄結構建立完成

---

### 🎯 **Milestone 2: 數據處理層實作** (2-3 天)

#### 目標
- 實作 JSON 數據驗證和處理
- 建立型別定義系統
- 實現基本的數據清理功能

#### 任務清單

##### 2.1 型別定義 (`src/data/types.ts`)
- [ ] **定義核心數據結構**
  ```typescript
  interface ChartData {
    datasets: Array<{
      label: string;
      data: Array<{x: number | string | Date, y: number}>;
      borderColor?: string;
      backgroundColor?: string;
    }>;
  }
  
  interface ChartConfig {
    title?: string;
    width: number;
    height: number;
    // ... 其他配置
  }
  
  type OutputFormat = 'png' | 'svg' | 'jpeg';
  ```

##### 2.2 數據驗證器 (`src/data/validator.ts`)
- [ ] **使用 Zod 建立驗證 Schema**
  ```typescript
  const ChartDataSchema = z.object({
    datasets: z.array(z.object({
      label: z.string(),
      data: z.array(z.object({
        x: z.union([z.number(), z.string(), z.date()]),
        y: z.number()
      }))
    }))
  });
  ```

- [ ] **實作 DataValidator 類別**
  - 數據格式驗證
  - 錯誤訊息處理
  - 型別安全轉換

##### 2.3 數據處理器 (`src/data/processor.ts`)
- [ ] **實作 DataProcessor 類別**
  - 數據清理 (移除 null/undefined)
  - 基本排序功能
  - 數據範圍檢查

#### 驗收標準
- ✅ 所有型別定義完整且無錯誤
- ✅ 數據驗證功能正常運作
- ✅ 數據處理器通過單元測試
- ✅ 錯誤處理機制完善

---

### 🎯 **Milestone 3: 圖表渲染引擎** (3-4 天)

#### 目標
- 整合 Chart.js 和 Canvas
- 實作線圖生成功能
- 建立主題系統

#### 任務清單

##### 3.1 基礎渲染器 (`src/charts/renderer.ts`)
- [ ] **CanvasChartRenderer 類別**
  ```typescript
  class CanvasChartRenderer {
    async render(config: ChartConfig, data: ChartData): Promise<Buffer>
    private createCanvas(width: number, height: number): Canvas
    private setupChartJs(canvas: Canvas): Chart
  }
  ```

- [ ] **Chart.js 配置轉換**
  - 將自定義 ChartConfig 轉換為 Chart.js 配置
  - 處理顏色、字體、軸設定
  - 支援不同輸出格式

##### 3.2 線圖實作 (`src/charts/line-chart.ts`)
- [ ] **LineChart 類別**
  ```typescript
  class LineChart {
    constructor(config: ChartConfig, theme?: ChartTheme)
    async generate(data: ChartData): Promise<ChartResult>
    private validateConfig(config: ChartConfig): ChartConfig
  }
  ```

- [ ] **圖表功能實作**
  - 基本線圖繪製
  - 多線支援
  - 時間序列數據處理
  - 數據點標記

##### 3.3 主題系統 (`src/charts/themes.ts`)
- [ ] **ThemeManager 類別**
  ```typescript
  class ThemeManager {
    static getTheme(id: string): ChartTheme
    static getDefault(): ChartTheme
    static listThemes(): ChartTheme[]
  }
  ```

- [ ] **預設主題定義**
  - Default Theme (白色背景)
  - Dark Theme (深色背景)
  - 至少 3 種色彩方案

#### 驗收標準
- ✅ 能夠生成基本線圖
- ✅ 支援 PNG 格式輸出
- ✅ 主題系統運作正常
- ✅ 圖表品質符合預期

---

### 🎯 **Milestone 4: 檔案系統和工具層** (1-2 天)

#### 目標
- 實作檔案儲存和管理
- 建立日誌系統
- 完善錯誤處理

#### 任務清單

##### 4.1 檔案處理器 (`src/utils/file-helper.ts`)
- [ ] **FileHelper 類別**
  ```typescript
  class FileHelper {
    constructor(outputDir: string)
    async saveChart(buffer: Buffer, format: OutputFormat): Promise<string>
    async cleanOldFiles(maxAge: number): Promise<void>
    private generateFilename(format: OutputFormat): string
  }
  ```

- [ ] **檔案管理功能**
  - 自動建立輸出目錄
  - 唯一檔名生成 (timestamp + hash)
  - 舊檔案清理機制

##### 4.2 日誌系統 (`src/utils/logger.ts`)
- [ ] **Logger 類別**
  ```typescript
  class Logger {
    error(message: string, error?: Error): void
    warn(message: string): void
    info(message: string): void
    debug(message: string, data?: any): void
  }
  ```

##### 4.3 配置管理 (`src/config/chart-config.ts`)
- [ ] **預設配置定義**
  - 預設圖表尺寸
  - 預設樣式設定
  - 輸出格式設定

#### 驗收標準
- ✅ 檔案儲存功能正常
- ✅ 日誌輸出清晰可讀
- ✅ 配置系統彈性可調
- ✅ 錯誤處理完善

---

### 🎯 **Milestone 5: MCP Server 整合** (2-3 天)

#### 目標
- 更新 src/index.ts 實作 MCP 工具
- 整合所有模組
- 完成端到端功能

#### 任務清單

##### 5.1 MCP 工具實作 (`src/index.ts`)
- [ ] **更新 MCP Server 設定**
  ```typescript
  const server = new McpServer({
    name: "chart-mcp-server",
    version: "1.0.0",
    capabilities: {
      tools: {}
    }
  });
  ```

- [ ] **generate_chart 工具**
  ```typescript
  server.tool(
    "generate_chart",
    "Generate line chart from data",
    {
      data: z.object({...}),
      config: z.object({...}).optional(),
      outputFormat: z.enum(['png', 'svg', 'jpeg']).optional()
    },
    async (params) => {
      // 整合所有模組生成圖表
    }
  );
  ```

- [ ] **analyze_data 工具 (簡化版)**
  ```typescript
  server.tool(
    "analyze_data", 
    "Analyze data and suggest chart configuration",
    { data: z.array(z.any()) },
    async (params) => {
      // 基本數據分析和建議
    }
  );
  ```

##### 5.2 模組整合
- [ ] **建立主要工作流程**
  1. 接收 MCP 請求
  2. 驗證輸入數據
  3. 處理數據
  4. 生成圖表
  5. 儲存檔案
  6. 回傳結果

- [ ] **錯誤處理整合**
  - 統一錯誤格式
  - MCP 錯誤回應
  - 日誌記錄

#### 驗收標準
- ✅ MCP Server 正常啟動
- ✅ generate_chart 工具可用
- ✅ 端到端流程運作
- ✅ 錯誤處理完善

---

### 🎯 **Milestone 6: 測試和文件** (2-3 天)

#### 目標
- 完善測試覆蓋率
- 撰寫使用文件和範例
- 優化效能和穩定性

#### 任務清單

##### 6.1 單元測試
- [ ] **圖表生成測試** (`tests/charts/`)
  - LineChart 類別測試
  - Renderer 功能測試
  - 主題系統測試

- [ ] **數據處理測試** (`tests/data/`)
  - DataProcessor 測試
  - DataValidator 測試
  - 邊界情況測試

- [ ] **工具模組測試** (`tests/utils/`)
  - FileHelper 測試
  - Logger 測試

##### 6.2 整合測試
- [ ] **端到端測試** (`tests/integration/`)
  - MCP 工具調用測試
  - 完整工作流程測試
  - 錯誤情況測試

##### 6.3 範例和文件
- [ ] **建立範例數據** (`examples/`)
  ```json
  // sample-data.json
  {
    "datasets": [{
      "label": "Sales",
      "data": [
        {"x": "2024-01", "y": 100},
        {"x": "2024-02", "y": 150}
      ]
    }]
  }
  ```

- [ ] **使用說明** (`examples/basic-usage.md`)
  - 基本使用方法
  - 配置選項說明
  - 常見問題解答

#### 驗收標準
- ✅ 測試覆蓋率 > 80%
- ✅ 所有測試通過
- ✅ 文件完整清楚
- ✅ 範例可正常執行

---

## 實作優先順序

### 🔥 **高優先級** (必須完成)
1. **數據驗證和處理** - 確保輸入數據的正確性
2. **基本線圖生成** - 核心功能實現
3. **PNG 輸出支援** - 最常用的輸出格式
4. **MCP 工具整合** - 與外部系統的接口

### 🟡 **中優先級** (盡量完成)
1. **主題系統** - 提升圖表美觀度
2. **SVG 輸出支援** - 向量圖格式
3. **檔案管理系統** - 自動化檔案處理
4. **錯誤處理完善** - 提升系統穩定性

### 🔵 **低優先級** (時間允許時完成)
1. **JPEG 輸出支援** - 額外輸出格式
2. **數據分析工具** - analyze_data 進階功能
3. **效能最佳化** - 記憶體和速度優化
4. **進階圖表配置** - 更多自定義選項

## 開發流程和最佳實務

### 📋 **每日開發流程**
1. **晨間規劃** (15分鐘)
   - 檢視當日任務
   - 確認依賴關係
   - 設定優先順序

2. **編碼實作** (核心時間)
   - 專注單一功能模組
   - 頻繁提交小變更
   - 及時撰寫測試

3. **每日回顧** (15分鐘)
   - 檢查進度
   - 更新任務狀態
   - 記錄問題和解決方案

### 🧪 **測試驅動開發 (TDD)**
1. **紅燈** - 先寫失敗的測試
2. **綠燈** - 實作最小代碼讓測試通過
3. **重構** - 優化代碼品質
4. **重複** - 繼續下一個功能

### 📝 **程式碼品質**
- **TypeScript 嚴格模式** - 確保型別安全
- **清楚的命名** - 函數和變數名稱要有意義
- **適當的註解** - 複雜邏輯需要解釋
- **模組化設計** - 單一職責原則

## 風險管控和應對策略

### ⚠️ **技術風險**

#### Canvas API 整合問題
- **風險**: Node.js Canvas 環境設定複雜
- **應對**: 
  - 先在本機環境驗證
  - 準備 Docker 環境作為備案
  - 研究替代方案 (如 Puppeteer)

#### Chart.js 設定複雜度
- **風險**: Chart.js 配置過於複雜
- **應對**:
  - 從最簡單的配置開始
  - 逐步增加功能
  - 建立配置模板

#### 記憶體使用問題
- **風險**: 大型圖表消耗過多記憶體
- **應對**:
  - 設定記憶體限制
  - 實作記憶體監控
  - 及時清理暫存數據

### ⏰ **時程風險**

#### 依賴套件問題
- **風險**: 第三方套件版本不相容
- **應對**:
  - 鎖定套件版本
  - 準備降版本方案
  - 定期更新但謹慎測試

#### 功能範圍膨脹
- **風險**: 需求不斷增加導致延期
- **應對**:
  - 堅持 MVP 原則
  - 功能優先級排序
  - 定期與需求方確認

## 成功指標

### 📊 **量化指標**
- [ ] **功能完整度**: 實作 80% 的核心功能
- [ ] **測試覆蓋率**: 單元測試覆蓋率 > 80%
- [ ] **效能表現**: 圖表生成時間 < 5 秒
- [ ] **錯誤率**: 系統錯誤率 < 5%

### 🎯 **質化指標**
- [ ] **程式碼品質**: TypeScript 無編譯錯誤
- [ ] **文件完整度**: 所有 API 都有文件說明
- [ ] **使用便利性**: 能夠通過簡單的 JSON 生成圖表
- [ ] **擴展性**: 易於添加新的圖表類型和功能

## 下一階段準備

### 🚀 **Phase 2 準備工作**
1. **架構調整評估** - 檢視是否需要重構以支援更多功能
2. **效能基準測試** - 建立效能基準供第二階段優化參考
3. **用戶反饋收集** - 收集第一階段的使用體驗
4. **技術債務整理** - 列出需要在第二階段解決的技術問題

### 📚 **學習和研究**
1. **Azure 整合方案** - 研究不同 Azure 服務的整合方式
2. **進階圖表功能** - 調研其他圖表類型的實作需求
3. **效能最佳化** - 學習 Node.js 效能調優技術
4. **部署策略** - 準備容器化和雲端部署方案

---

*此執行策略將根據實際開發進度和遇到的問題持續調整和優化*
