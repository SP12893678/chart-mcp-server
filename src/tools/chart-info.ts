import { z } from "zod";
import { ChartService } from '../services/chart-service.js';
import { GetChartsResult } from '../types/chart-types.js';

export class ChartInfoTool {
    private chartService: ChartService;

    constructor() {
        this.chartService = new ChartService();
    }

    /**
     * MCP 工具定義
     */
    static getToolDefinition() {
        return {
            name: "get_supported_charts",
            description: "Get list of supported chart types with their descriptions and usage examples",
            inputSchema: z.object({}), // 不需要輸入參數
        };
    }

    /**
     * 執行獲取支援的圖表類型
     */
    async execute(): Promise<GetChartsResult> {
        try {
            return this.chartService.getSupportedCharts();
        } catch (error) {
            const errorMessage = error instanceof Error ? error.message : 'Unknown error';
            return {
                supportedCharts: [],
                totalCount: 0,
            };
        }
    }
}
