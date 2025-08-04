import * as fs from 'fs/promises';
import * as path from 'path';
import { ChartType, OutputFormat, DEFAULT_CONFIG } from '../types/chart-types.js';

export class FileService {
    /**
     * 保存圖表到檔案系統
     */
    async saveChart(
        buffer: Buffer,
        outputPath: string = DEFAULT_CONFIG.outputDirectory,
        filename?: string,
        format: OutputFormat = DEFAULT_CONFIG.defaultFormat,
        chartType?: ChartType
    ): Promise<string> {
        // 確保輸出目錄存在
        await this.ensureDirectory(outputPath);

        // 生成檔案名稱
        const finalFilename = filename || this.generateFilename(chartType || 'chart', format);

        // 完整路徑
        const fullPath = path.join(outputPath, finalFilename);

        // 保存檔案
        await fs.writeFile(fullPath, buffer);

        return fullPath;
    }

    /**
     * 生成檔案名稱
     */
    generateFilename(type: ChartType | string, format: OutputFormat): string {
        const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
        return `chart-${type}-${timestamp}.${format}`;
    }

    /**
     * 確保目錄存在
     */
    async ensureDirectory(dirPath: string): Promise<void> {
        try {
            await fs.access(dirPath);
        } catch {
            await fs.mkdir(dirPath, { recursive: true });
        }
    }

    /**
     * 獲取檔案大小
     */
    async getFileSize(filePath: string): Promise<string> {
        try {
            const stats = await fs.stat(filePath);
            const bytes = stats.size;

            if (bytes < 1024) return `${bytes} B`;
            if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(2)} KB`;
            return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
        } catch {
            return 'Unknown';
        }
    }
}
