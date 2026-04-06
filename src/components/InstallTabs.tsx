"use client";

import { useState } from "react";
import { CopyButton } from "./CopyButton";

const installMethods = [
  { label: "npm", command: "npm install -g open-research" },
  { label: "bun", command: "bun add -g open-research" },
  { label: "pnpm", command: "pnpm add -g open-research" },
  { label: "npx", command: "npx open-research" },
  { label: "curl", command: "curl -fsSL https://open-research.dev/install.sh | sh" },
];

export function InstallTabs() {
  const [active, setActive] = useState(0);

  return (
    <div className="w-full max-w-2xl">
      {/* Tabs */}
      <div className="flex gap-0 border-b border-border">
        {installMethods.map((method, i) => (
          <button
            key={method.label}
            onClick={() => setActive(i)}
            className={`px-4 py-2.5 text-sm font-mono transition-all duration-200 relative ${
              active === i
                ? "text-accent"
                : "text-muted hover:text-foreground"
            }`}
          >
            {method.label}
            {active === i && (
              <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-accent rounded-full" />
            )}
          </button>
        ))}
      </div>
      {/* Command */}
      <div className="mt-4 flex items-center gap-3 rounded-xl bg-card border border-border px-5 py-4">
        <span className="text-emerald-500 font-mono text-sm select-none">$</span>
        <code className="flex-1 font-mono text-sm text-foreground truncate">
          {installMethods[active].command}
        </code>
        <CopyButton text={installMethods[active].command} />
      </div>
      <p className="mt-3 text-xs text-muted-soft font-mono">
        Requires Node.js 20+
      </p>
    </div>
  );
}
