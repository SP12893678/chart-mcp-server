# Chart MCP Server 設計文件

## 實作架構

### 實際專案結構
```
chart-mcp-server/
├── src/
│   ├── index.ts           # MCP 伺服器主程式 (需重構)
│   ├── chart.ts           # 現有的圖表範例 (可重用)
│   ├── tools/
│   │   ├── chart-generator.ts # 圖表生成工具
│   │   ├── data-analyzer.ts   # 數據分析工具
│   │   └── chart-info.ts      # 圖表信息工具
│   ├── services/
│   │   ├── chart-service.ts   # 圖表生成服務
│   │   └── file-service.ts    # 檔案管理服務
│   ├── types/
│   │   └── chart-types.ts     # 型別定義
│   └── utils/
│       ├── validators.ts      # 數據驗證
│       └── helpers.ts         # 輔助函數
├── build/                 # TypeScript 編譯輸出
├── charts/               # 圖表輸出目錄 (自動創建)
├── .docs/                # 文檔目錄
│   ├── design.md
│   └── requirements.md
├── package.json          # 需添加 @antv/gpt-vis-ssr
└── tsconfig.json         # ES2022 + Node16 模組
```
```
┌─────────────────────────────────────────────────────────────┐
│                        LLM Client                          │
│                    (Claude, GPT, etc.)                     │
└─────────────────────┬───────────────────────────────────────┘
                      │ MCP Protocol
                      │ (stdio transport)
┌─────────────────────▼───────────────────────────────────────┐
│                Chart MCP Server                             │
│  ┌─────────────────┐  ┌─────────────────┐  ┌──────────────┐ │
│  │   MCP Tools     │  │    Services     │  │   Utils      │ │
│  │                 │  │                 │  │              │ │
│  │ • generate_     │  │ • ChartService  │  │ • Validators │ │
│  │   chart         │  │ • FileService   │  │ • Helpers    │ │
│  │ • analyze_      │  │                 │  │ • Logger     │ │
│  │   data          │  │                 │  │              │ │
│  │ • get_charts    │  │                 │  │              │ │
│  └─────────────────┘  └─────────────────┘  └──────────────┘ │
│                              │                              │
│                              ▼                              │
│                    ┌─────────────────┐                     │
│                    │ @antv/gpt-vis-  │                     │
│                    │      ssr        │                     │
│                    └─────────────────┘                     │
└─────────────────────────────┬───────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                    File System                              │
│                  ./charts/ 目錄                             │
│              生成的圖表檔案 (PNG/SVG)                        │
└─────────────────────────────────────────────────────────────┘
```

## 現有程式碼狀況分析

### 1. 目前已實現
- ✅ **基本 MCP 伺服器框架** (`src/index.ts`) - 需要修改為圖表相關工具
- ✅ **@antv/gpt-vis-ssr 基本使用範例** (`src/chart.ts`) - 可重用其邏輯
- ✅ **TypeScript 配置** (ES2022 + Node16 模組)
- ✅ **專案結構** (src/, build/, .docs/)

### 2. 需要調整
- ❌ **缺少 @antv/gpt-vis-ssr 依賴** - 需安裝
- ❌ **index.ts 是天氣預報範例** - 需重構為圖表 MCP 伺服器
- ❌ **缺少模組化結構** - 需創建 tools/, services/, types/, utils/ 目錄

### 3. 重構計劃
1. **安裝依賴**: `npm install @antv/gpt-vis-ssr`
2. **重構 index.ts**: 從天氣預報改為圖表生成 MCP 伺服器
3. **重用 chart.ts**: 將其邏輯整合到 ChartService 中
4. **創建模組結構**: 按設計文件創建各個模組

## 模組設計

### 1. 主程式 (index.ts)
```typescript
// MCP 伺服器初始化和工具註冊
class ChartMcpServer {
  private server: McpServer;
  private chartService: ChartService;
  private fileService: FileService;

  // 註冊 MCP 工具
  private registerTools() {
    // generate_chart, analyze_data, get_supported_charts
  }
}
```

### 2. MCP 工具層 (tools/)

#### 2.1 圖表生成工具 (chart-generator.ts)
```typescript
export interface GenerateChartParams {
  type: ChartType;           // 圖表類型
  data: ChartData;           // 圖表數據
  config?: ChartConfig;      // 可選配置
  outputPath?: string;       // 輸出路徑
  filename?: string;         // 檔案名稱
  format?: OutputFormat;     // 輸出格式
}

export interface GenerateChartResult {
  success: boolean;
  filePath: string;
  message: string;
  chartInfo: {
    type: string;
    dataPoints: number;
    fileSize: string;
  };
}
```

#### 2.2 數據分析工具 (data-analyzer.ts)
```typescript
export interface AnalyzeDataParams {
  data: unknown[];           // 原始數據
}

export interface AnalyzeDataResult {
  recommendedChart: ChartType;
  confidence: number;        // 推薦信心度 0-1
  reasons: string[];         // 推薦理由
  alternativeCharts: ChartType[];
  dataInsights: {
    rowCount: number;
    columnCount: number;
    dataTypes: Record<string, string>;
    hasTimeData: boolean;
    hasNumericalData: boolean;
    hasCategoricalData: boolean;
  };
}
```

