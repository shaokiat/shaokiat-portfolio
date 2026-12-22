import Reveal from "./Reveal";
import CoverageBar from "./CoverageBar";

const points = [
    { title: "Stakeholder management", color: "var(--tile-blue)", body: "Scoped with engineers using downtime data. Report gains to sponsors." },
    { title: "Production delivery", color: "var(--tile-violet)", body: "Took it from prototype to live dashboards, rolling out in phases." },
    { title: "Agent workflows & MCP", color: "var(--tile-green)", body: "Agent skills cut onboarding from 3 weeks to 1. MCP servers in progress." },
];

const flagshipStack = ["Python", "scikit-learn", "BigQuery", "Cloud Run", "Angular", "MCP", "Agent skills"];

const projects = [
    {
        name: "Qualification time reduction",
        kind: "Process modelling",
        status: "First workstations live",
        color: "var(--tile-orange)",
        summary: "Modelled how manufacturing engineers qualify tools.",
        highlight: "My UI simulates a qual so they can decide whether to skip it.",
        stack: ["Angular", "FastAPI"],
    },
    {
        name: "Second brain for coding agents",
        kind: "Developer tooling · Context engineering",
        status: "Shared",
        color: "var(--tile-blue)",
        summary: "Obsidian with OpenCode and Claude Code keeps minutes, tasks and project notes as agent context.",
        highlight: "Used it to map retrieval for a root-cause analysis agent.",
        stack: ["Claude Code", "OpenCode", "Obsidian", "Markdown"],
    },
];

const kindClass = "text-xs font-bold tracking-[0.08em] uppercase";

function Stack({ items }: { items: string[] }) {
    if (items.length === 0) return null;
    return (
        <ul aria-label="Tech stack" className="flex flex-wrap gap-1.5">
            {items.map((item) => (
                <li key={item} className="rounded-md border border-border bg-raised/60 px-2 py-0.5 font-mono text-xs text-foreground/85">
                    {item}
                </li>
            ))}
        </ul>
    );
}

export default function SelectedWork() {
    return (
        <Reveal as="section" id="work" className="relative mx-auto max-w-[1160px] px-6 sm:px-8 pt-20 scroll-mt-20">
            <div aria-hidden="true" className="pointer-events-none absolute -z-10 left-1/2 top-40 -translate-x-1/2 w-[720px] h-[420px] rounded-full bg-gradient-to-r from-blue-600/15 via-indigo-500/10 to-purple-600/15 blur-3xl" />

            <p className="eyebrow mb-2">Selected work</p>
            <h2 className="text-[32px] font-extrabold leading-[1.15]">Projects I led at Micron</h2>

            {/* 1px gradient edge around the flagship card */}
            <article className="mt-6 rounded-[22px] p-px bg-gradient-to-br from-blue-400/45 via-purple-400/30 to-emerald-300/30 shadow-[0_0_60px_-30px_rgba(129,140,248,0.35)]">
                <div className="rounded-[21px] bg-card p-6 sm:px-7 bg-[radial-gradient(600px_300px_at_0%_0%,rgba(59,130,246,0.09),transparent_70%),radial-gradient(600px_340px_at_100%_100%,rgba(168,85,247,0.09),transparent_70%)]">
                    <div className="flex flex-col lg:flex-row lg:items-center gap-x-10 gap-y-5">
                        <div className="lg:flex-1">
                            <div className={kindClass} style={{ color: "var(--tile-green)" }}>ML in production · Delivery project lead</div>
                            <h3 className="mt-1 text-[26px] font-extrabold leading-tight">Predictive maintenance</h3>
                            <div className="mt-1 flex items-center gap-2 text-[13px] font-semibold text-good">
                                <span aria-hidden="true" className="relative flex w-2 h-2">
                                    <span className="absolute inline-flex w-full h-full rounded-full bg-current opacity-60 motion-safe:animate-ping" />
                                    <span className="relative inline-flex w-2 h-2 rounded-full bg-current" />
                                </span>
                                Live in production
                            </div>
                            <p className="mt-2 max-w-[420px] text-sm text-foreground/85 leading-relaxed">
                                Predicts part wear so engineers can replace critical parts before they fail.
                            </p>
                        </div>

                        <div className="lg:flex-1">
                            <p className="text-[13px] text-foreground/85">
                                <span className="mr-1 text-4xl font-extrabold bg-gradient-to-r from-blue-300 to-purple-300 bg-clip-text text-transparent">30%</span>
                                of bottleneck workstations covered
                            </p>
                            <CoverageBar now={30} target={80} targetLabel="80% by FY2027" />
                            <p className="mt-1 text-[13px] text-muted-foreground">
                                Targeting <strong style={{ color: "var(--tile-green)" }}>more availability</strong> on bottleneck tools.*
                            </p>
                        </div>
                    </div>

                    <ul className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-y-5">
                        {points.map((p) => (
                            <li key={p.title} className="relative border-t-2 pt-3 md:pr-4" style={{ borderColor: p.color }}>
                                <span aria-hidden="true" className="absolute -top-1.5 left-0 w-2.5 h-2.5 rounded-full" style={{ background: p.color, boxShadow: `0 0 10px ${p.color}` }} />
                                <div className="text-sm font-bold" style={{ color: p.color }}>{p.title}</div>
                                <p className="mt-0.5 text-[13px] text-foreground/85 leading-relaxed">{p.body}</p>
                            </li>
                        ))}
                    </ul>

                    <div className="mt-4 border-t border-border pt-3">
                        <Stack items={flagshipStack} />
                    </div>

                    <p className="mt-3 text-[11px] text-muted-foreground">
                        *Estimated at about USD 200M in added wafer output, at 80% coverage. A projection, not yet realised.
                    </p>
                </div>
            </article>

            <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                {projects.map((p) => (
                    <article key={p.name} className="rounded-2xl border border-border border-t-2 bg-card/70 backdrop-blur-sm px-5 py-4 flex flex-col" style={{ borderTopColor: p.color }}>
                        <div className={kindClass} style={{ color: p.color }}>{p.kind}</div>
                        <div className="mt-1 flex flex-wrap items-baseline gap-x-3">
                            <h3 className="text-lg font-extrabold leading-tight">{p.name}</h3>
                            <span className="text-xs font-semibold text-good">● {p.status}</span>
                        </div>
                        <p className="mt-1 text-sm text-muted-foreground leading-relaxed">
                            {p.summary} <strong className="text-foreground">{p.highlight}</strong>
                        </p>
                        <div className="mt-auto pt-3">
                            <Stack items={p.stack} />
                        </div>
                    </article>
                ))}
            </div>
        </Reveal>
    );
}
