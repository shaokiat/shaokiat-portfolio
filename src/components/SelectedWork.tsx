import Reveal from "./Reveal";

type Project = {
    name: string;
    kind: string;
    status: string;
    statusColor: string;
    color: string;
    summary: string;
    result: string;
    stack: string;
};

const projects: Project[] = [
    {
        name: "Predictive maintenance",
        kind: "ML in production",
        status: "Live in production",
        statusColor: "text-good",
        color: "var(--tile-green)",
        summary: "Predicts part wear so engineers replace each part at the right time.",
        result: "Saves about USD 2M a year",
        stack: "Python · scikit-learn · BigQuery · Cloud Run",
    },
    {
        name: "Data-validation agent",
        kind: "LLM agent",
        status: "In user testing",
        statusColor: "text-warn",
        color: "var(--tile-blue)",
        summary: "Tells engineers why their sensor file failed, so they can fix it themselves.",
        result: "Diagnosis down from 1 week to 2 days",
        stack: "Google ADK · Gemini · BigQuery · Python",
    },
    {
        name: "Agent skills for ML onboarding",
        kind: "Coding agents",
        status: "In use by the team",
        statusColor: "text-good",
        color: "var(--tile-violet)",
        summary: "Coding agent skills that run ML onboarding across three repos. An engineer approves each step.",
        result: "Onboarding down from 3 weeks to 1",
        stack: "Opencode · agent skills · Jira · Python",
    },
];

export default function SelectedWork() {
    return (
        <Reveal as="section" id="work" className="relative mx-auto max-w-[1160px] px-6 sm:px-8 pt-20 scroll-mt-20">
            <div aria-hidden="true" className="pointer-events-none absolute -z-10 left-1/2 top-40 -translate-x-1/2 w-[720px] h-[420px] rounded-full bg-gradient-to-r from-blue-600/15 via-indigo-500/10 to-purple-600/15 blur-3xl" />

            <p className="eyebrow mb-2">Selected work</p>
            <h2 className="text-[32px] font-extrabold leading-[1.15]">Projects I led at Micron</h2>

            <div className="mt-6 grid grid-cols-1 lg:grid-cols-3 gap-4">
                {projects.map((p) => (
                    <article
                        key={p.name}
                        className="relative overflow-hidden rounded-2xl border border-border bg-card/70 backdrop-blur-sm p-6 flex flex-col gap-3"
                    >
                        <span
                            aria-hidden="true"
                            className="absolute inset-x-0 top-0 h-px"
                            style={{ background: `linear-gradient(to right, transparent, ${p.color}, transparent)` }}
                        />
                        <span
                            aria-hidden="true"
                            className="pointer-events-none absolute -top-20 -right-20 w-48 h-48 rounded-full blur-3xl opacity-15"
                            style={{ background: p.color }}
                        />

                        <div>
                            <div className="text-[13px] font-bold tracking-[0.08em] uppercase" style={{ color: p.color }}>{p.kind}</div>
                            <h3 className="mt-1 text-[21px] font-extrabold leading-tight">{p.name}</h3>
                            <div className={`mt-1 text-[13px] font-semibold ${p.statusColor}`}>● {p.status}</div>
                        </div>

                        <p className="text-[15px] text-muted-foreground leading-relaxed">{p.summary}</p>
                        <p className="text-base font-bold leading-snug" style={{ color: p.color }}>{p.result}</p>

                        <div className="mt-auto pt-3 border-t border-border text-[13px] text-muted-foreground">{p.stack}</div>
                    </article>
                ))}
            </div>
        </Reveal>
    );
}
