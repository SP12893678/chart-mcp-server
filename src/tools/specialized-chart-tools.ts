import { z } from "zod";
import { ChartService } from '../services/chart-service.js';
import { chartSchemas, chartShapes, ChartType, ChartSchemaType } from '../schemas/chart-schemas.js';
import { GenerateChartResult } from '../types/chart-types.js';

/**
 * 專門的圖表工具基類
 */
abstract class BaseChartTool<T extends ChartType> {
    protected chartService: ChartService;
    protected chartType: T;

    constructor(chartType: T) {
        this.chartService = new ChartService();
        this.chartType = chartType;
    }

    /**
     * 執行圖表生成
     */
    async execute(params: ChartSchemaType<T>): Promise<GenerateChartResult> {
        try {
            return await this.chartService.generateChart(params as any);
        } catch (error) {
            const errorMessage = error instanceof Error ? error.message : 'Unknown error';
            return {
                success: false,
                filePath: '',
                message: `${this.chartType} chart generation failed: ${errorMessage}`,
                chartInfo: {
                    type: params.type,
                    dataPoints: Array.isArray(params.data) ? params.data.length : 1,
                    fileSize: '0 B',
                },
            };
        }
    }
}

/**
 * 折線圖工具
 */
export class LineChartTool extends BaseChartTool<'line'> {
    constructor() {
        super('line');
    }

    static getShape() {
        return chartShapes.line;
    }

    static getDescription() {
        return "生成折線圖，適合展示數據隨時間或其他連續變量的變化趨勢。支援多系列數據展示。";
    }
}

/**
 * 柱狀圖工具
 */
export class BarChartTool extends BaseChartTool<'bar'> {
    constructor() {
        super('bar');
    }

    static getShape() {
        return chartShapes.bar;
    }

    static getDescription() {
        return "生成橫向柱狀圖，適合比較不同類別的數據。支援分組柱狀圖。";
    }
}

/**
 * 直條圖工具
 */
export class ColumnChartTool extends BaseChartTool<'column'> {
    constructor() {
        super('column');
    }

    static getShape() {
        return chartShapes.column;
    }

    static getDescription() {
        return "生成垂直直條圖，適合比較不同類別的數據。支援分組直條圖。";
    }
}

/**
 * 圓餅圖工具
 */
export class PieChartTool extends BaseChartTool<'pie'> {
    constructor() {
        super('pie');
    }

    static getShape() {
        return chartShapes.pie;
    }

    static getDescription() {
        return "生成圓餅圖，適合展示部分與整體的關係，進行比例分析。";
    }
}

/**
 * 面積圖工具
 */
export class AreaChartTool extends BaseChartTool<'area'> {
    constructor() {
        super('area');
    }

    static getShape() {
        return chartShapes.area;
    }

    static getDescription() {
        return "生成面積圖，適合展示數據隨時間的累積變化。支援多系列堆疊。";
    }
}

/**
 * 散點圖工具
 */
export class ScatterChartTool extends BaseChartTool<'scatter'> {
    constructor() {
        super('scatter');
    }

    static getShape() {
        return chartShapes.scatter;
    }

    static getDescription() {
        return "生成散點圖，適合展示兩個變量之間的相關關係。支援氣泡圖效果。";
    }
}

/**
 * 樹狀圖工具
 */
export class TreemapChartTool extends BaseChartTool<'treemap'> {
    constructor() {
        super('treemap');
    }

    static getShape() {
        return chartShapes.treemap;
    }

    static getDescription() {
        return "生成樹狀圖，適合展示層級結構數據，面積大小代表數值大小。";
    }
}

/**
 * 文字雲工具
 */
export class WordCloudChartTool extends BaseChartTool<'word-cloud'> {
    constructor() {
        super('word-cloud');
    }

    static getShape() {
        return chartShapes['word-cloud'];
    }

    static getDescription() {
        return "生成文字雲，適合詞頻分析，文字大小代表重要性或出現頻率。";
    }
}
