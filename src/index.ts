#!/usr/bin/env node
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { ChartGeneratorTool } from "./tools/chart-generator.js";
import { ChartInfoTool } from "./tools/chart-info.js";
import { generateChartSchema } from "./utils/validators.js";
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
const chartGenerator = new ChartGeneratorTool();
const chartInfo = new ChartInfoTool();

// 註冊圖表生成工具
server.tool(
  "generate_chart",
  "Generate a chart from data using @antv/gpt-vis-ssr and save it to file system",
  {
    type: z.enum(['line', 'bar', 'pie', 'scatter', 'area', 'column', 'donut', 'histogram', 'box', 'heatmap']).describe("Type of chart to generate"),
    data: z.array(z.record(z.any())).min(1).describe("Chart data array"),
    config: z.object({
      title: z.string().optional().describe("Chart title"),
      width: z.number().min(100).max(4000).optional().describe("Chart width"),
      height: z.number().min(100).max(4000).optional().describe("Chart height"),
    }).optional().describe("Chart configuration options"),
    outputPath: z.string().optional().describe("Output directory path"),
    filename: z.string().optional().describe("Output filename"),
    format: z.enum(['png', 'svg', 'jpeg']).optional().describe("Output format"),
  },
  async (params) => {
    const result = await chartGenerator.execute(params as any);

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