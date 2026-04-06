import { TerminalWindow } from "@/components/TerminalWindow";
import { CopyButton } from "@/components/CopyButton";
import { InstallTabs } from "@/components/InstallTabs";
import { SkillsShowcase } from "@/components/SkillsShowcase";

/* ─── SVG Icons ─── */

function GitHubIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
    </svg>
  );
}

function ArrowRightIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </svg>
  );
}

function NpmIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" className="text-red-500">
      <path d="M0 7.334v8h6.666v1.332H12v-1.332h12v-8H0zm6.666 6.664H5.334v-4H3.999v4H1.335V8.667h5.331v5.331zm4 0h-2.666V8.667h2.666v5.331zm12 0h-1.333v-4h-1.334v4h-1.333v-4h-1.334v4h-1.333V8.667h6.667v5.331zM11.333 10v2.667h1.334V10h-1.334z" />
    </svg>
  );
}

/* ─── Hero Terminal Content ─── */

const heroTerminalLines = [
  { type: "user" as const, content: "/reviewer-response" },
  { type: "blank" as const, content: "" },
  { type: "system" as const, content: "Parsing reviews from reviews/round-1/*.pdf..." },
  { type: "tool" as const, content: "Found 3 reviewer reports (Reviewer 1, 2, 3)" },
  { type: "tool" as const, content: "Extracting 14 distinct concerns..." },
  { type: "tool" as const, content: "Cross-referencing with workspace/experiments/ data" },
  { type: "blank" as const, content: "" },
  { type: "agent" as const, content: "Reviewer 2, Concern #3 (Major): \"Sample size" },
  { type: "agent" as const, content: "insufficient for the claimed effect size.\"" },
  { type: "blank" as const, content: "" },
  { type: "agent" as const, content: "Response: Our post-hoc power analysis (G*Power," },
  { type: "agent" as const, content: "two-tailed, alpha=0.05) shows 0.87 power for the" },
  { type: "agent" as const, content: "observed effect size (d=0.64, n=148). This exceeds" },
  { type: "agent" as const, content: "the conventional 0.80 threshold. We have added" },
  { type: "agent" as const, content: "Table S3 with complete power analysis results." },
  { type: "blank" as const, content: "" },
  { type: "tool" as const, content: "write_file(\"response-letter/reviewer-2-responses.tex\")" },
  { type: "tool" as const, content: "write_file(\"revision/supplementary-table-S3.tex\")" },
  { type: "blank" as const, content: "" },
  { type: "system" as const, content: "4/14 concerns addressed. Continue? (y/n)" },
];

/* ─── Lifecycle Phases ─── */

const lifecyclePhases = [
  {
    label: "Idea",
    skill: "/novelty-checker",
    desc: "Validate novelty",
  },
  {
    label: "Literature",
    skill: "/source-scout",
    desc: "Find every paper",
  },
  {
    label: "Hypothesis",
    skill: "/devils-advocate",
    desc: "Stress-test claims",
  },
  {
    label: "Experiment",
    skill: "/experiment-designer",
    desc: "Design with rigor",
  },
  {
    label: "Analysis",
    skill: "/data-analyst",
    desc: "Stats & plots",
  },
  {
    label: "Paper",
    skill: "/draft-paper",
    desc: "LaTeX drafting",
  },
  {
    label: "Submission",
    skill: "/methodology-critic",
    desc: "Self-audit",
  },
  {
    label: "Revision",
    skill: "/reviewer-response",
    desc: "Address reviews",
  },
];

/* ─── Features ─── */

const features = [
  {
    title: "Federated Paper Search",
    desc: "Search arXiv, Semantic Scholar, and OpenAlex simultaneously. Cross-reference results and rank by relevance, citation count, and recency.",
    stat: "3 databases",
  },
  {
    title: "11 Research Skills",
    desc: "From novelty checking to reviewer response generation. Each skill encodes real research methodology grounded in how PIs actually work.",
    stat: "11 skills",
  },
  {
    title: "Sub-Agent Delegation",
    desc: "Spawn lightweight explore agents with their own context windows. They navigate literature and datasets independently, then report back.",
    stat: "Parallel agents",
  },
  {
    title: "Smart Context Management",
    desc: "Automatic compaction at 90% context usage. Preserves critical research findings and citations while freeing space for deeper exploration.",
    stat: "200K tokens",
  },
  {
    title: "Local-First Workspace",
    desc: "Everything in your filesystem: sources/, notes/, papers/, experiments/. Works with git. No cloud dependency. Your data never leaves your machine.",
    stat: "100% local",
  },
  {
    title: "3 Agent Modes",
    desc: "Manual review for careful work. Auto-approve for trusted operations. Auto-research with a Research Charter for fully autonomous investigation.",
    stat: "3 modes",
  },
  {
    title: "Knowledge Ontology",
    desc: "An automatic knowledge graph that structures findings into connected, evidence-traced notes. Your research compounds — every session builds on the last.",
    stat: "Compounds over time",
  },
];

