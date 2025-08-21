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
            const result = this.chartService.getSupportedCharts();

            // 添加工具信息說明
            const enhancedResult = {
                ...result,
                toolInfo: {
                    message: "此 MCP 伺服器現在為每種圖表類型提供專門的工具",
                    availableTools: [
                        "generate_line_chart - 生成折線圖",
                        "generate_bar_chart - 生成柱狀圖",
                        "generate_column_chart - 生成直條圖",
                        "generate_pie_chart - 生成圓餅圖",
                        "generate_area_chart - 生成面積圖",
                        "generate_scatter_chart - 生成散點圖",
                        "generate_donut_chart - 生成甜甜圈圖",
                        "generate_histogram_chart - 生成直方圖",
                        "generate_box_chart - 生成箱線圖",
                        "generate_heatmap_chart - 生成熱力圖",
                        "generate_funnel_chart - 生成漏斗圖",
                        "generate_radar_chart - 生成雷達圖",
                        "generate_treemap_chart - 生成樹狀圖",
                        "generate_sankey_chart - 生成桑基圖",
                        "generate_liquid_chart - 生成水波圖",
                        "generate_dual_axes_chart - 生成雙軸圖",
                        "generate_word_cloud_chart - 生成文字雲",
                        "generate_network_graph_chart - 生成網路圖",
                        "generate_mind_map_chart - 生成心智圖",
                        "generate_organization_chart - 生成組織架構圖",
                        "generate_fishbone_diagram - 生成魚骨圖",
                        "generate_flow_diagram - 生成流程圖",
                        "generate_venn_chart - 生成維恩圖",
                        "generate_violin_chart - 生成小提琴圖",
                        "get_supported_charts - 獲取支援的圖表類型資訊"
                    ],
                    advantages: [
                        "每種圖表類型都有專門的參數驗證",
                        "更精確的錯誤訊息和提示",
                        "針對性的資料格式描述",
                        "更好的開發者體驗和工具整合"
                    ]
                }
            };

            return enhancedResult;
        } catch (error) {
            const errorMessage = error instanceof Error ? error.message : 'Unknown error';
            return {
                supportedCharts: [],
                totalCount: 0,
                toolInfo: {
                    message: "獲取圖表資訊時發生錯誤",
                    availableTools: [],
                    advantages: []
                }
            };
        }
    }
}
