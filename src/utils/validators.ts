import { z } from "zod";

// Zod 驗證 schema
export const generateChartSchema = z.object({
    type: z.enum(['line', 'bar', 'pie', 'scatter', 'area', 'column', 'donut', 'histogram', 'box', 'heatmap']),
    data: z.array(z.record(z.any())).min(1, "Data array cannot be empty"),
    config: z.object({
        title: z.string().optional(),
        width: z.number().min(100).max(4000).optional(),
        height: z.number().min(100).max(4000).optional(),
        theme: z.string().optional(),
        colors: z.array(z.string()).optional(),
        xAxis: z.object({
            title: z.string().optional(),
            type: z.enum(['linear', 'time', 'category']).optional(),
        }).optional(),
        yAxis: z.object({
            title: z.string().optional(),
            min: z.number().optional(),
            max: z.number().optional(),
        }).optional(),
        legend: z.object({
            show: z.boolean().optional(),
            position: z.enum(['top', 'bottom', 'left', 'right']).optional(),
        }).optional(),
    }).optional(),
    outputPath: z.string().optional(),
    filename: z.string().optional(),
    format: z.enum(['png', 'svg', 'jpeg']).optional(),
});

export const analyzeDataSchema = z.object({
    data: z.array(z.any()).min(1, "Data array cannot be empty"),
});

export type GenerateChartInput = z.infer<typeof generateChartSchema>;
export type AnalyzeDataInput = z.infer<typeof analyzeDataSchema>;
