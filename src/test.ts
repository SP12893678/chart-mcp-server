#!/usr/bin/env node

// 簡單的測試腳本來驗證圖表生成功能
import { ChartService } from './services/chart-service.js';

const testChart = async () => {
    console.log('Testing Chart MCP Server...');

    const chartService = new ChartService();

    // 測試基本的折線圖生成
    const testData = [
        { time: 2018, value: 91.9 },
        { time: 2019, value: 99.1 },
        { time: 2020, value: 101.6 },
        { time: 2021, value: 114.4 },
        { time: 2022, value: 121 },
    ];

    try {
        console.log('Generating line chart...');
        const result = await chartService.generateChart({
            type: 'line',
            data: testData,
            config: {
                title: 'Test Line Chart',
                width: 800,
                height: 600,
            },
            format: 'png',
        });

        console.log('Chart generation result:', result);

        if (result.success) {
            console.log(`✅ Chart saved to: ${result.filePath}`);
            console.log(`📊 Chart info: ${result.chartInfo.dataPoints} data points, ${result.chartInfo.fileSize}`);
        } else {
            console.log(`❌ Failed: ${result.message}`);
        }

        // 測試獲取支援的圖表類型
        console.log('\nGetting supported charts...');
        const chartsInfo = chartService.getSupportedCharts();
        console.log(`📋 Supported charts: ${chartsInfo.totalCount} types`);
        chartsInfo.supportedCharts.forEach(chart => {
            console.log(`  - ${chart.type}: ${chart.name} - ${chart.description}`);
        });

    } catch (error) {
        console.error('❌ Test failed:', error);
    }
};

testChart();
