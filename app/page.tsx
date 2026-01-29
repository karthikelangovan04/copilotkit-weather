"use client";

import { CopilotChat } from "@copilotkit/react-core/v2";

export default function Page() {
  return (
    <main style={{ padding: "2rem", minHeight: "100vh" }}>
      <div style={{ maxWidth: "48rem", marginBottom: "2rem" }}>
        <h1 style={{ fontSize: "1.75rem", fontWeight: 700, marginBottom: "0.5rem" }}>
          Weather MCP App
        </h1>
        <p style={{ color: "var(--muted)", lineHeight: 1.6 }}>
          Chat with the assistant and ask for weather (e.g. “What’s the weather in San
          Francisco?”). The Weather MCP App’s interactive UI will render directly in the
          chat.
        </p>
      </div>
      <CopilotChat className="w-full max-w-2xl h-[32rem] rounded-lg border border-[var(--card)] bg-[var(--card)]" />
    </main>
  );
}
