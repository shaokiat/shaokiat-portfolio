import Reveal from "./Reveal";

type Project = {
    name: string;
    kind: string;
    status: string;
    statusColor: string;
    color: string;
    rows: { label: string; text: string }[];
    stack: string;
};

const projects: Project[] = [
    {
        name: "Predictive maintenance",
        kind: "ML in production",
        status: "Live in production",
        statusColor: "text-good",
        color: "var(--tile-green)",
        rows: [
            { label: "Users", text: "Process engineers who plan part replacements." },
            { label: "Problem", text: "Parts were replaced on a fixed schedule, so the busiest tools and the quietest tools got the same treatment." },
            { label: "What I built", text: "A daily job on GCP that predicts wear for each part. I designed the features with the process engineers so they could check the reasoning." },
            { label: "Outcome", text: "Engineers now run parts to their predicted life, which saves about USD 2M a year." },
        ],
        stack: "Python · scikit-learn · BigQuery · Cloud Run",
    },
    {
        name: "Data-validation agent",
        kind: "LLM agent",
        status: "In user testing",
        statusColor: "text-warn",
        color: "var(--tile-blue)",
        rows: [
            { label: "Users", text: "Engineers who upload sensor files." },
            { label: "Problem", text: "The pipeline said a file failed without saying why. Every bad file came to me, and each diagnosis took about a week. I started this project on my own to fix that." },
            { label: "What I built", text: "A Gemini agent on Google ADK with three tools: a file parser, a BigQuery lookup and the existing validation pipeline. The pipeline still makes the pass or fail call." },
            { label: "Outcome", text: "Engineers find the bad row and the likely cause in one or two days, and fix the file themselves." },
        ],
        stack: "Google ADK · Gemini · BigQuery · Python",
    },
    {
        name: "Agent skills for ML onboarding",
        kind: "Coding agents",
        status: "In use by the team",
        statusColor: "text-good",
        color: "var(--tile-violet)",
        rows: [
            { label: "Users", text: "ML engineers on my team." },
            { label: "Problem", text: "Onboarding a new use case meant working through three repos by hand. It took about three weeks." },
            { label: "What I built", text: "Custom skills for a coding agent. One reads the Jira ticket and plans the run. The others build the data pipeline, the training setup and the serving. An engineer approves each stage." },
            { label: "Outcome", text: "Onboarding takes about a week. New engineers no longer need to learn the whole sequence first." },
        ],
        stack: "Opencode · agent skills · Jira · Python",
    },
];

export default function SelectedWork() {
    return (
        <Reveal as="section" id="work" className="relative mx-auto max-w-[1160px] px-6 sm:px-8 pt-20 md:pt-[88px] scroll-mt-20">
            <div aria-hidden="true" className="pointer-events-none absolute -z-10 left-1/2 top-40 -translate-x-1/2 w-[720px] h-[420px] rounded-full bg-gradient-to-r from-blue-600/15 via-indigo-500/10 to-purple-600/15 blur-3xl" />

            <p className="eyebrow mb-2">Selected work</p>
            <h2 className="text-3xl md:text-4xl font-extrabold leading-[1.15]">Projects I led at Micron</h2>
            <p className="mt-3 text-muted-foreground max-w-[640px]">
                I&apos;ve kept the details general. I&apos;m happy to walk through any of these in an interview.
            </p>

            <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-4">
                {projects.map((p) => (
                    <article
                        key={p.name}
                        className="relative overflow-hidden rounded-2xl border border-border bg-card/70 backdrop-blur-sm p-6 flex flex-col gap-4"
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
                            <div className="text-xs font-bold tracking-[0.08em] uppercase" style={{ color: p.color }}>{p.kind}</div>
                            <h3 className="mt-1 text-[21px] font-extrabold leading-tight">{p.name}</h3>
                            <div className={`mt-1 text-xs font-semibold ${p.statusColor}`}>● {p.status}</div>
                        </div>

                        <dl className="flex flex-col gap-3 text-[14.5px]">
                            {p.rows.map((r) => (
                                <div key={r.label}>
                                    <dt className="text-[11px] font-bold uppercase tracking-[0.08em] text-muted-foreground">{r.label}</dt>
                                    <dd className={`mt-0.5 leading-relaxed ${r.label === "Outcome" ? "text-foreground font-medium" : "text-muted-foreground"}`}>
                                        {r.text}
                                    </dd>
                                </div>
                            ))}
                        </dl>

                        <div className="mt-auto pt-3 border-t border-border text-[13px] text-muted-foreground">{p.stack}</div>
                    </article>
                ))}
            </div>
        </Reveal>
    );
}
