# Chart MCP Server 設計文件

## 專案概述

Chart MCP Server 是一個基於 Model Context Protocol (MCP) 的圖表生成服務，提供線圖生成功能。本系統採用模組化設計，支援彈性的數據整合和高品質的圖表輸出。

## 系統架構設計

### 總體架構

```
┌─────────────────────────────────────────────────────────────┐
│                    MCP Client                               │
│                 (Claude, GPT, etc.)                        │
└─────────────────────┬───────────────────────────────────────┘
                      │ MCP Protocol (stdio)
                      │
┌─────────────────────▼───────────────────────────────────────┐
│                Chart MCP Server                             │
│  ┌─────────────────────────────────────────────────────────┐ │
│  │                  src/index.ts                           │ │
│  │               (MCP Server 主程式)                       │ │
│  └─────────────────┬───────────────────────────────────────┘ │
│                    │                                         │
│  ┌─────────────────▼─────────────┬─────────────┬─────────────┐ │
│  │     Chart Generation          │    Data     │   Utils     │ │
│  │                               │ Processing  │             │ │
│  │  • line-chart.ts             │             │             │ │
│  │  • renderer.ts               │ • processor │ • file-     │ │
│  │  • themes.ts                 │ • validator │   helper    │ │
│  │                               │ • types     │ • logger    │ │
│  └───────────────────────────────┴─────────────┴─────────────┘ │
│                    │                                         │
│  ┌─────────────────▼───────────────────────────────────────┐ │
│  │                 Output Layer                            │ │
│  │              (PNG, SVG, JPEG)                          │ │
│  └─────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────┘
                      │
                      ▼
┌─────────────────────────────────────────────────────────────┐
│                File System                                  │
│                ./output/charts/                             │
└─────────────────────────────────────────────────────────────┘
```

### 分層架構

#### 1. MCP 協議層 (`src/index.ts`)
- **職責**: 處理 MCP 協議通訊、工具定義、請求路由
- **核心組件**:
  - McpServer 實例
  - 工具定義 (generate_chart, analyze_data, get_chart_templates)
  - 錯誤處理和日誌記錄

#### 2. 圖表生成層 (`src/charts/`)
- **職責**: 圖表邏輯實現、渲染處理、主題管理
- **核心組件**:
  - LineChart 類別
  - ChartRenderer 介面
  - ThemeManager 配置

#### 3. 數據處理層 (`src/data/`)
- **職責**: 數據驗證、清理、轉換
- **核心組件**:
  - DataProcessor 類別
  - DataValidator 介面
  - TypeScript 類型定義

#### 4. 工具層 (`src/utils/`)
- **職責**: 檔案操作、日誌記錄、配置管理
- **核心組件**:
  - FileHelper 工具類
  - Logger 介面
  - Configuration 管理

## 詳細設計

### 1. MCP Server 主程式 (`src/index.ts`)

```typescript
// 核心類別結構
class ChartMcpServer {
  private server: McpServer;
  private chartGenerator: LineChartGenerator;
  private dataProcessor: DataProcessor;
  
  constructor() {
    this.initializeServer();
    this.registerTools();
  }
  
  private registerTools() {
    // generate_chart 工具
    // analyze_data 工具  
    // get_chart_templates 工具
  }
}
```

#### MCP 工具設計

##### 1. generate_chart 工具
```typescript
interface GenerateChartParams {
  data: ChartData;           // JSON 格式的圖表數據
  config?: ChartConfig;      // 可選的圖表配置
  outputFormat?: OutputFormat; // 輸出格式 (png, svg, jpeg)
  outputPath?: string;       // 可選的輸出路徑
}

interface GenerateChartResponse {
  success: boolean;
  filePath?: string;         // 生成的檔案路徑
  base64?: string;          // 可選的 base64 編碼
  metadata: {
    width: number;
    height: number;
    format: string;
    fileSize: number;
  };
}
```

