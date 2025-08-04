import { z } from "zod";
import { ChartService } from '../services/chart-service.js';
import { generateChartSchema } from '../utils/validators.js';
import { GenerateChartResult } from '../types/chart-types.js';

export class ChartGeneratorTool {
    private chartService: ChartService;

    constructor() {
        this.chartService = new ChartService();
    }

    /**
     * MCP 工具定義
     */
    static getToolDefinition() {
        return {
            name: "generate_chart",
            description: "Generate a chart from data using @antv/gpt-vis-ssr and save it to file system",
            inputSchema: generateChartSchema,
        };
    }

    /**
     * 執行圖表生成
     */
    async execute(params: z.infer<typeof generateChartSchema>): Promise<GenerateChartResult> {
        try {
            // 驗證參數已在 MCP 層面完成，這裡直接使用
            return await this.chartService.generateChart(params);
        } catch (error) {
            const errorMessage = error instanceof Error ? error.message : 'Unknown error';
            return {
                success: false,
                filePath: '',
                message: `Tool execution failed: ${errorMessage}`,
                chartInfo: {
                    type: params.type,
                    dataPoints: 0,
                    fileSize: '0 B',
                },
            };
        }
    }
}
