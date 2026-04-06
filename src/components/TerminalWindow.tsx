"use client";

export interface TerminalLine {
  type: "user" | "agent" | "system" | "tool" | "blank" | "heading";
  content: string;
  indent?: boolean;
}

interface TerminalWindowProps {
  title?: string;
  lines: TerminalLine[];
  className?: string;
}

export function TerminalWindow({
  title = "open-research",
  lines,
  className = "",
}: TerminalWindowProps) {
  return (
    <div
      className={`rounded-2xl border border-terminal-border overflow-hidden terminal-glow ${className}`}
    >
      {/* Window chrome */}
      <div className="flex items-center gap-2 px-4 py-3 bg-terminal-chrome border-b border-terminal-border">
        <div className="flex gap-[7px]">
          <div className="w-[12px] h-[12px] rounded-full bg-[#ff5f57] border border-[#e0443e]" />
          <div className="w-[12px] h-[12px] rounded-full bg-[#febc2e] border border-[#dea123]" />
          <div className="w-[12px] h-[12px] rounded-full bg-[#28c840] border border-[#1aab29]" />
        </div>
        <span className="ml-2 text-[11px] font-mono text-[#8a8a8a] tracking-wide">
          {title}
        </span>
      </div>
      {/* Terminal body */}
      <div className="bg-terminal-bg p-5 sm:p-6 font-mono text-[13px] leading-[1.75] overflow-x-auto">
        {lines.map((line, i) => {
          if (line.type === "blank") return <div key={i} className="h-2" />;

          if (line.type === "heading") {
            return (
              <div key={i} className="text-[#e5e5e5] font-bold mt-1">
                {line.content}
              </div>
            );
          }

          const colorClass = {
            user: "text-[#e5e5e5]",
            agent: "text-[#22d3ee]",
            system: "text-[#6b6b73]",
            tool: "text-[#d97706]",
            heading: "text-[#e5e5e5]",
          }[line.type];

          const prefix = {
            user: <span className="text-[#4ade80]">$ </span>,
            agent: <span className="text-[#22d3ee]/60">&gt; </span>,
            system: <span className="text-[#6b6b73]/40">  </span>,
            tool: <span className="text-[#d97706]/50">  ~ </span>,
            heading: null,
          }[line.type];

          return (
            <div
              key={i}
              className={`${colorClass} ${line.indent ? "pl-4" : ""} whitespace-pre-wrap`}
            >
              {prefix}
              {line.content}
            </div>
          );
        })}
        <div className="mt-2 flex items-center">
          <span className="text-[#4ade80]">$ </span>
          <span className="terminal-cursor text-[#e5e5e5] ml-0.5">_</span>
        </div>
      </div>
    </div>
  );
}
