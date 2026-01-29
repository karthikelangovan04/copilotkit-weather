import {
  CopilotRuntime,
  ExperimentalEmptyAdapter,
  copilotRuntimeNextJSAppRouterEndpoint,
} from "@copilotkit/runtime";
import { BuiltInAgent } from "@copilotkit/runtime/v2";
import { MCPAppsMiddleware } from "@ag-ui/mcp-apps-middleware";
import { NextRequest, NextResponse } from "next/server";

// Weather MCP App: examples/weather-server (runs on port 3006, /mcp endpoint)
const WEATHER_MCP_URL = "http://localhost:3006/mcp";

const middleware = new MCPAppsMiddleware({
  mcpServers: [
    {
      type: "http",
      url: WEATHER_MCP_URL,
      serverId: "weather-server",
    },
  ],
});

const agent = new BuiltInAgent({
  model: "openai/gpt-4o",
  prompt:
    "You are a helpful assistant. When the user asks about weather, use the get-forecast tool to fetch and display the forecast. You can also use geocode-location to resolve place names to coordinates.",
}).use(middleware as any);

const serviceAdapter = new ExperimentalEmptyAdapter();

const runtime = new CopilotRuntime({
  agents: { default: agent },
});

export async function POST(req: NextRequest) {
  if (!process.env.OPENAI_API_KEY) {
    return NextResponse.json(
      {
        error:
          "OPENAI_API_KEY is missing. Add it to .env.local (see env.example).",
      },
      { status: 500 }
    );
  }

  const { handleRequest } = copilotRuntimeNextJSAppRouterEndpoint({
    runtime,
    serviceAdapter,
    endpoint: "/api/copilotkit",
  });

  return handleRequest(req);
}
