# CopilotKit + Weather MCP App

A [Next.js](https://nextjs.org) app that uses [CopilotKit](https://docs.copilotkit.ai) and [MCP Apps](https://docs.copilotkit.ai/generative-ui/specs/mcp-apps) to render the **Weather MCP App**’s interactive UI directly in the chat.

When you ask for weather (e.g. “What’s the weather in San Francisco?”), the assistant calls the `get-forecast` tool. CopilotKit fetches and renders the weather app’s UI in the chat—no extra frontend code required.

## Prerequisites

- **Node.js 20+**
- **OpenAI API key** (for `gpt-4o`)
- **Weather MCP server** running (see below)

## Quick start

### 1. Start the Weather MCP server

From the `weather-server` example:

```bash
cd ../weather-server
npm install
npm run dev
```

The server runs at `http://localhost:3006/mcp`.

### 2. Configure environment

Create a `.env.local` file in the app (frontend) directory and add your API key:

**`.env.local`**

```bash
OPENAI_API_KEY=your_openai_api_key
```

Or copy from the example: `cp env.example .env.local` then edit and set your key.

### 3. Install and run the CopilotKit app

```bash
npm install
npm run dev
```

Open [http://localhost:4000](http://localhost:4000). Use the chat to ask for weather; the interactive forecast UI will appear in the thread.

**Port:** The app defaults to **port 4000**. Override via env or argument:

```bash
PORT=5000 npm run dev
# or
npm run dev -- -p 5000
```

## Ports

| Service | Port | URL |
|--------|------|-----|
| **CopilotKit app** (this example) | 4000 (default) | http://localhost:4000 |
| **Weather MCP server** ([weather-server](../weather-server)) | 3006 | http://localhost:3006/mcp |

Override the CopilotKit port: `PORT=5000 npm run dev` or `npm run dev -- -p 5000`.

## How it works

- **BuiltInAgent** + **MCPAppsMiddleware**: The agent uses the Weather MCP server. Tools with UI resources (like `get-forecast`) are configured via `MCPAppsMiddleware`.
- **MCP server**: `http://localhost:3006/mcp` — the [weather-server](../weather-server) example at `examples/weather-server`. The API route configures this URL in `MCPAppsMiddleware`.
- **Rendering**: CopilotKit loads the tool’s UI resource (the weather React app), runs it in a secure iframe, and proxies communication between the UI and the MCP server.

## Project structure

| Path | Purpose |
|------|---------|
| `app/api/copilotkit/route.ts` | API route: `CopilotRuntime`, `BuiltInAgent`, `MCPAppsMiddleware`, weather server config |
| `app/layout.tsx` | `CopilotKit` provider, global styles |
| `app/page.tsx` | Page with `CopilotChat` (v2) |
| `env.example` | Copy to `.env.local` and set `OPENAI_API_KEY` |

## Troubleshooting

- **`forwardedProps` TypeError / `INCOMPLETE_STREAM`**: Use `CopilotChat` from `@copilotkit/react-core/v2` and `@copilotkit/react-ui/v2/styles.css` (v2 UI), and pin `@copilotkit/*` to `1.51.2`. The API route checks for `OPENAI_API_KEY` and returns a clear error if missing.
- **`AI_LoadAPIKeyError` / “OpenAI API key is missing”**: Ensure `.env.local` exists (copy from `env.example`), contains `OPENAI_API_KEY=your_key`, and is in the app root. Restart the dev server after changing env.
- **Weather UI not rendering**: Confirm the [weather-server](../weather-server) is running at `http://localhost:3006/mcp` before starting the CopilotKit app.

## References

- [MCP Apps – CopilotKit](https://docs.copilotkit.ai/generative-ui/specs/mcp-apps)
- [Weather MCP App](../weather-server) (tools: `geocode-location`, `get-forecast`)
