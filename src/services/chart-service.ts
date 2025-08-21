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
            // 1. 轉換數據格式以符合 @antv/gpt-vis 要求
            const transformedData = this.transformDataFormat(params.data, params.type);

            // 2. 構建 @antv/gpt-vis-ssr 選項
            const options = {
                type: params.type,
                data: transformedData,
                ...this.buildChartOptions(params),
            };

            // 3. 調用 render() 生成圖表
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
     * 轉換數據格式以符合 @antv/gpt-vis 規範
     */
    private transformDataFormat(data: any, chartType: ChartType): any {
        if (!Array.isArray(data)) {
            return data;
        }

        switch (chartType) {
            case 'line':
            case 'area':
                // 折線圖和面積圖需要 time/value 格式
                return data.map(item => {
                    if (item.x !== undefined && item.y !== undefined) {
                        return {
                            time: item.x,
                            value: item.y,
                            ...(item.series && { group: item.series })
                        };
                    }
                    return item;
                });

            case 'bar':
            case 'column':
                // 柱狀圖需要 category/value 格式
                return data.map(item => {
                    if (item.category !== undefined && item.value !== undefined) {
                        return {
                            category: item.category,
                            value: item.value,
                            ...(item.series && { group: item.series })
                        };
                    }
                    return item;
                });

            case 'pie':
                // 圓餅圖需要 category/value 格式
                return data.map(item => {
                    if (item.category !== undefined && item.value !== undefined) {
                        return {
                            category: item.category,
                            value: item.value
                        };
                    }
                    return item;
                });

            case 'scatter':
                // 散點圖保持 x/y 格式
                return data.map(item => {
                    if (item.x !== undefined && item.y !== undefined) {
                        return {
                            x: item.x,
                            y: item.y,
                            ...(item.series && { group: item.series }),
                            ...(item.size && { size: item.size })
                        };
                    }
                    return item;
                });

            case 'treemap':
                // 樹狀圖需要 name/value 格式
                return data.map(item => {
                    if (item.name !== undefined && item.value !== undefined) {
                        return {
                            name: item.name,
                            value: item.value,
                            ...(item.parent && { parent: item.parent })
                        };
                    }
                    return item;
                });

            case 'word-cloud':
                // 文字雲需要 text/value 格式
                return data.map(item => {
                    if (item.text !== undefined && item.value !== undefined) {
                        return {
                            text: item.text,
                            value: item.value
                        };
                    }
                    return item;
                });

            default:
                return data;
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
                example: [{ x: 2020, y: 100 }, { x: 2021, y: 120 }],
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
                type: 'column',
                name: '直條圖',
                description: '用於比較不同類別的數據（垂直排列）',
                useCases: ['分類數據比較', '數據對比', '統計展示'],
                requiredDataStructure: 'Array of objects with category and value',
                example: [{ category: 'A', value: 100 }, { category: 'B', value: 80 }],
            },
            {
                type: 'pie',
                name: '圓餅圖',
                description: '用於展示部分與整體的關係',
                useCases: ['比例展示', '構成分析', '市場份額'],
                requiredDataStructure: 'Array of objects with category and value',
                example: [{ category: 'A', value: 30 }, { category: 'B', value: 70 }],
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
                example: [{ x: 2020, y: 100 }, { x: 2021, y: 150 }],
            },
            {
                type: 'treemap',
                name: '樹狀圖',
                description: '用於展示層級結構數據，面積大小代表數值大小',
                useCases: ['層級數據展示', '比例分析', '結構化數據'],
                requiredDataStructure: 'Array of objects with name and value',
                example: [{ name: 'A', value: 100 }, { name: 'B', value: 80 }],
            },
            {
                type: 'word-cloud',
                name: '文字雲',
                description: '用於詞頻分析，文字大小代表重要性或出現頻率',
                useCases: ['詞頻分析', '文本分析', '標籤展示'],
                requiredDataStructure: 'Array of objects with text and value',
                example: [{ text: 'JavaScript', value: 100 }, { text: 'Python', value: 80 }],
            },
        ];

        return {
            supportedCharts,
            totalCount: supportedCharts.length,
        };
    }
}
