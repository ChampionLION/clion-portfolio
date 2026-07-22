import { createFileRoute } from "@tanstack/react-router";
import type { ReactNode } from "react";

export const Route = createFileRoute("/")({
  component: Index,
});

const skills = [
  "Python", "Agentic AI", "Whisper", "Fusion 360", "Flask", "Deepgram",
  "SolidWorks", "Local LLMs", "NLP", "Prompt Engineering", "JavaScript",
  "Workflow Automation", "Hugging Face", "spaCy", "REST APIs", "Blender",
];

const workflow = [
  { n: "01", t: "Understand the system", d: "Trace inputs, outputs, and hidden dependencies before writing a line." },
  { n: "02", t: "Modularize", d: "Small, replaceable nodes. Nothing owns more than one concern." },
  { n: "03", t: "Map dependencies", d: "Draw the graph. If it can't be drawn, it can't be shipped." },
  { n: "04", t: "Automate repetition", d: "Any action performed twice becomes a script. No exceptions." },
  { n: "05", t: "Connect nodes", d: "Wire modules through clean contracts — messages, not shared state." },
  { n: "06", t: "Iterate iteratively", d: "Ship, measure, refactor. The architecture is never finished." },
];

const projects = [
  {
    tag: "Web · Production",
    title: "Optimum Edge Solutions",
    body: "Full-scale commercial web deployment engineered from scratch — end-to-end production pipeline, live on Namecheap.",
    stack: ["Flask", "JS", "Deployment"],
  },
  {
    tag: "Platform · Live",
    title: "Envo Peace Hub",
    body: "Custom hub platform for Spotless Digital Tech. Bespoke architecture, custom domains, serverless environments.",
    stack: ["Architecture", "DNS", "Ops"],
  },
  {
    tag: "Product · Concept",
    title: "SkillForge",
    body: "Adaptive learning architecture with dynamic progression mechanics and streamlined onboarding.",
    stack: ["UX", "Systems", "Stats"],
  },
  {
    tag: "AI · Active",
    title: "Mini Jarvis",
    body: "Persistent Android AI companion. Offline voice, modular memory and learning engines, local LLM core.",
    stack: ["Android", "Local LLM", "Voice"],
  },
  {
    tag: "Pipeline",
    title: "AI Lecture Platform",
    body: "Virtual classrooms → structured resources. Whisper + Deepgram transcription, Sumy/spaCy summarization, PDF/Word compilation.",
    stack: ["Whisper", "spaCy", "PDF"],
  },
  {
    tag: "Creative Ops",
    title: "Creative Workflow Gen",
    body: "High-volume automated brand pipelines — AI fashion visualization, algorithmic prompting, social sync.",
    stack: ["Diffusion", "Prompts", "Automation"],
  },
];

