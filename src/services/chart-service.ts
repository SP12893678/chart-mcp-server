import { render } from '@antv/gpt-vis-ssr';
import {
    GenerateChartParams,
    GenerateChartResult,
    ChartType,
    DEFAULT_CONFIG,
    ChartTypeInfo,
    GetChartsResult
} from '../types/chart-types.js';
import { FileService } from './file-service.js';

export class ChartService {
    private fileService: FileService;

    constructor() {
        this.fileService = new FileService();
    }

    /**
     * 使用 @antv/gpt-vis-ssr 生成圖表
     */
    async generateChart(params: GenerateChartParams): Promise<GenerateChartResult> {
        try {
            // 1. 構建 @antv/gpt-vis-ssr 選項
            const options = {
                type: params.type,
                data: params.data,
                ...this.buildChartOptions(params),
            };

            // 2. 調用 render() 生成圖表
            const vis = await render(options);
            const buffer = vis.toBuffer();

            // 3. 保存檔案
            const outputPath = params.outputPath || DEFAULT_CONFIG.outputDirectory;
            const format = params.format || DEFAULT_CONFIG.defaultFormat;
            const filePath = await this.fileService.saveChart(
                buffer,
                outputPath,
                params.filename,
                format,
                params.type
            );

            // 4. 獲取檔案信息
            const fileSize = await this.fileService.getFileSize(filePath);
            const dataPoints = Array.isArray(params.data) ? params.data.length : 0;

            return {
                success: true,
                filePath,
                message: `Chart generated successfully: ${params.type}`,
                chartInfo: {
                    type: params.type,
                    dataPoints,
                    fileSize,
                },
            };
        } catch (error) {
            const errorMessage = error instanceof Error ? error.message : 'Unknown error';
            return {
                success: false,
                filePath: '',
                message: `Failed to generate chart: ${errorMessage}`,
                chartInfo: {
                    type: params.type,
                    dataPoints: 0,
                    fileSize: '0 B',
                },
            };
        }
    }

    /**
     * 構建圖表選項
     */
    private buildChartOptions(params: GenerateChartParams): object {
        const options: any = {};

        if (params.config) {
            const { config } = params;

            // 基本配置
            if (config.title) options.title = config.title;
            if (config.width) options.width = config.width;
            if (config.height) options.height = config.height;
            if (config.theme) options.theme = config.theme;
            if (config.colors) options.colors = config.colors;

            // 軸配置
            if (config.xAxis) {
                options.xField = config.xAxis.title;
                // 可以根據需要添加更多軸配置
            }

            if (config.yAxis) {
                options.yField = config.yAxis.title;
                if (config.yAxis.min !== undefined) options.yMin = config.yAxis.min;
                if (config.yAxis.max !== undefined) options.yMax = config.yAxis.max;
            }

            // 圖例配置
            if (config.legend) {
                options.legend = config.legend.show;
                if (config.legend.position) options.legendPosition = config.legend.position;
            }
        }

        return options;
    }

    /**
     * 獲取支援的圖表類型
     */
    getSupportedCharts(): GetChartsResult {
        const supportedCharts: ChartTypeInfo[] = [
            {
                type: 'line',
                name: '折線圖',
                description: '用於展示數據隨時間或其他連續變量的變化趨勢',
                useCases: ['時間序列分析', '趨勢展示', '數據對比'],
                requiredDataStructure: 'Array of objects with x and y values',
                example: [{ time: 2020, value: 100 }, { time: 2021, value: 120 }],
            },
            {
                type: 'bar',
                name: '柱狀圖',
                description: '用於比較不同類別的數據',
                useCases: ['分類數據比較', '排名展示', '數量對比'],
                requiredDataStructure: 'Array of objects with category and value',
                example: [{ category: 'A', value: 100 }, { category: 'B', value: 80 }],
            },
            {
                type: 'pie',
                name: '圓餅圖',
                description: '用於展示部分與整體的關係',
                useCases: ['比例展示', '構成分析', '市場份額'],
                requiredDataStructure: 'Array of objects with name and value',
                example: [{ type: 'A', value: 30 }, { type: 'B', value: 70 }],
            },
            {
                type: 'scatter',
                name: '散點圖',
                description: '用於展示兩個變量之間的相關關係',
                useCases: ['相關性分析', '數據分布', '異常值檢測'],
                requiredDataStructure: 'Array of objects with x and y coordinates',
                example: [{ x: 10, y: 20 }, { x: 15, y: 25 }],
            },
            {
                type: 'area',
                name: '面積圖',
                description: '用於展示數據隨時間的累積變化',
                useCases: ['累積數據展示', '數據堆疊', '趨勢分析'],
                requiredDataStructure: 'Array of objects with x and y values',
                example: [{ time: 2020, value: 100 }, { time: 2021, value: 150 }],
            },
        ];

        return {
            supportedCharts,
            totalCount: supportedCharts.length,
        };
    }
}
