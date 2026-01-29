"use client";

import { CopilotChat } from "@copilotkit/react-core/v2";

export default function Page() {
  return (
    <>
      <style dangerouslySetInnerHTML={{__html: `
        main h1 {
          color: #f8fafc !important;
          padding-top: 0.5rem !important;
        }
        main p {
          color: #f8fafc !important;
          opacity: 0.9 !important;
        }
        /* Ensure CopilotKit chat input text is visible - dark text for white backgrounds */
        main input,
        main textarea,
        main [class*="copilot"] input,
        main [class*="Copilot"] input,
        main [class*="copilot"] textarea,
        main [class*="Copilot"] textarea {
          color: #1e293b !important;
        }
        main input::placeholder,
        main textarea::placeholder {
          color: #94a3b8 !important;
          opacity: 0.7 !important;
        }
      `}} />
      <main style={{ padding: "2rem", minHeight: "100vh" }}>
      <div style={{ maxWidth: "48rem", marginBottom: "2rem" }}>
        <h1 style={{ 
          fontSize: "1.75rem", 
          fontWeight: 700, 
          marginBottom: "0.5rem",
          color: "#f8fafc",
          lineHeight: 1.2,
          paddingTop: "0.5rem"
        }}>
          Weather MCP App
        </h1>
        <p style={{ 
          color: "#f8fafc", 
          opacity: 0.9,
          lineHeight: 1.6 
        }}>
          Chat with the assistant and ask for weather (e.g. “What’s the weather in San
          Francisco?”). The Weather MCP App’s interactive UI will render directly in the
          chat.
        </p>
      </div>
      <CopilotChat className="w-full max-w-2xl h-[32rem] rounded-lg border border-[var(--card)] bg-[var(--card)]" />
      </main>
    </>
  );
}