/* ─── Pain Points ─── */

const painPoints = [
  {
    number: "01",
    title: "Literature review takes months, not hours",
    desc: "You are reading 200+ papers for a systematic review. You need to track inclusion criteria, assess methodology quality, extract data, resolve conflicts between studies. ChatGPT gives you a bulleted summary with hallucinated citations.",
  },
  {
    number: "02",
    title: "Evidence synthesis requires judgment, not generation",
    desc: "Three meta-analyses reach different conclusions about the same intervention. You need to understand why -- different inclusion criteria? Different statistical methods? Publication bias? Generic AI tools cannot reason about evidence hierarchies.",
  },
  {
    number: "03",
    title: "Responding to peer review is soul-crushing",
    desc: "Reviewer 2 raises 14 concerns across your methodology, statistics, and framing. You need point-by-point responses backed by your actual data, new analyses, and literature. This takes weeks of context-switching between tools.",
  },
];

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   PAGE
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">

      {/* ━━━ NAV ━━━ */}
      <nav className="fixed top-0 left-0 right-0 z-50 nav-blur bg-nav-bg border-b border-border">
        <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded bg-accent/10 border border-accent/20 flex items-center justify-center">
              <span className="text-accent font-mono text-[11px] font-bold tracking-tight">OR</span>
            </div>
            <span className="font-display font-bold text-[15px] tracking-tight">Open Research</span>
          </div>
          <div className="flex items-center gap-5">
            <a href="#lifecycle" className="text-[13px] text-muted hover:text-foreground transition-colors hidden sm:block">
              Lifecycle
            </a>
            <a href="#skills" className="text-[13px] text-muted hover:text-foreground transition-colors hidden sm:block">
              Skills
            </a>
            <a href="#install" className="text-[13px] text-muted hover:text-foreground transition-colors hidden sm:block">
              Install
            </a>
            <a
              href="https://github.com/gangj277/open-research"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted hover:text-foreground transition-colors"
            >
              <GitHubIcon className="w-[18px] h-[18px]" />
            </a>
          </div>
        </div>
      </nav>

      {/* ━━━ HERO ━━━ */}
      <section className="relative pt-28 pb-20 lg:pt-36 lg:pb-28 px-6 overflow-hidden">
        {/* Knowledge graph background */}
        <div className="absolute inset-0 -z-10">
          <img
            src="/images/knowledge-graph.png"
            alt=""
            className="w-full h-full object-cover opacity-[0.15] dark:opacity-[0.25]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/90 to-background" />
        </div>

        <div className="relative z-10 max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">

            {/* Left: Copy */}
            <div>
              {/* Badge */}
              <div
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-border bg-card text-xs font-mono text-muted mb-8 animate-fade-in-up"
                style={{ animationDelay: "0ms" }}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                Open source &middot; MIT License &middot; v1.0
              </div>

              {/* Headline */}
              <h1
                className="font-display text-[2.75rem] sm:text-[3.5rem] lg:text-[4rem] font-black tracking-tight leading-[1.08] mb-6 animate-fade-in-up"
                style={{ animationDelay: "80ms" }}
              >
                Your research deserves{" "}
                <span className="text-accent">better tools.</span>
              </h1>

              {/* Subheadline */}
              <p
                className="text-lg sm:text-xl text-muted leading-relaxed mb-4 max-w-lg animate-fade-in-up"
                style={{ animationDelay: "160ms" }}
              >
                Open Research is an AI research director that lives in your terminal.
                It searches papers, critiques methodology, designs experiments, and
                drafts publications — from literature review to revision letter.
              </p>

              <p
                className="text-[15px] text-muted-soft leading-relaxed mb-8 max-w-lg animate-fade-in-up italic"
                style={{ animationDelay: "200ms" }}
              >
                Built for researchers who think in hypotheses, not functions.
              </p>

              {/* Install command */}
              <div
                className="flex items-center gap-3 rounded-xl bg-card border border-border px-5 py-3.5 mb-6 max-w-md animate-fade-in-up"
                style={{ animationDelay: "240ms" }}
              >
                <span className="text-emerald-500 font-mono text-sm select-none">$</span>
                <code className="flex-1 font-mono text-sm text-foreground">
                  npm install -g open-research
                </code>
                <CopyButton text="npm install -g open-research" />
              </div>

              {/* CTAs */}
              <div
                className="flex flex-wrap gap-3 animate-fade-in-up"
                style={{ animationDelay: "320ms" }}
              >
                <a
                  href="#install"
                  className="btn-accent inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-accent text-white font-semibold text-sm hover:bg-accent-dim transition-colors"
                >
                  Get Started
                  <ArrowRightIcon />
                </a>
                <a
                  href="https://github.com/gangj277/open-research"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-border text-foreground font-medium text-sm hover:bg-card transition-colors"
                >
                  <GitHubIcon className="w-4 h-4" />
                  Star on GitHub
                </a>
              </div>
            </div>

            {/* Right: Visual metaphor */}
            <div
              className="animate-slide-in-right"
              style={{ animationDelay: "300ms" }}
            >
              <div className="relative rounded-2xl overflow-hidden">
                <img
                  src="/images/data-to-knowledge.png"
                  alt="Abstract visualization of raw data transforming into structured knowledge"
                  className="w-full h-auto rounded-2xl"
                  width={1456}
                  height={816}
                />
                {/* Glow effect */}
                <div className="absolute inset-0 -z-10 bg-accent/[0.08] blur-[60px] scale-125" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ━━━ SOCIAL PROOF BAR ━━━ */}
      <section className="px-6 py-8 border-t border-b border-border bg-card-elevated">
        <div className="max-w-5xl mx-auto flex flex-wrap items-center justify-center gap-x-10 gap-y-4 text-sm text-muted">
          <span className="flex items-center gap-2">
            <span className="text-stat-value font-display font-bold text-lg">14</span>
            built-in tools
          </span>
          <span className="w-px h-4 bg-border hidden sm:block" />
          <span className="flex items-center gap-2">
            <span className="text-stat-value font-display font-bold text-lg">11</span>
            research skills
          </span>
          <span className="w-px h-4 bg-border hidden sm:block" />
          <span className="flex items-center gap-2">
            <span className="text-stat-value font-display font-bold text-lg">3</span>
            paper databases
          </span>
          <span className="w-px h-4 bg-border hidden sm:block" />
          <span className="flex items-center gap-2">
            <span className="text-stat-value font-display font-bold text-lg">0</span>
            data leaves your machine
          </span>
        </div>
      </section>

      {/* ━━━ PROBLEM STATEMENT ━━━ */}
      <section className="relative px-6 py-28 overflow-hidden">
        {/* Background: discovery beam */}
        <div className="absolute inset-0 -z-10">
          <img
            src="/images/discovery-beam.png"
            alt=""
            className="w-full h-full object-cover opacity-[0.08] dark:opacity-[0.15]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/90 to-background" />
        </div>
        <div className="max-w-5xl mx-auto">
          <p className="text-accent font-mono text-xs mb-4 tracking-widest uppercase font-semibold">
            The problem
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-black tracking-tight mb-5 max-w-3xl leading-tight">
            Cursor and Claude Code are for engineers.{" "}
            <span className="text-muted">You need an agent that understands research.</span>
          </h2>
          <p className="text-muted text-lg mb-16 max-w-2xl leading-relaxed">
            General-purpose AI assistants don&apos;t understand evidence hierarchies,
            threats to validity, or the pain of a major revision.
            Research demands different tools.
          </p>

          <div className="space-y-6">
            {painPoints.map((pain, i) => (
              <div
                key={pain.number}
                className="group flex gap-6 p-6 sm:p-8 rounded-xl bg-card border border-border feature-card animate-fade-in-up"
                style={{ animationDelay: `${i * 100}ms` }}
              >
                <div className="shrink-0 hidden sm:block">
                  <span className="font-mono text-[13px] text-accent/50 font-bold">
                    {pain.number}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-display text-xl font-bold mb-3 leading-snug">
                    {pain.title}
                  </h3>
                  <p className="text-[15px] text-muted leading-relaxed">
                    {pain.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <hr className="section-rule" />

      {/* ━━━ RESEARCH LIFECYCLE ━━━ */}
      <section id="lifecycle" className="px-6 py-28 citation-net">
        <div className="max-w-5xl mx-auto">
          <p className="text-accent font-mono text-xs mb-4 tracking-widest uppercase font-semibold">
            Full lifecycle coverage
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-black tracking-tight mb-5 leading-tight">
            From first idea to camera-ready paper.
          </h2>
          <p className="text-muted text-lg mb-16 max-w-2xl leading-relaxed">
            Every phase of the research process has a dedicated skill.
            One agent, eight phases, zero context switching.
          </p>

          {/* Visual workflow accent */}
          <div className="mb-16 rounded-xl overflow-hidden border border-border/30">
            <img
              src="/images/discovery-beam.png"
              alt="Light of discovery cutting through scattered research papers — finding signal in noise"
              className="w-full h-auto opacity-70 dark:opacity-90"
            />
          </div>

          {/* Timeline */}
          <div className="relative">
            {/* Horizontal connector line (desktop) */}
            <div className="absolute top-5 left-0 right-0 h-[2px] bg-border hidden lg:block" />

            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4 lg:gap-0">
              {lifecyclePhases.map((phase, i) => (
                <div
                  key={phase.label}
                  className="lifecycle-node relative flex flex-col items-center text-center animate-fade-in-up"
                  style={{ animationDelay: `${i * 60}ms` }}
                >
                  {/* Node */}
                  <div className="lifecycle-dot relative z-10 w-10 h-10 rounded-full bg-accent/10 border-2 border-accent/30 flex items-center justify-center mb-3">
                    <div className="w-3 h-3 rounded-full bg-accent" />
                  </div>

                  {/* Label */}
                  <span className="text-[13px] font-semibold text-foreground mb-1">
                    {phase.label}
                  </span>
                  <code className="text-[10px] font-mono text-accent/70 mb-1">
                    {phase.skill}
                  </code>
                  <span className="text-[11px] text-muted-soft">
                    {phase.desc}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <hr className="section-rule" />

      {/* ━━━ CAPABILITIES ━━━ */}
      <section className="relative px-6 py-28 overflow-hidden">
        {/* Background: scholarly desk */}
        <div className="absolute inset-0 -z-10">
          <img src="/images/journal-desk.png" alt="" className="w-full h-full object-cover opacity-[0.06] dark:opacity-[0.1]" />
          <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/95 to-background" />
        </div>
        <div className="max-w-5xl mx-auto">
          <p className="text-accent font-mono text-xs mb-4 tracking-widest uppercase font-semibold">
            Capabilities
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-black tracking-tight mb-5 leading-tight">
            14 tools. 11 skills. Three agent modes.
          </h2>
          <p className="text-muted text-lg mb-16 max-w-2xl leading-relaxed">
            Full filesystem and shell access, federated paper search, two-tier memory,
            live LaTeX preview, and research-specific skills that encode real methodology.
          </p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {features.map((f, i) => (
              <div
                key={f.title}
                className="feature-card group p-6 rounded-xl bg-card border border-border animate-fade-in-up"
                style={{ animationDelay: `${i * 70}ms` }}
              >
                <div className="flex items-baseline justify-between mb-4">
                  <span className="font-mono text-[11px] text-accent/60 font-bold uppercase tracking-wider">
                    {f.stat}
                  </span>
                </div>
                <h3 className="font-display text-lg font-bold mb-2">{f.title}</h3>
                <p className="text-sm text-muted leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <hr className="section-rule" />

      {/* ━━━ KNOWLEDGE ONTOLOGY ━━━ */}
      <section className="relative px-6 py-28 overflow-hidden">
        {/* Background: crystallized knowledge */}
        <div className="absolute inset-0 -z-10">
          <img src="/images/crystal-knowledge.png" alt="" className="w-full h-full object-cover opacity-[0.06] dark:opacity-[0.12]" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/95 to-background/80" />
        </div>

        <div className="max-w-5xl mx-auto">
          <p className="text-accent font-mono text-xs mb-4 tracking-widest uppercase font-semibold">
            Research Ontology
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-black tracking-tight mb-5 leading-tight">
            Your knowledge compounds.{" "}
            <span className="text-accent">Every session builds on the last.</span>
          </h2>
          <p className="text-muted text-lg mb-12 max-w-2xl leading-relaxed">
            Open Research automatically builds a structured knowledge graph as you work.
            Every paper read, claim made, finding extracted, and method discovered gets
            captured as connected, evidence-traced notes — not flat files.
          </p>

          <div className="grid lg:grid-cols-2 gap-8 mb-12">
            {/* Left: How it works */}
            <div className="space-y-6">
              <h3 className="font-display text-xl font-bold">How it works</h3>
              <div className="space-y-4">
                <div className="flex gap-4 items-start">
                  <div className="shrink-0 w-8 h-8 rounded-full bg-accent/10 border border-accent/25 flex items-center justify-center font-mono text-accent text-xs font-bold">1</div>
                  <div>
                    <p className="font-semibold text-[15px] mb-1">After each turn</p>
                    <p className="text-sm text-muted leading-relaxed">A background ontology manager extracts knowledge from the conversation and structures it into typed notes and edges.</p>
                  </div>
                </div>
                <div className="flex gap-4 items-start">
                  <div className="shrink-0 w-8 h-8 rounded-full bg-accent/10 border border-accent/25 flex items-center justify-center font-mono text-accent text-xs font-bold">2</div>
                  <div>
                    <p className="font-semibold text-[15px] mb-1">Before each turn</p>
                    <p className="text-sm text-muted leading-relaxed">A relevance agent selects notes related to your current question and injects them as context — you always have what you need.</p>
                  </div>
                </div>
                <div className="flex gap-4 items-start">
                  <div className="shrink-0 w-8 h-8 rounded-full bg-accent/10 border border-accent/25 flex items-center justify-center font-mono text-accent text-xs font-bold">3</div>
                  <div>
                    <p className="font-semibold text-[15px] mb-1">During a turn</p>
                    <p className="text-sm text-muted leading-relaxed">The agent queries the ontology for evidence, contradictions, and connections across everything you&apos;ve ever researched.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: What it captures */}
            <div>
              <h3 className="font-display text-xl font-bold mb-6">What it captures</h3>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { kind: "source", desc: "Papers, URLs, datasets" },
                  { kind: "finding", desc: "Results from sources" },
                  { kind: "claim", desc: "Arguments & assertions" },
                  { kind: "question", desc: "Open gaps & unknowns" },
                  { kind: "method", desc: "Techniques & approaches" },
                  { kind: "insight", desc: "Cross-finding synthesis" },
                ].map((n) => (
                  <div key={n.kind} className="p-3 rounded-lg bg-card border border-border">
                    <code className="text-accent text-xs font-mono">{n.kind}</code>
                    <p className="text-xs text-muted mt-1">{n.desc}</p>
                  </div>
                ))}
              </div>

              <div className="mt-6 p-4 rounded-lg bg-card border border-border">
                <p className="text-xs text-muted-soft mb-2 font-mono uppercase tracking-wider">Connections</p>
                <div className="flex flex-wrap gap-2">
                  {["supports", "contradicts", "derived-from", "relates-to"].map((edge) => (
                    <span key={edge} className="px-2 py-1 rounded-md bg-accent/10 text-accent text-xs font-mono">
                      {edge}
                    </span>
                  ))}
                </div>
                <p className="text-xs text-muted mt-2 leading-relaxed">
                  Each edge has a strength (strong / moderate / weak) and a context explaining <em>why</em> the connection exists.
                </p>
              </div>
            </div>
          </div>

          {/* Terminal example */}
          <div className="rounded-xl bg-card border border-border p-5 font-mono text-sm max-w-2xl">
            <div className="text-muted-soft mb-3 text-xs">$ open-research</div>
            <div className="space-y-1.5">
              <div><span className="text-accent">&gt; </span><span className="text-foreground">/ontology claims</span></div>
              <div className="text-muted pl-4">
                <div className="mb-1"><span className="text-emerald-400">■</span> <span className="text-foreground">Efficient attention achieves 2-4× speedup</span> <span className="text-accent/60">[supported · 3 evidence]</span></div>
                <div className="mb-1"><span className="text-amber-400">■</span> <span className="text-foreground">Linear attention preserves quality</span> <span className="text-amber-400/60">[questioned · 1 contradicts]</span></div>
                <div><span className="text-emerald-400">■</span> <span className="text-foreground">Flash attention is memory-optimal</span> <span className="text-accent/60">[established · 5 evidence]</span></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <hr className="section-rule" />

      {/* ━━━ SKILLS SHOWCASE ━━━ */}
      <section id="skills" className="px-6 py-28 dot-grid">
        <div className="max-w-5xl mx-auto">
          <p className="text-accent font-mono text-xs mb-4 tracking-widest uppercase font-semibold">
            Built-in skills
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-black tracking-tight mb-5 leading-tight">
            Research methodology, encoded.
          </h2>
          <p className="text-muted text-lg mb-16 max-w-2xl leading-relaxed">
            Each skill encapsulates expert research practices. These are not prompt wrappers.
            They are structured workflows that a principal investigator would recognize.
          </p>

          <SkillsShowcase />
        </div>
      </section>

      <hr className="section-rule" />

      {/* ━━━ HOW IT WORKS ━━━ */}
      <section className="px-6 py-28">
        <div className="max-w-4xl mx-auto">
          <p className="text-accent font-mono text-xs mb-4 tracking-widest uppercase font-semibold">
            Getting started
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-black tracking-tight mb-16 leading-tight">
            Three commands to grounded research.
          </h2>

          <div className="space-y-10">
            {/* Step 1 */}
            <div className="flex gap-6 items-start animate-fade-in-up" style={{ animationDelay: "0ms" }}>
              <div className="shrink-0 step-number w-11 h-11 rounded-full bg-accent/10 border-2 border-accent/25 flex items-center justify-center font-mono text-accent text-sm font-bold">
                1
              </div>
              <div className="flex-1 pt-1.5">
                <h3 className="font-display text-xl font-bold mb-2">Initialize your workspace</h3>
                <p className="text-muted text-[15px] mb-4 leading-relaxed">
                  Create a structured research workspace with directories for sources,
                  notes, papers, and experiments. Everything stays local.
                </p>
                <div className="rounded-lg bg-card border border-border p-4 font-mono text-sm">
                  <span className="text-emerald-400">$ </span>
                  <span className="text-foreground">open-research</span>
                  <br />
                  <span className="text-accent">&gt; </span>
                  <span className="text-accent">/init</span>
                  <span className="text-muted ml-4">-- workspace/ with sources/, notes/, papers/, experiments/</span>
                </div>
              </div>
            </div>

            {/* Step 2 */}
            <div className="flex gap-6 items-start animate-fade-in-up" style={{ animationDelay: "100ms" }}>
              <div className="shrink-0 step-number w-11 h-11 rounded-full bg-accent/10 border-2 border-accent/25 flex items-center justify-center font-mono text-accent text-sm font-bold">
                2
              </div>
              <div className="flex-1 pt-1.5">
                <h3 className="font-display text-xl font-bold mb-2">Ask your research question</h3>
                <p className="text-muted text-[15px] mb-4 leading-relaxed">
                  The agent searches across arXiv, Semantic Scholar, and OpenAlex.
                  It reads papers, assesses methodology, and synthesizes findings autonomously.
                </p>
                <div className="rounded-lg bg-card border border-border p-4 font-mono text-sm">
                  <span className="text-emerald-400">$ </span>
                  <span className="text-foreground">What are the failure modes of RLHF in language models?</span>
                  <br />
                  <br />
                  <span className="text-amber-500/80">  ~ </span>
                  <span className="text-amber-500/80">Searching arXiv, Semantic Scholar... found 64 papers</span>
                  <br />
                  <span className="text-amber-500/80">  ~ </span>
                  <span className="text-amber-500/80">Reading top 12 by citation count and methodological rigor...</span>
                </div>
              </div>
            </div>

            {/* Step 3 */}
            <div className="flex gap-6 items-start animate-fade-in-up" style={{ animationDelay: "200ms" }}>
              <div className="shrink-0 step-number w-11 h-11 rounded-full bg-accent/10 border-2 border-accent/25 flex items-center justify-center font-mono text-accent text-sm font-bold">
                3
              </div>
              <div className="flex-1 pt-1.5">
                <h3 className="font-display text-xl font-bold mb-2">Get citable, grounded results</h3>
                <p className="text-muted text-[15px] mb-4 leading-relaxed">
                  Analysis, structured notes, and BibTeX entries are saved directly to your workspace.
                  Everything is traceable to real papers. No hallucinated citations.
                </p>
                <div className="rounded-lg bg-card border border-border p-4 font-mono text-sm">
                  <span className="text-accent">&gt; </span>
                  <span className="text-accent">Analysis complete. Saved to workspace:</span>
                  <br />
                  <span className="text-muted">  notes/rlhf-failure-modes.md</span>
                  <span className="text-muted-soft ml-3">-- structured analysis with evidence grades</span>
                  <br />
                  <span className="text-muted">  sources/rlhf-papers.bib</span>
                  <span className="text-muted-soft ml-3">-- 64 verified BibTeX entries</span>
                  <br />
                  <span className="text-muted">  notes/rlhf-taxonomy.md</span>
                  <span className="text-muted-soft ml-3">-- comparison table across 12 key papers</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <hr className="section-rule" />

      {/* ━━━ VISUAL DIVIDER ━━━ */}
      <div className="w-full h-48 sm:h-64 overflow-hidden relative">
        <img src="/images/ocean-path.png" alt="" className="w-full h-full object-cover opacity-60 dark:opacity-80" />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background" />
      </div>

      {/* ━━━ INSTALL ━━━ */}
      <section id="install" className="px-6 py-28 dot-grid">
        <div className="max-w-4xl mx-auto">
          <p className="text-accent font-mono text-xs mb-4 tracking-widest uppercase font-semibold">
            Install
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-black tracking-tight mb-5 leading-tight">
            Start researching in 10 seconds.
          </h2>
          <p className="text-muted text-lg mb-12 max-w-2xl leading-relaxed">
            One global install. Works anywhere Node.js runs.
            Then launch, authenticate, and go.
          </p>

          <InstallTabs />

          {/* Quick start */}
          <div className="mt-16 p-6 sm:p-8 rounded-xl bg-card border border-border max-w-2xl">
            <h3 className="font-display font-bold text-lg mb-5">Quick start</h3>
            <div className="space-y-4 font-mono text-sm">
              <div className="flex items-start gap-4">
                <span className="text-muted-soft shrink-0 w-5 text-right text-[13px]">1.</span>
                <div>
                  <span className="text-emerald-400">$ </span>
                  <span className="text-foreground">open-research</span>
                  <span className="text-muted ml-4">-- launch the agent</span>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <span className="text-muted-soft shrink-0 w-5 text-right text-[13px]">2.</span>
                <div>
                  <span className="text-accent">&gt; </span>
                  <span className="text-accent">/auth</span>
                  <span className="text-muted ml-4">-- authenticate with your API key</span>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <span className="text-muted-soft shrink-0 w-5 text-right text-[13px]">3.</span>
                <div>
                  <span className="text-accent">&gt; </span>
                  <span className="text-accent">/init</span>
                  <span className="text-muted ml-4">-- initialize your research workspace</span>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <span className="text-muted-soft shrink-0 w-5 text-right text-[13px]">4.</span>
                <div>
                  <span className="text-foreground">Start asking research questions.</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <hr className="section-rule" />

      {/* ━━━ TRUST / OPEN SOURCE ━━━ */}
      <section className="relative px-6 py-28 overflow-hidden">
        {/* Background: crystallized knowledge */}
        <div className="absolute inset-0 -z-10">
          <img src="/images/crystal-knowledge.png" alt="" className="w-full h-full object-cover opacity-[0.08] dark:opacity-[0.15]" />
          <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/90 to-background" />
        </div>
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-display text-3xl sm:text-4xl font-black tracking-tight mb-5 leading-tight">
              Open source. Local-first.{" "}
              <span className="text-muted">No data leaves your machine.</span>
            </h2>
            <p className="text-muted text-lg max-w-xl mx-auto leading-relaxed">
              MIT licensed. No telemetry. No cloud dependency. Every paper search,
              every analysis, every draft stays in your local workspace.
            </p>
          </div>

          {/* Trust pillars */}
          <div className="grid sm:grid-cols-3 gap-6 max-w-3xl mx-auto mb-12">
            <div className="text-center p-6 rounded-xl border border-border bg-card feature-card">
              <div className="w-12 h-12 rounded-full bg-accent/10 border border-accent/20 flex items-center justify-center mx-auto mb-4">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-accent">
                  <path d="M12 2L2 7l10 5 10-5-10-5z" />
                  <path d="M2 17l10 5 10-5" />
                  <path d="M2 12l10 5 10-5" />
                </svg>
              </div>
              <h4 className="font-display font-bold text-base mb-2">Fully Open Source</h4>
              <p className="text-sm text-muted leading-relaxed">MIT licensed. Read every line of code. Fork it, extend it, make it yours.</p>
            </div>
            <div className="text-center p-6 rounded-xl border border-border bg-card feature-card">
              <div className="w-12 h-12 rounded-full bg-accent/10 border border-accent/20 flex items-center justify-center mx-auto mb-4">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-accent">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  <polyline points="9 12 11 14 15 10" />
                </svg>
              </div>
              <h4 className="font-display font-bold text-base mb-2">Local-First</h4>
              <p className="text-sm text-muted leading-relaxed">Everything runs on your machine. Your research stays your research.</p>
            </div>
            <div className="text-center p-6 rounded-xl border border-border bg-card feature-card">
              <div className="w-12 h-12 rounded-full bg-accent/10 border border-accent/20 flex items-center justify-center mx-auto mb-4">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-accent">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                  <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                </svg>
              </div>
              <h4 className="font-display font-bold text-base mb-2">Zero Telemetry</h4>
              <p className="text-sm text-muted leading-relaxed">No data collection. No tracking. No analytics. Just research.</p>
            </div>
          </div>

          {/* CTA badges */}
          <div className="flex flex-wrap gap-3 justify-center">
            <a
              href="https://github.com/gangj277/open-research"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-border bg-card text-sm font-mono text-muted hover:text-foreground hover:border-accent/30 transition-colors"
            >
              <GitHubIcon className="w-4 h-4" />
              Star on GitHub
            </a>
            <a
              href="https://www.npmjs.com/package/open-research"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-border bg-card text-sm font-mono text-muted hover:text-foreground hover:border-accent/30 transition-colors"
            >
              <NpmIcon />
              open-research on npm
            </a>
          </div>
        </div>
      </section>

      {/* ━━━ FOOTER ━━━ */}
      <footer className="px-6 py-16 border-t border-border bg-footer-bg">
        <div className="max-w-6xl mx-auto">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-14">

            {/* Brand */}
            <div className="lg:col-span-1">
              <div className="flex items-center gap-2.5 mb-4">
                <div className="w-7 h-7 rounded bg-accent/10 border border-accent/20 flex items-center justify-center">
                  <span className="text-accent font-mono text-[11px] font-bold tracking-tight">OR</span>
                </div>
                <span className="font-display font-bold text-[15px] tracking-tight">Open Research</span>
              </div>
              <p className="text-sm text-muted leading-relaxed mb-5">
                Your AI research director in the terminal.
                Open source, local-first, built for academic researchers.
              </p>
              {/* Install in footer */}
              <div className="flex items-center gap-2 rounded-lg bg-card border border-border px-3 py-2 max-w-xs">
                <span className="text-emerald-500 font-mono text-xs select-none">$</span>
                <code className="flex-1 font-mono text-xs text-foreground">
                  npm install -g open-research
                </code>
                <CopyButton text="npm install -g open-research" />
              </div>
            </div>

            {/* Product */}
            <div>
              <h4 className="font-semibold text-sm mb-4 text-foreground">Product</h4>
              <ul className="space-y-2.5">
                <li><a href="#lifecycle" className="text-sm text-muted hover:text-foreground transition-colors">Research Lifecycle</a></li>
                <li><a href="#skills" className="text-sm text-muted hover:text-foreground transition-colors">Built-in Skills</a></li>
                <li><a href="#install" className="text-sm text-muted hover:text-foreground transition-colors">Installation</a></li>
              </ul>
            </div>

            {/* Resources */}
            <div>
              <h4 className="font-semibold text-sm mb-4 text-foreground">Resources</h4>
              <ul className="space-y-2.5">
                <li>
                  <a href="https://github.com/gangj277/open-research" target="_blank" rel="noopener noreferrer" className="text-sm text-muted hover:text-foreground transition-colors">
                    GitHub Repository
                  </a>
                </li>
                <li>
                  <a href="https://www.npmjs.com/package/open-research" target="_blank" rel="noopener noreferrer" className="text-sm text-muted hover:text-foreground transition-colors">
                    npm Package
                  </a>
                </li>
                <li>
                  <a href="https://github.com/gangj277/open-research/blob/main/LICENSE" target="_blank" rel="noopener noreferrer" className="text-sm text-muted hover:text-foreground transition-colors">
                    MIT License
                  </a>
                </li>
              </ul>
            </div>

            {/* Community */}
            <div>
              <h4 className="font-semibold text-sm mb-4 text-foreground">Community</h4>
              <ul className="space-y-2.5">
                <li>
                  <a href="https://github.com/gangj277/open-research/issues" target="_blank" rel="noopener noreferrer" className="text-sm text-muted hover:text-foreground transition-colors">
                    Report an Issue
                  </a>
                </li>
                <li>
                  <a href="https://github.com/gangj277/open-research/discussions" target="_blank" rel="noopener noreferrer" className="text-sm text-muted hover:text-foreground transition-colors">
                    Discussions
                  </a>
                </li>
                <li>
                  <a href="https://github.com/gangj277/open-research/blob/main/CONTRIBUTING.md" target="_blank" rel="noopener noreferrer" className="text-sm text-muted hover:text-foreground transition-colors">
                    Contributing Guide
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-muted-soft">
              Open Research is open-source software under the MIT License.
            </p>
            <div className="flex items-center gap-1">
              <span className="text-xs text-muted-soft">Built for researchers who think in hypotheses, not functions.</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
