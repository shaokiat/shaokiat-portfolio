import fs from "node:fs";
import path from "node:path";
import { Github, ImageIcon } from "lucide-react";
import Reveal from "./Reveal";
import { pan } from "@/lib/utils";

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
                    className={pan}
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

// Default art for a project with no web page: a GitHub mark for public code, otherwise a work-in-progress sign.
function Cover({ code }: { code?: boolean }) {
    return (
        <div className="w-full h-full bg-gradient-to-br from-blue-500/20 via-indigo-500/10 to-purple-500/25">
            <div className="w-full h-full flex flex-col items-center justify-center gap-2 transition-transform duration-500 motion-safe:group-hover:scale-105">
                {code ? (
                    <Github className="w-8 h-8 text-foreground" aria-hidden="true" />
                ) : (
                    <>
                        <span aria-hidden="true" className="text-3xl">🚧</span>
                        <span className="text-sm font-semibold">Work in progress</span>
                    </>
                )}
            </div>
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
        body: "Logs spending from Singapore bank alerts. Rules first, an LLM for the rest.",
        stack: "Cloudflare Workers · Supabase · React",
        link: { label: "Visit spendlah.app →", href: "https://spendlah.app" },
        screenshot: "projects/spendlah-scroll.jpg",
    },
    {
        name: "Retake",
        status: "Building",
        statusColor: "text-warn",
        body: "Speech practice. Record a take, get it transcribed on your laptop, read the coaching, then go again.",
        stack: "Python · FastAPI · React · Whisper",
    },
];

const rows = [
    {
        tag: "Multiplayer game",
        name: "Poker Tilt",
        stack: "TypeScript · React · Cloudflare Durable Objects · Neon Postgres",
        screenshot: "projects/poker-tilt-scroll.jpg",
        body: "Real-time Texas Hold'em with friends and voice chat, built on WebSockets and WebRTC.",
        links: [
            { label: "Live app", href: "https://poker-tilt-server.shaokiat-930.workers.dev" },
            { label: "Docs", href: "https://poker-tilt-docs.shaokiat-930.workers.dev/" },
        ],
    },
    {
        tag: "Builder event",
        name: "Eggonomics",
        stack: "Next.js · Supabase · Apify · OpenRouter",
        screenshot: "projects/eggonomics-scroll.jpg",
        body: "Meal planner on real supermarket prices. Built solo in 90 minutes at Supabase Builder Day.",
        links: [
            { label: "Live app", href: "https://eggonomics-sage.vercel.app/" },
            { label: "Repo", href: "https://github.com/shaokiat/eggonomics" },
        ],
    },
    {
        tag: "Builder event",
        name: "Tilt Tamer",
        stack: "TypeScript · React · Vite",
        screenshot: "projects/tilt-tamer-scroll.jpg",
        body: "Preflop poker trainer. Built in one evening at AdaL Build Night.",
        links: [
            { label: "Live app", href: "https://shaokiat.github.io/tilt-tamer/" },
            { label: "Repo", href: "https://github.com/shaokiat/tilt-tamer" },
        ],
    },
    {
        tag: "Open source",
        name: "agentic-cookbook",
        stack: "Python · LiteLLM · Pydantic · Streamlit",
        body: "Agent patterns on raw tool-use APIs, with runnable examples.",
        links: [{ label: "Code", href: "https://github.com/shaokiat/agentic-cookbook" }],
    },
];

export default function Builds() {
    return (
        <Reveal as="section" id="builds" className="relative mx-auto max-w-[1160px] px-6 sm:px-8 pt-20 scroll-mt-20">
            <div aria-hidden="true" className="pointer-events-none absolute -z-10 -left-24 top-24 w-[520px] h-[380px] rounded-full bg-gradient-to-br from-emerald-500/10 to-blue-600/10 blur-3xl" />
            <div aria-hidden="true" className="pointer-events-none absolute -z-10 -right-24 top-72 w-[480px] h-[360px] rounded-full bg-gradient-to-tl from-purple-600/15 to-indigo-500/5 blur-3xl" />
            <p className="eyebrow mb-2">Side projects</p>
            <h2 className="mb-6 text-[32px] font-extrabold leading-[1.15]">Things I built for fun</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {features.map((f) => {
                    const body = (
                        <>
                            {f.screenshot ? (
                                <Screenshot file={f.screenshot} alt={`${f.name} screenshot`} />
                            ) : (
                                <div className="mb-2 w-full aspect-[16/7] overflow-hidden rounded-lg border border-border">
                                    <Cover />
                                </div>
                            )}
                            <div className="flex justify-between items-baseline gap-2">
                                <span className="text-[19px] font-bold group-hover:text-accent-hover transition-colors">{f.name}</span>
                                <span className={`text-[13px] font-semibold ${f.statusColor}`}>● {f.status}</span>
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
                    const cardClass = "bg-card border border-border rounded-xl px-[22px] py-5 flex flex-col gap-1.5";
                    return f.link ? (
                        <a key={f.name} href={f.link.href} {...ext} className={`group ${cardClass} card-hover`}>
                            {body}
                        </a>
                    ) : (
                        <div key={f.name} className={cardClass}>{body}</div>
                    );
                })}
            </div>

            <div className="mt-6 border-t border-border">
                {rows.map((r) => (
                    <div key={r.name} className="group relative flex flex-col md:flex-row gap-x-6 gap-y-1 py-3.5 border-b border-border md:items-center transition-colors hover:bg-raised/60">
                        <div className={`${r.screenshot ? "" : "hidden md:flex "}w-full md:w-[160px] shrink-0 aspect-[16/9] md:aspect-[16/10] overflow-hidden rounded-lg border border-border bg-raised flex items-center justify-center text-muted-foreground`}>
                            {r.screenshot ? (
                                // eslint-disable-next-line @next/next/no-img-element
                                <img src={`${basePath}/${r.screenshot}`} alt="" loading="lazy" className={pan} />
                            ) : (
                                <Cover code />
                            )}
                        </div>
                        <div className="min-w-0 flex-1">
                            <div className="eyebrow">{r.tag}</div>
                            <a href={r.links[0].href} {...ext} className="font-bold group-hover:text-accent-hover transition-colors after:absolute after:inset-0 after:content-['']">{r.name}</a>
                            <span className="text-muted-foreground"> · {r.body}</span>
                            <div className="text-[13px] text-muted-foreground">{r.stack}</div>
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
