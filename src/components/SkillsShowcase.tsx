"use client";

import { useState } from "react";

interface Skill {
  cmd: string;
  desc: string;
  example: string;
}

interface Category {
  name: string;
  phase: string;
  icon: string;
  skills: Skill[];
}

const categories: Category[] = [
  {
    name: "Ideation",
    phase: "Where it begins",
    icon: "\u2727",
    skills: [
      {
        cmd: "/novelty-checker",
        desc: "Evaluate if your research idea is truly novel against the existing literature. Searches across databases and identifies prior work you might have missed.",
        example: "Has anyone studied the effect of sleep deprivation on LLM evaluation quality?",
      },
      {
        cmd: "/source-scout",
        desc: "Find and rank the most relevant papers you are missing for any research question. Builds citation graphs to surface influential but overlooked work.",
        example: "Find seminal papers on causal inference in observational epidemiology.",
      },
      {
        cmd: "/paper-explainer",
        desc: "Deep-read complex papers. Generates structured explanations, comparison tables, and identifies methodological choices you should be aware of.",
        example: "Explain the key differences between DPO, RLHF, and RLAIF training approaches.",
      },
    ],
  },
  {
    name: "Evaluation",
    phase: "Stress-test everything",
    icon: "\u2318",
    skills: [
      {
        cmd: "/devils-advocate",
        desc: "Generate rigorous counterarguments to stress-test your hypotheses and claims. Forces you to address weaknesses before reviewers find them.",
        example: "Challenge my claim that transformer attention is fundamentally limited for long-range reasoning.",
      },
      {
        cmd: "/methodology-critic",
        desc: "Audit experimental designs for threats to validity, bias, confounders, and statistical power issues. Like having Reviewer 2 on your side.",
        example: "Review this RCT design for potential confounders and selection bias.",
      },
      {
        cmd: "/evidence-adjudicator",
        desc: "Weigh conflicting findings across studies. Assess evidence hierarchies, certainty levels, and identify where consensus breaks down.",
        example: "Three meta-analyses disagree on screen time effects. Which should I trust?",
      },
    ],
  },
  {
    name: "Analysis",
    phase: "Run the experiments",
    icon: "\u0394",
    skills: [
      {
        cmd: "/experiment-designer",
        desc: "Design experiments with proper controls, power analysis, and pre-registration protocols. Outputs complete experimental plans ready for IRB submission.",
        example: "Design an A/B test for measuring LLM hallucination rates across prompt styles.",
      },
      {
        cmd: "/data-analyst",
        desc: "End-to-end statistical analysis. Generates code, runs tests, checks assumptions, and produces publication-ready plots with proper error bars.",
        example: "Run a mixed-effects regression on this longitudinal survey data with random slopes.",
      },
    ],
  },
  {
    name: "Writing",
    phase: "Ship the paper",
    icon: "\u270E",
    skills: [
      {
        cmd: "/draft-paper",
        desc: "Generate structured LaTeX drafts following journal-specific formatting conventions. Handles citations, cross-references, and figure placement.",
        example: "Draft the methods section for my ICML submission on efficient attention mechanisms.",
      },
      {
        cmd: "/reviewer-response",
        desc: "Parse peer reviews, categorize concerns by severity, and generate point-by-point response letters with evidence from your workspace.",
        example: "Reviewer 2 says our sample size is too small. Help me respond with a power analysis.",
      },
      {
        cmd: "/skill-creator",
        desc: "Build your own custom research skills from templates. Extend the agent for your specific field, methodology, or institutional requirements.",
        example: "Create a skill that checks papers for CONSORT reporting compliance.",
      },
    ],
  },
];

export function SkillsShowcase() {
  const [active, setActive] = useState(0);

  return (
    <div className="w-full max-w-5xl mx-auto">
      {/* Phase navigation as connected nodes */}
      <div className="flex items-center justify-between mb-12 relative">
        {/* Connecting line */}
        <div className="absolute top-1/2 left-0 right-0 h-[2px] bg-border -translate-y-1/2 hidden sm:block" />

        {categories.map((cat, i) => (
          <button
            key={cat.name}
            onClick={() => setActive(i)}
            className={`lifecycle-node relative z-10 flex flex-col items-center gap-3 px-4 py-2 ${
              active === i ? "" : "opacity-60"
            }`}
          >
            {/* Node dot */}
            <div
              className={`lifecycle-dot w-10 h-10 rounded-full flex items-center justify-center text-lg transition-all duration-300 ${
                active === i
                  ? "bg-accent text-white shadow-[0_0_0_4px_var(--timeline-node-ring)]"
                  : "bg-card border-2 border-border text-muted"
              }`}
            >
              {cat.icon}
            </div>
            <div className="text-center">
              <span
                className={`block text-sm font-semibold transition-colors duration-300 ${
                  active === i ? "text-accent" : "text-muted"
                }`}
              >
                {cat.name}
              </span>
              <span className="block text-[11px] text-muted-soft mt-0.5 hidden sm:block">
                {cat.phase}
              </span>
            </div>
          </button>
        ))}
      </div>

      {/* Skills list */}
      <div className="grid gap-4">
        {categories[active].skills.map((skill, i) => (
          <div
            key={skill.cmd}
            className="skill-card group p-6 rounded-xl bg-card border border-border animate-fade-in-up"
            style={{ animationDelay: `${i * 80}ms` }}
          >
            <div className="flex flex-col sm:flex-row sm:items-start gap-4">
              <div className="shrink-0">
                <code className="font-mono text-sm text-accent bg-skill-cmd-bg px-3 py-1.5 rounded-lg inline-block font-medium">
                  {skill.cmd}
                </code>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[15px] text-foreground/90 leading-relaxed">
                  {skill.desc}
                </p>
                <div className="mt-3 pl-4 border-l-2 border-border group-hover:border-accent/30 transition-colors">
                  <p className="text-[13px] text-muted-soft font-mono leading-relaxed italic">
                    &quot;{skill.example}&quot;
                  </p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