##### 2. analyze_data 工具
```typescript
interface AnalyzeDataParams {
  data: unknown[];          // 待分析的數據
}

interface AnalyzeDataResponse {
  dataType: 'time-series' | 'numerical' | 'categorical';
  recommendedChart: 'line' | 'bar' | 'pie';
  dataQuality: {
    completeness: number;    // 數據完整度 (0-1)
    validity: number;        // 數據有效性 (0-1)
    suggestions: string[];   // 改善建議
  };
  sampleConfig: ChartConfig; // 建議的圖表配置
}
```

##### 3. get_chart_templates 工具
```typescript
interface GetTemplatesParams {
  category?: 'business' | 'scientific' | 'general';
}

interface ChartTemplate {
  id: string;
  name: string;
  description: string;
  config: ChartConfig;
  preview?: string;         // 預覽圖片路徑
}
```

### 2. 圖表生成模組 (`src/charts/`)

#### LineChart 類別設計
```typescript
class LineChart {
  private config: ChartConfig;
  private theme: ChartTheme;
  
  constructor(config: ChartConfig, theme?: ChartTheme) {
    this.config = this.validateConfig(config);
    this.theme = theme || ThemeManager.getDefault();
  }
  
  public generate(data: ChartData): Promise<ChartResult> {
    // 1. 數據驗證
    // 2. Chart.js 配置生成
    // 3. Canvas 渲染
    // 4. 圖片輸出
  }
  
  private validateConfig(config: ChartConfig): ChartConfig {
    // 使用 Zod 驗證配置
  }
}
```

#### 圖表配置介面
```typescript
interface ChartConfig {
  title?: string;
  subtitle?: string;
  width: number;
  height: number;
  
  // 軸設定
  xAxis: {
    title?: string;
    type: 'linear' | 'time' | 'category';
    showGrid: boolean;
    format?: string;
  };
  
  yAxis: {
    title?: string;
    showGrid: boolean;
    min?: number;
    max?: number;
    format?: string;
  };
  
  // 圖例設定
  legend: {
    show: boolean;
    position: 'top' | 'bottom' | 'left' | 'right';
  };
  
  // 樣式設定
  style: {
    theme: string;
    colors: string[];
    backgroundColor: string;
    fontFamily: string;
    fontSize: number;
  };
  
  // 線圖特定設定
  line: {
    smooth: boolean;
    showPoints: boolean;
    pointRadius: number;
    lineWidth: number;
    fill: boolean;
  };
}

interface ChartData {
  datasets: Array<{
    label: string;
    data: Array<{x: number | string | Date, y: number}>;
    borderColor?: string;
    backgroundColor?: string;
  }>;
}
```

#### 渲染器設計
```typescript
interface ChartRenderer {
  render(config: ChartConfig, data: ChartData): Promise<Buffer>;
  getSupportedFormats(): OutputFormat[];
}

class CanvasChartRenderer implements ChartRenderer {
  private chart: Chart;
  private canvas: Canvas;
  
  public async render(config: ChartConfig, data: ChartData): Promise<Buffer> {
    // 1. 創建 Canvas 實例
    // 2. 設定 Chart.js 配置
    // 3. 渲染圖表
    // 4. 輸出為 Buffer
  }
  
  private createChartJsConfig(config: ChartConfig, data: ChartData) {
    // 將自定義配置轉換為 Chart.js 配置
  }
}
```

### 3. 數據處理模組 (`src/data/`)

#### 數據處理器設計
```typescript
class DataProcessor {
  public process(rawData: unknown): ProcessedData {
    const validatedData = this.validate(rawData);
    const cleanedData = this.clean(validatedData);
    const transformedData = this.transform(cleanedData);
    return transformedData;
  }
  
  private validate(data: unknown): ValidatedData {
    // 使用 Zod 進行數據驗證
  }
  
  private clean(data: ValidatedData): CleanedData {
    // 移除空值、異常值
    // 數據類型標準化
  }
  
  private transform(data: CleanedData): ProcessedData {
    // 排序、分組、聚合
    // 格式轉換
  }
}
```

