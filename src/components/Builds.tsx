import Reveal from "./Reveal";

const ext = { target: "_blank", rel: "noopener noreferrer" } as const;
const linkClass = "text-accent hover:text-accent-hover transition-colors";

const features = [
    {
        name: "Spendlah",
        status: "Live",
        statusColor: "text-good",
        body: "Tracks spending from Singapore bank and PayLah! alerts. Rules first, an LLM for the rest.",
        stack: "Cloudflare Workers · Supabase Postgres · React · LLM via OpenRouter",
        link: { label: "View live →", href: "https://spendlah.app" },
    },
    {
        name: "FnB Pulse",
        status: "Building",
        statusColor: "text-warn",
        body: "34,742 F&B openings from ACRA. Matcha shops: 9 in 2025, 32 so far in 2026.",
        stack: "Python · ACRA data via data.gov.sg · hypothesis testing",
    },
];

const rows = [
    {
        tag: "Builder event",
        name: "Eggonomics",
        body: "Supabase Builder Day Singapore, Dec 2026. A Singapore meal planner built on real supermarket prices: one shop trip, no half-used packs. Built solo in 90 minutes.",
        links: [
            { label: "Live app", href: "https://eggonomics-sage.vercel.app/" },
            { label: "Repo", href: "https://github.com/shaokiat/eggonomics" },
        ],
    },
    {
        tag: "Builder event",
        name: "Tilt Tamer",
        body: "AdaL Build Night, Oct 2026. A preflop poker trainer that drills open-or-fold calls and flags your leaks by position. Built in one evening.",
        links: [
            { label: "Live app", href: "https://shaokiat.github.io/tilt-tamer/" },
            { label: "Repo", href: "https://github.com/shaokiat/tilt-tamer" },
        ],
    },
    {
        tag: "Open source",
        name: "agentic-cookbook",
        body: "Agent patterns on raw tool-use APIs, each with a runnable example.",
        links: [{ label: "Code", href: "https://github.com/shaokiat/agentic-cookbook" }],
    },
    {
        tag: "Writing",
        name: "Technical blog",
        body: "Study guides from my certs and projects: CKAD with self-checking labs, GCP, GenAI agents, MLOps.",
        links: [{ label: "Read", href: "https://shaokiat.github.io/shaokiat-blog/" }],
    },
];

export default function Builds() {
    return (
        <Reveal as="section" id="builds" className="mx-auto max-w-[1160px] px-6 sm:px-8 pt-20 scroll-mt-20">
            <p className="eyebrow mb-2">Built on my own time</p>
            <h2 className="mb-6 text-[32px] font-extrabold leading-[1.15]">I spot a problem, then I ship it.</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {features.map((f) => (
                    <div key={f.name} className="bg-card border border-border rounded-xl px-[22px] py-5 flex flex-col gap-1.5">
                        <div className="flex justify-between items-baseline gap-2">
                            <span className="text-[19px] font-bold">{f.name}</span>
                            <span className={`text-xs font-semibold ${f.statusColor}`}>● {f.status}</span>
                        </div>
                        <div className="text-[15px] text-muted-foreground">{f.body}</div>
                        <div className="text-[13px] text-muted-foreground">{f.stack}</div>
                        {f.link && (
                            <a href={f.link.href} {...ext} className={`text-sm font-semibold ${linkClass}`}>
                                {f.link.label}
                            </a>
                        )}
                    </div>
                ))}
            </div>

            <div className="mt-6 border-t border-border">
                {rows.map((r) => (
                    <div key={r.name} className="flex flex-col md:flex-row gap-x-6 gap-y-1 py-3.5 border-b border-border md:items-baseline">
                        <div className="md:w-[140px] md:shrink-0 eyebrow text-xs">{r.tag}</div>
                        <div className="min-w-0 flex-1">
                            <span className="font-bold">{r.name}</span>
                            <span className="text-muted-foreground"> · {r.body}</span>
                        </div>
                        <div className="flex gap-4 text-sm font-semibold">
                            {r.links.map((l) => (
                                <a key={l.href} href={l.href} {...ext} className={linkClass}>{l.label}</a>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </Reveal>
    );
}
