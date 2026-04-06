"use client";

import { useState } from "react";

const phases = [
  {
    label: "Idea",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2a7 7 0 0 1 7 7c0 2.38-1.19 4.47-3 5.74V17a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2v-2.26C6.19 13.47 5 11.38 5 9a7 7 0 0 1 7-7z" />
        <path d="M10 21h4" />
      </svg>
    ),
    skills: ["/novelty-checker"],
    detail: "Validate novelty before you invest months.",
  },
  {
    label: "Literature",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
        <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
      </svg>
    ),
    skills: ["/source-scout", "/paper-explainer"],
    detail: "Find and synthesize across 200+ papers.",
  },
  {
    label: "Hypothesis",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
        <path d="M12 17h.01" />
      </svg>
    ),
    skills: ["/devils-advocate"],
    detail: "Stress-test claims before committing.",
  },
  {
    label: "Experiment",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 3h6v4l4 8H5l4-8V3z" />
        <path d="M5 15h14l1 4H4l1-4z" />
      </svg>
    ),
    skills: ["/experiment-designer"],
    detail: "Design with proper controls and power.",
  },
  {
    label: "Analysis",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 3v18h18" />
        <path d="M7 16l4-8 4 4 4-10" />
      </svg>
    ),
    skills: ["/data-analyst"],
    detail: "Statistical analysis to publication-ready plots.",
  },
  {
    label: "Paper",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="16" y1="13" x2="8" y2="13" />
        <line x1="16" y1="17" x2="8" y2="17" />
      </svg>
    ),
    skills: ["/draft-paper"],
    detail: "LaTeX drafts in journal-specific format.",
  },
  {
    label: "Submission",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <line x1="22" y1="2" x2="11" y2="13" />
        <polygon points="22 2 15 22 11 13 2 9 22 2" />
      </svg>
    ),
    skills: [],
    detail: "Submit with confidence.",
  },
  {
    label: "Revision",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
        <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
      </svg>
    ),
    skills: ["/reviewer-response"],
    detail: "Parse reviews. Craft point-by-point responses.",
  },
];

export function ResearchTimeline() {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <div className="w-full overflow-x-auto pb-4">
      <div className="flex items-start gap-0 min-w-[900px] px-4">
        {phases.map((phase, i) => (
          <div
            key={phase.label}
            className="flex items-start flex-1"
            onMouseEnter={() => setHovered(i)}
            onMouseLeave={() => setHovered(null)}
          >
            {/* Phase node */}
            <div className="flex flex-col items-center w-full">
              {/* Icon circle */}
              <div
                className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300 ${
                  hovered === i
                    ? "bg-accent text-white scale-110 shadow-lg"
                    : "bg-phase-bg text-muted border border-border"
                }`}
                style={
                  hovered === i
                    ? { boxShadow: "0 4px 24px -4px var(--accent)" }
                    : undefined
                }
              >
                {phase.icon}
              </div>

              {/* Label */}
              <span
                className={`mt-3 text-xs font-semibold tracking-wide transition-colors duration-200 ${
                  hovered === i ? "text-accent" : "text-foreground"
                }`}
              >
                {phase.label}
              </span>

              {/* Detail + skills */}
              <div
                className={`mt-2 text-center transition-all duration-300 ${
                  hovered === i
                    ? "opacity-100 translate-y-0"
                    : "opacity-50 translate-y-1"
                }`}
              >
                <p className="text-[11px] text-muted leading-snug max-w-[120px]">
                  {phase.detail}
                </p>
                {phase.skills.length > 0 && (
                  <div className="mt-2 flex flex-wrap gap-1 justify-center">
                    {phase.skills.map((s) => (
                      <code
                        key={s}
                        className="text-[9px] font-mono text-accent bg-skill-cmd-bg px-1.5 py-0.5 rounded"
                      >
                        {s}
                      </code>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Connector arrow */}
            {i < phases.length - 1 && (
              <div className="flex items-center mt-5 px-0">
                <div className="w-full h-px bg-timeline-line" />
                <svg
                  width="8"
                  height="10"
                  viewBox="0 0 8 10"
                  className="text-timeline-line shrink-0 -ml-px"
                >
                  <path
                    d="M1 1l5 4-5 4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  />
                </svg>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
