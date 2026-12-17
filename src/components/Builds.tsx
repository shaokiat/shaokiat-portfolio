import fs from "node:fs";
import path from "node:path";
import { ImageIcon } from "lucide-react";
import Reveal from "./Reveal";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

// Drop a screenshot at public/<file> and it replaces the placeholder on the next build.
function Screenshot({ file, alt }: { file: string; alt: string }) {
    const exists = fs.existsSync(path.join(process.cwd(), "public", file));
    if (exists) {
        return (
            <div className="mb-2 w-full aspect-[16/7] overflow-hidden rounded-lg border border-border">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                    src={`${basePath}/${file}`}
                    alt={alt}
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
                />
            </div>
        );
    }
    return (
        <div className="mb-2 w-full aspect-[16/7] rounded-lg border border-dashed border-border-hover bg-raised flex flex-col items-center justify-center gap-2 text-[13px] text-muted-foreground">
            <ImageIcon className="w-5 h-5" aria-hidden="true" />
            Screenshot coming soon
        </div>
    );
}

const ext = { target: "_blank", rel: "noopener noreferrer" } as const;
const linkClass = "text-accent hover:text-accent-hover transition-colors";

const features = [
    {
        name: "Spendlah",
        status: "Live",
        statusColor: "text-good",
        body: "Tracks spending from Singapore bank and PayLah! alerts. Rules first, an LLM for the rest.",
        stack: "Cloudflare Workers · Supabase Postgres · React · LLM via OpenRouter",
        link: { label: "Try the demo →", href: "https://app.spendlah.app/demo" },
        screenshot: "projects/spendlah.png",
    },
    {
        name: "FnB Pulse",
        status: "Building",
        statusColor: "text-warn",
        body: "34,742 F&B openings from ACRA. Matcha shops: 9 in 2025, 32 so far in 2026.",
        stack: "Python · ACRA data via data.gov.sg · hypothesis testing",
        screenshot: "projects/fnb-pulse.png",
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
        <Reveal as="section" id="builds" className="relative mx-auto max-w-[1160px] px-6 sm:px-8 pt-20 scroll-mt-20">
            <div aria-hidden="true" className="pointer-events-none absolute -z-10 -left-24 top-24 w-[520px] h-[380px] rounded-full bg-gradient-to-br from-emerald-500/10 to-blue-600/10 blur-3xl" />
            <div aria-hidden="true" className="pointer-events-none absolute -z-10 -right-24 top-72 w-[480px] h-[360px] rounded-full bg-gradient-to-tl from-purple-600/15 to-indigo-500/5 blur-3xl" />
            <p className="eyebrow mb-2">Built on my own time</p>
            <h2 className="mb-6 text-[32px] font-extrabold leading-[1.15]">I spot a problem, then I ship it.</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {features.map((f) => {
                    const body = (
                        <>
                            <Screenshot file={f.screenshot} alt={`${f.name} screenshot`} />
                            <div className="flex justify-between items-baseline gap-2">
                                <span className="text-[19px] font-bold group-hover:text-accent-hover transition-colors">{f.name}</span>
                                <span className={`text-xs font-semibold ${f.statusColor}`}>● {f.status}</span>
                            </div>
                            <div className="text-[15px] text-muted-foreground">{f.body}</div>
                            <div className="text-[13px] text-muted-foreground">{f.stack}</div>
                            {f.link && (
                                <span className="mt-auto pt-1 text-sm font-semibold text-accent group-hover:text-accent-hover transition-colors">
                                    {f.link.label.replace(" →", "")}{" "}
                                    <span aria-hidden="true" className="inline-block transition-transform group-hover:translate-x-1">→</span>
                                </span>
                            )}
                        </>
                    );
                    const cardClass = "group bg-card border border-border rounded-xl px-[22px] py-5 flex flex-col gap-1.5";
                    return f.link ? (
                        <a key={f.name} href={f.link.href} {...ext} className={`${cardClass} card-hover`}>
                            {body}
                        </a>
                    ) : (
                        <div key={f.name} className={cardClass}>{body}</div>
                    );
                })}
            </div>

            <div className="mt-6 border-t border-border">
                {rows.map((r) => (
                    <div key={r.name} className="group relative flex flex-col md:flex-row gap-x-6 gap-y-1 py-3.5 -mx-3 px-3 rounded-lg border-b border-border md:items-baseline transition-colors hover:bg-raised/60">
                        <div className="md:w-[140px] md:shrink-0 eyebrow text-xs">{r.tag}</div>
                        <div className="min-w-0 flex-1">
                            <a href={r.links[0].href} {...ext} className="font-bold group-hover:text-accent-hover transition-colors after:absolute after:inset-0 after:content-['']">{r.name}</a>
                            <span className="text-muted-foreground"> · {r.body}</span>
                        </div>
                        <div className="flex gap-4 text-sm font-semibold">
                            {r.links.map((l) => (
                                <a key={l.href} href={l.href} {...ext} className={`relative z-10 ${linkClass}`}>{l.label}</a>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </Reveal>
    );
}