const experience = [
  { org: "Spotless Digital Technology", role: "Specialist", years: "Current",
    bullets: ["Architected Optimum Edge Solutions and Envo Peace Hub end-to-end.", "Managed server deployment and domain configuration."] },
  { org: "Bestpen Agency", role: "AI Specialist · Core Member", years: "—",
    bullets: ["Integrated AI workflows and automated pipelines across agency ops.", "Developed prompt engineering strategies and AI-assisted content."] },
  { org: "Tropical Naturals Ltd", role: "Technical Intern", years: "—",
    bullets: ["Led 3D CAD modelling for complex physical product designs.", "Produced precise engineering blueprints for manufacturing."] },
  { org: "Private Client", role: "Media Manager", years: "—",
    bullets: ["Full-stack social media strategy and account management.", "Optimized content pipelines and engagement systems."] },
  { org: "Digprom Technology", role: "Software Developer", years: "—",
    bullets: ["Engineered StreetEcho Online Radio platform.", "Executed web migrations and SEO optimization."] },
];

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      {/* Top status bar */}
      <header className="sticky top-0 z-30 border-b border-border/60 bg-background/80 backdrop-blur">
        <div className="mx-auto flex max-w-[1400px] items-center justify-between px-6 py-3 font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
          <div className="flex items-center gap-3">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-primary shadow-[0_0_10px_var(--primary)]" />
            <span className="text-foreground/80">CHAMPIONLION / SYS</span>
            <span className="hidden sm:inline">— online</span>
          </div>
          <nav className="hidden gap-6 md:flex">
            <a href="#work" className="hover:text-primary">Work</a>
            <a href="#protocol" className="hover:text-primary">Protocol</a>
            <a href="#arsenal" className="hover:text-primary">Arsenal</a>
            <a href="#history" className="hover:text-primary">History</a>
            <a href="#contact" className="hover:text-primary">Contact</a>
          </nav>
          <div className="hidden font-mono text-[11px] text-muted-foreground sm:block">
            v2.0 · Lagos / Remote
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border/60">
        <div className="pointer-events-none absolute inset-0 opacity-[0.35]"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px)",
            backgroundSize: "56px 56px",
            maskImage: "radial-gradient(ellipse at 30% 20%, black 40%, transparent 75%)",
          }} />
        <div className="mx-auto grid max-w-[1400px] gap-10 px-6 py-24 md:grid-cols-12 md:py-32">
          <div className="md:col-span-8">
            <div className="mb-8 font-mono text-[11px] uppercase tracking-[0.24em] text-primary">
              <span className="opacity-60">[01]</span>&nbsp; AI Systems Architect · Modular by design
            </div>
            <h1 className="font-display text-[clamp(3rem,8vw,7rem)] leading-[0.95] tracking-[-0.02em]">
              Afolayan
              <br />
              <span className="italic text-primary">Champion</span>
              <br />
              Olaitan.
            </h1>
            <p className="mt-10 max-w-xl border-l-2 border-primary/70 pl-5 text-lg leading-relaxed text-muted-foreground">
              I don't build isolated apps. I architect intelligent, human-centric
              systems that <span className="text-foreground">reason, remember, plan,</span>
              and act — bridging AI into the seams of everyday life.
            </p>
            <div className="mt-10 flex flex-wrap gap-3 font-mono text-xs">
              <a href="#work"
                 className="group inline-flex items-center gap-2 border border-primary bg-primary px-5 py-3 uppercase tracking-[0.18em] text-primary-foreground transition hover:bg-transparent hover:text-primary">
                See the work <span aria-hidden>→</span>
              </a>
              <a href="#contact"
                 className="inline-flex items-center gap-2 border border-border px-5 py-3 uppercase tracking-[0.18em] text-foreground transition hover:border-primary hover:text-primary">
                Open a channel
              </a>
            </div>
          </div>
          <aside className="md:col-span-4 md:pt-6">
            <div className="border border-border/70 bg-muted/40 p-6 font-mono text-xs text-muted-foreground">
              <div className="mb-4 flex items-center justify-between text-[10px] uppercase tracking-[0.2em]">
                <span className="text-primary">// status</span>
                <span>runtime · stable</span>
              </div>
              <dl className="space-y-3">
                <Row k="focus" v="Agentic AI · Local LLMs" />
                <Row k="stack" v="Python · Flask · JS · Android" />
                <Row k="craft" v="Fusion 360 · SolidWorks" />
                <Row k="ops" v="Deploy · Domains · SEO" />
                <Row k="based" v="Nigeria — remote-first" />
              </dl>
              <div className="mt-6 border-t border-border/60 pt-4">
                <div className="text-[10px] uppercase tracking-[0.2em] text-primary">now shipping</div>
                <div className="mt-1 text-foreground">Mini Jarvis · offline Android AI companion</div>
              </div>
            </div>
          </aside>
        </div>

        {/* Marquee */}
        <div className="border-t border-border/60 bg-muted/30">
          <div className="flex overflow-hidden py-4">
            <div className="flex shrink-0 animate-[marquee_40s_linear_infinite] gap-12 pr-12 font-mono text-sm uppercase tracking-[0.2em] text-muted-foreground">
              {[...skills, ...skills].map((s, i) => (
                <span key={i} className={i % 3 === 0 ? "text-primary" : ""}>
                  {s} <span className="text-border">·</span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Protocol / Workflow */}
      <section id="protocol" className="border-b border-border/60">
        <div className="mx-auto max-w-[1400px] px-6 py-24">
          <SectionHead index="02" kicker="System Protocol" title="How I build." />
          <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
            Flexible architectures that grow over time. Modularity, maintainability,
            and aggressive automation — in that order.
          </p>
          <div className="mt-14 grid gap-px border border-border/60 bg-border/60 sm:grid-cols-2 lg:grid-cols-3">
            {workflow.map((s) => (
              <div key={s.n} className="group relative bg-background p-8 transition hover:bg-muted/30">
                <div className="mb-6 flex items-baseline justify-between">
                  <span className="font-display text-5xl text-primary">{s.n}</span>
                  <span className="h-px w-16 bg-border transition group-hover:bg-primary" />
                </div>
                <h3 className="mb-2 font-display text-2xl">{s.t}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="work" className="border-b border-border/60">
        <div className="mx-auto max-w-[1400px] px-6 py-24">
          <SectionHead index="03" kicker="Core Deployments" title="Selected work." />
          <div className="mt-14 grid gap-px border border-border/60 bg-border/60 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((p) => (
              <article key={p.title} className="group flex flex-col bg-background p-8 transition hover:bg-muted/30">
                <div className="mb-6 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.2em] text-primary">
                  <span>{p.tag}</span>
                  <span className="text-muted-foreground transition group-hover:text-primary">→</span>
                </div>
                <h3 className="mb-3 font-display text-3xl leading-tight">{p.title}</h3>
                <p className="mb-6 flex-1 text-sm leading-relaxed text-muted-foreground">{p.body}</p>
                <div className="flex flex-wrap gap-2 border-t border-border/60 pt-4 font-mono text-[11px] text-muted-foreground">
                  {p.stack.map((s) => <span key={s}>{s}</span>).reduce<ReactNode[]>((acc, el, i) => {
                    if (i > 0) acc.push(<span key={`d${i}`} className="text-border">/</span>);
                    acc.push(el);
                    return acc;
                  }, [])}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Arsenal */}
      <section id="arsenal" className="border-b border-border/60">
        <div className="mx-auto max-w-[1400px] px-6 py-24">
          <div className="grid gap-16 md:grid-cols-12">
            <div className="md:col-span-4">
              <SectionHead index="04" kicker="Tech Arsenal" title="Tools of trade." />
              <p className="mt-6 text-muted-foreground">
                A working set — chosen for how well it composes, not because it's fashionable.
              </p>
            </div>
            <div className="md:col-span-8">
              {[
                { g: "Languages & Frameworks", items: ["Python", "JavaScript", "HTML5 / CSS3", "Flask", "REST APIs", "Android"] },
                { g: "AI & NLP", items: ["Whisper", "Deepgram", "AssemblyAI", "Hugging Face", "spaCy / NLTK", "Local LLMs", "Agentic AI", "TextRank / LexRank", "Prompt Engineering"] },
                { g: "Design & Craft", items: ["Autodesk Fusion 360", "SolidWorks", "Blender", "Adobe Premiere Pro", "CapCut"] },
                { g: "Ops", items: ["Git / GitHub", "Namecheap Deployment", "SEO"] },
              ].map((g) => (
                <div key={g.g} className="mb-8 border-t border-border/60 pt-6">
                  <div className="mb-4 font-mono text-[11px] uppercase tracking-[0.2em] text-primary">{g.g}</div>
                  <div className="flex flex-wrap gap-2">
                    {g.items.map((t) => (
                      <span key={t} className="border border-border px-3 py-1.5 font-mono text-xs text-foreground/90 transition hover:border-primary hover:text-primary">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Experience */}
      <section id="history" className="border-b border-border/60">
        <div className="mx-auto max-w-[1400px] px-6 py-24">
          <SectionHead index="05" kicker="Operational History" title="Where I've built." />
          <ol className="mt-14 border-t border-border/60">
            {experience.map((e) => (
              <li key={e.org} className="grid gap-6 border-b border-border/60 py-8 md:grid-cols-12 md:gap-10">
                <div className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground md:col-span-2">{e.years}</div>
                <div className="md:col-span-4">
                  <h3 className="font-display text-2xl leading-tight">{e.org}</h3>
                  <div className="mt-1 font-mono text-xs uppercase tracking-[0.2em] text-primary">// {e.role}</div>
                </div>
                <ul className="space-y-2 text-muted-foreground md:col-span-6">
                  {e.bullets.map((b) => (
                    <li key={b} className="flex gap-3">
                      <span className="mt-2 h-px w-4 shrink-0 bg-primary" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="relative overflow-hidden">
        <div className="mx-auto max-w-[1400px] px-6 py-32">
          <div className="font-mono text-[11px] uppercase tracking-[0.24em] text-primary">
            <span className="opacity-60">[06]</span> Open channel
          </div>
          <h2 className="mt-6 font-display text-[clamp(2.5rem,7vw,6rem)] leading-[0.95] tracking-[-0.02em]">
            Let's build something that <span className="italic text-primary">actually thinks.</span>
          </h2>
          <div className="mt-12 grid gap-4 font-mono text-sm md:grid-cols-3">
            <ContactCard label="Email" value="champion@architect.dev" />
            <ContactCard label="GitHub" value="github.com/championlion" />
            <ContactCard label="Location" value="Lagos, Nigeria · Remote" />
          </div>
        </div>
        <footer className="border-t border-border/60">
          <div className="mx-auto flex max-w-[1400px] flex-col items-start justify-between gap-3 px-6 py-6 font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground md:flex-row md:items-center">
            <div>© {new Date().getFullYear()} Afolayan Champion Olaitan</div>
            <div>Architected — not assembled.</div>
          </div>
        </footer>
      </section>
    </div>
  );
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex items-baseline justify-between gap-4 border-b border-border/40 pb-2">
      <dt className="text-[10px] uppercase tracking-[0.2em]">{k}</dt>
      <dd className="text-right text-foreground">{v}</dd>
    </div>
  );
}

function SectionHead({ index, kicker, title }: { index: string; kicker: string; title: string }) {
  return (
    <div>
      <div className="font-mono text-[11px] uppercase tracking-[0.24em] text-primary">
        <span className="opacity-60">[{index}]</span> {kicker}
      </div>
      <h2 className="mt-5 font-display text-[clamp(2.25rem,5vw,4.5rem)] leading-[0.95] tracking-[-0.02em]">
        {title}
      </h2>
    </div>
  );
}

function ContactCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="group flex items-center justify-between border border-border p-5 transition hover:border-primary">
      <div>
        <div className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">{label}</div>
        <div className="mt-1 text-foreground">{value}</div>
      </div>
      <span className="text-primary opacity-0 transition group-hover:opacity-100">→</span>
    </div>
  );
}
