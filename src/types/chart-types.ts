// 支援的圖表類型
export type ChartType =
    | 'line'      // 折線圖
    | 'bar'       // 柱狀圖  
    | 'pie'       // 圓餅圖
    | 'scatter'   // 散點圖
    | 'area'      // 面積圖
    | 'column'    // 直條圖
    | 'treemap'   // 樹狀圖
    | 'word-cloud'; // 文字雲

// 輸出格式
export type OutputFormat = 'png' | 'svg' | 'jpeg';

// 圖表數據結構 - 基於 @antv/gpt-vis-ssr 的數據格式
export interface ChartData {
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
}

// MCP 工具參數和返回值
export interface GenerateChartParams {
    type: ChartType;
    data: ChartData;
    config?: ChartConfig;
    outputPath?: string;
    filename?: string;
    format?: OutputFormat;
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

export interface AnalyzeDataParams {
    data: unknown[];
}

export interface AnalyzeDataResult {
    recommendedChart: ChartType;
    confidence: number;
    reasons: string[];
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
    toolInfo?: {
        message: string;
        availableTools: string[];
        advantages: string[];
    };
}

// 預設配置
export const DEFAULT_CONFIG = {
    outputDirectory: './charts/',
    defaultFormat: 'png' as OutputFormat,
    defaultWidth: 800,
    defaultHeight: 600,
    maxDataPoints: 10000,
    allowedFormats: ['png', 'svg', 'jpeg'] as OutputFormat[],
    chartTheme: 'default',
};
