import { z } from "zod";

// 基礎配置 shape
const baseConfigShape = {
    title: z.string().optional().describe("圖表標題"),
    width: z.number().min(100).max(4000).optional().describe("圖表寬度"),
    height: z.number().min(100).max(4000).optional().describe("圖表高度"),
    outputPath: z.string().optional().describe("輸出目錄路徑"),
    filename: z.string().optional().describe("輸出檔案名稱"),
    format: z.enum(['png', 'svg', 'jpeg']).optional().describe("輸出格式"),
};

// 折線圖 Schema
export const lineChartShape = {
    type: z.literal('line'),
    data: z.array(z.object({
        x: z.union([z.string(), z.number()]).describe("X軸數值"),
        y: z.number().describe("Y軸數值"),
        series: z.string().optional().describe("系列名稱（多條線時使用）"),
    })).min(1).describe("折線圖資料陣列"),
    ...baseConfigShape,
};

// 柱狀圖 Schema
export const barChartShape = {
    type: z.literal('bar'),
    data: z.array(z.object({
        category: z.string().describe("類別名稱"),
        value: z.number().describe("數值"),
        series: z.string().optional().describe("系列名稱（分組柱狀圖）"),
    })).min(1).describe("柱狀圖資料陣列"),
    ...baseConfigShape,
};

// 直條圖 Schema
export const columnChartShape = {
    type: z.literal('column'),
    data: z.array(z.object({
        category: z.string().describe("類別名稱"),
        value: z.number().describe("數值"),
        series: z.string().optional().describe("系列名稱"),
    })).min(1).describe("直條圖資料陣列"),
    ...baseConfigShape,
};

// 圓餅圖 Schema
export const pieChartShape = {
    type: z.literal('pie'),
    data: z.array(z.object({
        category: z.string().describe("類別名稱"),
        value: z.number().describe("數值"),
    })).min(1).describe("圓餅圖資料陣列"),
    ...baseConfigShape,
};

// 面積圖 Schema
export const areaChartShape = {
    type: z.literal('area'),
    data: z.array(z.object({
        x: z.union([z.string(), z.number()]).describe("X軸數值"),
        y: z.number().describe("Y軸數值"),
        series: z.string().optional().describe("系列名稱"),
    })).min(1).describe("面積圖資料陣列"),
    ...baseConfigShape,
};

// 散點圖 Schema
export const scatterChartShape = {
    type: z.literal('scatter'),
    data: z.array(z.object({
        x: z.number().describe("X軸數值"),
        y: z.number().describe("Y軸數值"),
        series: z.string().optional().describe("系列名稱"),
        size: z.number().optional().describe("點的大小"),
    })).min(1).describe("散點圖資料陣列"),
    ...baseConfigShape,
};



// 樹狀圖 Schema
export const treemapChartShape = {
    type: z.literal('treemap'),
    data: z.array(z.object({
        name: z.string().describe("名稱"),
        value: z.number().describe("數值"),
        parent: z.string().optional().describe("父級名稱"),
    })).min(1).describe("樹狀圖資料陣列"),
    ...baseConfigShape,
};

// 文字雲 Schema
export const wordCloudChartShape = {
    type: z.literal('word-cloud'),
    data: z.array(z.object({
        text: z.string().describe("文字內容"),
        value: z.number().describe("權重數值"),
    })).min(1).describe("文字雲資料陣列"),
    ...baseConfigShape,
};

// 完整的 Zod schemas（用於類型推導）
export const lineChartSchema = z.object(lineChartShape);
export const barChartSchema = z.object(barChartShape);
export const columnChartSchema = z.object(columnChartShape);
export const pieChartSchema = z.object(pieChartShape);
export const areaChartSchema = z.object(areaChartShape);
export const scatterChartSchema = z.object(scatterChartShape);
export const treemapChartSchema = z.object(treemapChartShape);
export const wordCloudChartSchema = z.object(wordCloudChartShape);

// 圖表類型映射
export const chartSchemas = {
    line: lineChartSchema,
    bar: barChartSchema,
    column: columnChartSchema,
    pie: pieChartSchema,
    area: areaChartSchema,
    scatter: scatterChartSchema,
    treemap: treemapChartSchema,
    'word-cloud': wordCloudChartSchema,
} as const;

// 圖表 shape 映射（用於 MCP server 註冊）
export const chartShapes = {
    line: lineChartShape,
    bar: barChartShape,
    column: columnChartShape,
    pie: pieChartShape,
    area: areaChartShape,
    scatter: scatterChartShape,
    treemap: treemapChartShape,
    'word-cloud': wordCloudChartShape,
} as const;

export type ChartType = keyof typeof chartSchemas;
export type ChartSchemaType<T extends ChartType> = z.infer<typeof chartSchemas[T]>;