#### 2.3 圖表資訊工具 (chart-info.ts)
```typescript
export interface ChartTypeInfo {
  type: ChartType;
  name: string;
  description: string;
  useCases: string[];
  requiredDataStructure: string;
  example: object;
}

export interface GetChartsResult {
  supportedCharts: ChartTypeInfo[];
  totalCount: number;
}
```

### 3. 服務層 (services/)

#### 3.1 圖表服務 (chart-service.ts)
```typescript
export class ChartService {
  // 使用 @antv/gpt-vis-ssr 生成圖表
  async generateChart(params: GenerateChartParams): Promise<Buffer> {
    // 1. 驗證輸入數據
    // 2. 構建 @antv/gpt-vis-ssr 選項
    // 3. 調用 render() 生成圖表
    // 4. 返回圖表 buffer
  }

  // 分析數據並推薦圖表類型
  async analyzeData(data: unknown[]): Promise<AnalyzeDataResult> {
    // 1. 數據結構分析
    // 2. 數據類型檢測
    // 3. 圖表類型推薦邏輯
  }

  // 獲取支援的圖表類型
  getSupportedCharts(): ChartTypeInfo[] {
    // 返回基於 @antv/gpt-vis-ssr 支援的圖表類型
  }
}
```

#### 3.2 檔案服務 (file-service.ts)
```typescript
export class FileService {
  // 保存圖表到檔案系統
  async saveChart(
    buffer: Buffer, 
    outputPath: string, 
    filename: string, 
    format: OutputFormat
  ): Promise<string> {
    // 1. 確保輸出目錄存在
    // 2. 生成唯一檔案名稱
    // 3. 保存檔案
    // 4. 返回完整路徑
  }

  // 生成檔案名稱
  generateFilename(type: ChartType, format: OutputFormat): string {
    // 格式: chart-{type}-{timestamp}.{format}
  }

  // 確保目錄存在
  async ensureDirectory(path: string): Promise<void> {
    // mkdir -p 功能
  }
}
```

### 4. 型別定義 (types/)

#### 4.1 圖表型別 (chart-types.ts)
```typescript
// 支援的圖表類型
export type ChartType = 
  | 'line'      // 折線圖
  | 'bar'       // 柱狀圖  
  | 'pie'       // 圓餅圖
  | 'scatter'   // 散點圖
  | 'area'      // 面積圖
  | 'column'    // 直條圖
  | 'donut'     // 甜甜圈圖
  | 'histogram' // 直方圖
  | 'box'       // 箱線圖
  | 'heatmap';  // 熱力圖

// 輸出格式
export type OutputFormat = 'png' | 'svg' | 'jpeg';

// 圖表數據結構
export interface ChartData {
  // 基於 @antv/gpt-vis-ssr 的數據格式
  [key: string]: any;
}

// 圖表配置
export interface ChartConfig {
  title?: string;
  width?: number;
  height?: number;
  theme?: string;
  colors?: string[];
  xAxis?: {
    title?: string;
    type?: 'linear' | 'time' | 'category';
  };
  yAxis?: {
    title?: string;
    min?: number;
    max?: number;
  };
  legend?: {
    show?: boolean;
    position?: 'top' | 'bottom' | 'left' | 'right';
  };
  // 其他 @antv/gpt-vis-ssr 支援的配置
}
```

### 5. 工具層 (utils/)

#### 5.1 驗證器 (validators.ts)
```typescript
// Zod 驗證 schema
export const generateChartSchema = z.object({
  type: z.enum(['line', 'bar', 'pie', 'scatter', 'area']),
  data: z.array(z.record(z.any())),
  config: z.object({
    title: z.string().optional(),
    width: z.number().min(100).max(4000).optional(),
    height: z.number().min(100).max(4000).optional(),
  }).optional(),
  outputPath: z.string().optional(),
  filename: z.string().optional(),
  format: z.enum(['png', 'svg', 'jpeg']).optional(),
});

export const analyzeDataSchema = z.object({
  data: z.array(z.any()),
});
```

#### 5.2 輔助函數 (helpers.ts)
```typescript
// 數據類型檢測
export function detectDataTypes(data: unknown[]): Record<string, string> {
  // 檢測每個欄位的數據類型
}

// 時間序列檢測
export function hasTimeSeriesData(data: unknown[]): boolean {
  // 檢測是否包含時間序列數據
}

// 數值數據檢測
export function hasNumericalData(data: unknown[]): boolean {
  // 檢測是否包含數值數據
}

// 分類數據檢測
export function hasCategoricalData(data: unknown[]): boolean {
  // 檢測是否包含分類數據
}
```

#### 5.3 日誌工具 (logger.ts)
```typescript
export class Logger {
  static info(message: string, meta?: object): void {
    console.error(`[INFO] ${message}`, meta ? JSON.stringify(meta) : '');
  }

  static error(message: string, error?: Error): void {
    console.error(`[ERROR] ${message}`, error?.stack || '');
  }

  static debug(message: string, meta?: object): void {
    console.error(`[DEBUG] ${message}`, meta ? JSON.stringify(meta) : '');
  }
}
```