#### 數據驗證器
```typescript
import { z } from 'zod';

const ChartDataSchema = z.object({
  datasets: z.array(z.object({
    label: z.string(),
    data: z.array(z.object({
      x: z.union([z.number(), z.string(), z.date()]),
      y: z.number()
    }))
  }))
});

class DataValidator {
  public validateChartData(data: unknown): ChartData {
    return ChartDataSchema.parse(data);
  }
  
  public validateConfig(config: unknown): ChartConfig {
    return ChartConfigSchema.parse(config);
  }
}
```

### 4. 工具模組 (`src/utils/`)

#### 檔案處理器
```typescript
class FileHelper {
  private outputDir: string;
  
  constructor(outputDir: string = './output/charts') {
    this.outputDir = outputDir;
    this.ensureDirectoryExists();
  }
  
  public async saveChart(
    buffer: Buffer, 
    format: OutputFormat,
    metadata?: ChartMetadata
  ): Promise<string> {
    const filename = this.generateFilename(format, metadata);
    const filepath = path.join(this.outputDir, filename);
    await fs.writeFile(filepath, buffer);
    return filepath;
  }
  
  public async cleanOldFiles(maxAge: number = 7 * 24 * 60 * 60 * 1000): Promise<void> {
    // 清理超過指定時間的檔案
  }
  
  private generateFilename(format: OutputFormat, metadata?: ChartMetadata): string {
    const timestamp = dayjs().format('YYYYMMDD_HHmmss');
    const hash = this.generateHash(metadata);
    return `${timestamp}_line_${hash}.${format}`;
  }
}
```

#### 日誌記錄器
```typescript
enum LogLevel {
  ERROR = 'error',
  WARN = 'warn', 
  INFO = 'info',
  DEBUG = 'debug'
}

class Logger {
  private level: LogLevel;
  
  constructor(level: LogLevel = LogLevel.INFO) {
    this.level = level;
  }
  
  public error(message: string, error?: Error): void {
    this.log(LogLevel.ERROR, message, error);
  }
  
  public warn(message: string): void {
    this.log(LogLevel.WARN, message);
  }
  
  public info(message: string): void {
    this.log(LogLevel.INFO, message);
  }
  
  public debug(message: string, data?: any): void {
    this.log(LogLevel.DEBUG, message, data);
  }
  
  private log(level: LogLevel, message: string, extra?: any): void {
    if (this.shouldLog(level)) {
      const timestamp = dayjs().format('YYYY-MM-DD HH:mm:ss');
      console.error(`[${timestamp}] [${level.toUpperCase()}] ${message}`);
      if (extra) {
        console.error(extra);
      }
    }
  }
}
```

## 主題系統設計

### 主題配置
```typescript
interface ChartTheme {
  id: string;
  name: string;
  colors: {
    primary: string[];      // 主要顏色序列
    background: string;     // 背景顏色
    text: string;          // 文字顏色
    grid: string;          // 格線顏色
  };
  fonts: {
    family: string;
    sizes: {
      title: number;
      axis: number;
      legend: number;
      tooltip: number;
    };
  };
}

class ThemeManager {
  private static themes: Map<string, ChartTheme> = new Map();
  
  static {
    // 初始化預設主題
    this.registerTheme('default', DefaultTheme);
    this.registerTheme('dark', DarkTheme);
    this.registerTheme('colorful', ColorfulTheme);
    this.registerTheme('minimal', MinimalTheme);
    this.registerTheme('professional', ProfessionalTheme);
  }
  
  public static getTheme(id: string): ChartTheme {
    return this.themes.get(id) || this.getDefault();
  }
  
  public static getDefault(): ChartTheme {
    return this.themes.get('default')!;
  }
  
  public static listThemes(): ChartTheme[] {
    return Array.from(this.themes.values());
  }
}
```

