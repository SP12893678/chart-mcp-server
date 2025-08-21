#!/usr/bin/env node
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { ChartInfoTool } from "./tools/chart-info.js";
import {
  LineChartTool, BarChartTool, ColumnChartTool, PieChartTool, AreaChartTool,
  ScatterChartTool, TreemapChartTool, WordCloudChartTool
} from "./tools/specialized-chart-tools.js";
import { z } from "zod";

// Create server instance
const server = new McpServer({
  name: "chart-mcp-server",
  version: "1.0.0",
  capabilities: {
    resources: {},
    tools: {},
  },
});

// 初始化工具
const chartInfo = new ChartInfoTool();

// 初始化專門的圖表工具
const lineChartTool = new LineChartTool();
const barChartTool = new BarChartTool();
const columnChartTool = new ColumnChartTool();
const pieChartTool = new PieChartTool();
const areaChartTool = new AreaChartTool();
const scatterChartTool = new ScatterChartTool();
const treemapChartTool = new TreemapChartTool();
const wordCloudChartTool = new WordCloudChartTool();

// 註冊折線圖工具
server.tool(
  "generate_line_chart",
  LineChartTool.getDescription(),
  LineChartTool.getShape(),
  async (params) => {
    const result = await lineChartTool.execute(params as any);
    return {
      content: [
        {
          type: "text",
          text: JSON.stringify(result, null, 2),
        },
      ],
    };
  },
);

// 註冊柱狀圖工具
server.tool(
  "generate_bar_chart",
  BarChartTool.getDescription(),
  BarChartTool.getShape(),
  async (params) => {
    const result = await barChartTool.execute(params as any);
    return {
      content: [
        {
          type: "text",
          text: JSON.stringify(result, null, 2),
        },
      ],
    };
  },
);

// 註冊直條圖工具
server.tool(
  "generate_column_chart",
  ColumnChartTool.getDescription(),
  ColumnChartTool.getShape(),
  async (params) => {
    const result = await columnChartTool.execute(params as any);
    return {
      content: [
        {
          type: "text",
          text: JSON.stringify(result, null, 2),
        },
      ],
    };
  },
);

// 註冊圓餅圖工具
server.tool(
  "generate_pie_chart",
  PieChartTool.getDescription(),
  PieChartTool.getShape(),
  async (params) => {
    const result = await pieChartTool.execute(params as any);
    return {
      content: [
        {
          type: "text",
          text: JSON.stringify(result, null, 2),
        },
      ],
    };
  },
);

// 註冊面積圖工具
server.tool(
  "generate_area_chart",
  AreaChartTool.getDescription(),
  AreaChartTool.getShape(),
  async (params) => {
    const result = await areaChartTool.execute(params as any);
    return {
      content: [
        {
          type: "text",
          text: JSON.stringify(result, null, 2),
        },
      ],
    };
  },
);

// 註冊散點圖工具
server.tool(
  "generate_scatter_chart",
  ScatterChartTool.getDescription(),
  ScatterChartTool.getShape(),
  async (params) => {
    const result = await scatterChartTool.execute(params as any);
    return {
      content: [
        {
          type: "text",
          text: JSON.stringify(result, null, 2),
        },
      ],
    };
  },
);

// 註冊樹狀圖工具
server.tool(
  "generate_treemap_chart",
  TreemapChartTool.getDescription(),
  TreemapChartTool.getShape(),
  async (params) => {
    const result = await treemapChartTool.execute(params as any);
    return {
      content: [
        {
          type: "text",
          text: JSON.stringify(result, null, 2),
        },
      ],
    };
  },
);

// 註冊文字雲工具
server.tool(
  "generate_word_cloud_chart",
  WordCloudChartTool.getDescription(),
  WordCloudChartTool.getShape(),
  async (params) => {
    const result = await wordCloudChartTool.execute(params as any);
    return {
      content: [
        {
          type: "text",
          text: JSON.stringify(result, null, 2),
        },
      ],
    };
  },
);

// 註冊圖表信息工具
server.tool(
  "get_supported_charts",
  "Get list of supported chart types with their descriptions and usage examples",
  {},
  async () => {
    const result = await chartInfo.execute();

    return {
      content: [
        {
          type: "text",
          text: JSON.stringify(result, null, 2),
        },
      ],
    };
  },
);

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("Chart MCP Server running on stdio");
}

main().catch((error) => {
  console.error("Fatal error in main():", error);
  process.exit(1);
});