## 數據流程

### 1. 圖表生成流程
```
1. LLM 調用 generate_chart 工具
   ↓
2. 參數驗證 (validators.ts)
   ↓
3. ChartService.generateChart()
   ↓
4. 構建 @antv/gpt-vis-ssr 選項
   ↓
5. render() 生成圖表 buffer
   ↓
6. FileService.saveChart()
   ↓
7. 返回檔案路徑和狀態
```

### 2. 數據分析流程
```
1. LLM 調用 analyze_data 工具
   ↓
2. 數據結構分析 (helpers.ts)
   ↓
3. 數據類型檢測
   ↓
4. 圖表類型推薦邏輯
   ↓
5. 返回推薦結果
```

## 錯誤處理策略

### 1. 輸入驗證錯誤
- 使用 Zod 驗證所有輸入參數
- 提供詳細的錯誤信息和建議
- 返回具體的錯誤欄位和原因

### 2. 圖表生成錯誤
- 捕獲 @antv/gpt-vis-ssr 的錯誤
- 提供替代圖表類型建議
- 記錄錯誤日誌供調試

### 3. 檔案系統錯誤
- 權限錯誤處理
- 磁碟空間檢查
- 路徑驗證

## 配置管理

### 實際專案配置
- **專案名稱**: `chart-mcp-server`
- **命令名稱**: `chart` (在 package.json bin 中定義)
- **輸出目錄**: `build/` (TypeScript 編譯輸出)
- **模組系統**: ES2022 + Node16
- **圖表輸出**: `./charts/` (建議)

### 預設配置
```typescript
export const DEFAULT_CONFIG = {
  outputDirectory: './charts/',
  defaultFormat: 'png' as OutputFormat,
  defaultWidth: 800,
  defaultHeight: 600,
  maxDataPoints: 10000,
  allowedFormats: ['png', 'svg', 'jpeg'] as OutputFormat[],
  chartTheme: 'default',
};
```

### MCP 伺服器配置
```typescript
// 基於現有 index.ts 結構
const server = new McpServer({
  name: "chart-mcp-server",  // 更新伺服器名稱
  version: "1.0.0",
  capabilities: {
    resources: {},
    tools: {},  // 將註冊圖表相關工具
  },
});
```

## 效能考慮

### 1. 記憶體管理
- 及時釋放圖表 buffer
- 限制同時處理的圖表數量
- 大數據集分批處理

### 2. 檔案管理
- 自動清理舊檔案 (可選功能)
- 壓縮輸出檔案
- 異步檔案操作

### 3. 快取策略
- 相同數據和配置的圖表快取 (未來版本)
- 分析結果快取

## 測試策略

### 1. 單元測試
- 每個服務類的方法測試
- 工具函數測試
- 驗證器測試

### 2. 整合測試
- MCP 工具端到端測試
- 檔案輸出測試
- 錯誤處理測試

### 3. 效能測試
- 大數據集處理測試
- 記憶體洩漏測試
- 並發處理測試

## 部署考慮

### 1. 環境要求
- Node.js >= 18
- 足夠的檔案系統權限
- 記憶體要求 (根據圖表大小)

### 2. MCP 整合
- 正確的 stdio 設置
- 錯誤輸出重定向
- 進程生命週期管理

## 未來擴展點

### 1. 新圖表類型
- 模組化的圖表類型註冊
- 插件架構支援

### 2. 數據源整合
- 直接從資料庫讀取
- API 數據源支援
- 即時數據流處理

### 3. 高級功能
- 動畫圖表支援
- 互動式圖表
- 多頁面報告生成

這個設計確保了系統的簡潔性、可維護性和擴展性，同時充分利用 `@antv/gpt-vis-ssr` 的能力。

## 立即行動項目

### Phase 1: 基礎設置 (優先)
1. **安裝缺失依賴**:
   ```bash
   npm install @antv/gpt-vis-ssr
   ```

2. **重構 index.ts**:
   - 將伺服器名稱從 "weather" 改為 "chart-mcp-server"
   - 移除天氣預報工具
   - 添加基本的圖表生成工具

3. **創建基本目錄結構**:
   ```bash
   mkdir -p src/tools src/services src/types src/utils
   mkdir -p charts  # 圖表輸出目錄
   ```

4. **重用現有 chart.ts**:
   - 將 chart.ts 的邏輯整合到 ChartService 中
   - 保留現有的 @antv/gpt-vis-ssr 使用模式

### Phase 2: 核心功能實現
1. **實現 ChartService** (基於現有 chart.ts)
2. **創建第一個 MCP 工具**: `generate_chart`
3. **基本的檔案管理功能**
4. **型別定義和驗證**

### Phase 3: 增強功能
1. **數據分析工具**
2. **更多圖表類型**
3. **錯誤處理改善**
4. **測試和文檔**

這個調整後的設計更貼近實際專案狀況，可以漸進式地實現功能。