### 預設主題定義
```typescript
const DefaultTheme: ChartTheme = {
  id: 'default',
  name: '預設主題',
  colors: {
    primary: ['#3366CC', '#DC3912', '#FF9900', '#109618', '#990099'],
    background: '#FFFFFF',
    text: '#333333',
    grid: '#E0E0E0'
  },
  fonts: {
    family: 'Arial, sans-serif',
    sizes: {
      title: 16,
      axis: 12,
      legend: 12,
      tooltip: 11
    }
  }
};

const DarkTheme: ChartTheme = {
  id: 'dark',
  name: '深色主題', 
  colors: {
    primary: ['#66B2FF', '#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4'],
    background: '#2D3748',
    text: '#E2E8F0',
    grid: '#4A5568'
  },
  fonts: {
    family: 'Arial, sans-serif',
    sizes: {
      title: 16,
      axis: 12,
      legend: 12,
      tooltip: 11
    }
  }
};
```

## 錯誤處理設計

### 錯誤分類
```typescript
enum ErrorType {
  VALIDATION_ERROR = 'VALIDATION_ERROR',
  DATA_PROCESSING_ERROR = 'DATA_PROCESSING_ERROR', 
  RENDERING_ERROR = 'RENDERING_ERROR',
  FILE_SYSTEM_ERROR = 'FILE_SYSTEM_ERROR',
  CONFIGURATION_ERROR = 'CONFIGURATION_ERROR'
}

class ChartError extends Error {
  public readonly type: ErrorType;
  public readonly code: string;
  public readonly details?: any;
  
  constructor(
    type: ErrorType,
    message: string,
    code: string,
    details?: any
  ) {
    super(message);
    this.type = type;
    this.code = code;
    this.details = details;
    this.name = 'ChartError';
  }
}
```

### 錯誤處理策略
```typescript
class ErrorHandler {
  public static handle(error: Error): McpError {
    if (error instanceof ChartError) {
      return this.handleChartError(error);
    } else if (error instanceof ZodError) {
      return this.handleValidationError(error);
    } else {
      return this.handleUnknownError(error);
    }
  }
  
  private static handleChartError(error: ChartError): McpError {
    const logger = new Logger();
    logger.error(`Chart error: ${error.message}`, error);
    
    return {
      code: error.code,
      message: error.message,
      data: {
        type: error.type,
        details: error.details
      }
    };
  }
}
```

## 測試策略設計

### 單元測試結構
```typescript
// tests/charts/line-chart.test.ts
describe('LineChart', () => {
  describe('generation', () => {
    test('should generate chart with valid data', async () => {
      const chart = new LineChart(defaultConfig);
      const result = await chart.generate(sampleData);
      
      expect(result.success).toBe(true);
      expect(result.buffer).toBeInstanceOf(Buffer);
      expect(result.metadata.width).toBe(800);
      expect(result.metadata.height).toBe(600);
    });
    
    test('should handle invalid data gracefully', async () => {
      const chart = new LineChart(defaultConfig);
      
      await expect(chart.generate(invalidData))
        .rejects.toThrow(ChartError);
    });
  });
});

// tests/data/processor.test.ts  
describe('DataProcessor', () => {
  test('should clean data correctly', () => {
    const processor = new DataProcessor();
    const result = processor.process(dirtyData);
    
    expect(result.datasets[0].data).not.toContain(null);
    expect(result.datasets[0].data.length).toBeGreaterThan(0);
  });
});
```

### 整合測試
```typescript
// tests/integration/mcp-server.test.ts
describe('MCP Server Integration', () => {
  test('should handle generate_chart tool', async () => {
    const request = {
      method: 'tools/call',
      params: {
        name: 'generate_chart',
        arguments: {
          data: sampleChartData,
          config: { width: 800, height: 600 }
        }
      }
    };
    
    const response = await mcpServer.handleRequest(request);
    
    expect(response.content[0].type).toBe('text');
    expect(response.content[0].text).toContain('Chart generated successfully');
  });
});
```

---

*本設計文件會隨著實作進展持續更新和細化*
