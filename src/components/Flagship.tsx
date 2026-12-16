import Link from "next/link";
import Reveal from "./Reveal";

const tiles = [
    { label: "TEAM", color: "text-tile-blue", title: "Agent skills", body: "Onboarding a new ML use case: 3 weeks → 1.", href: "/experience/agent-ml-workflow" },
    { label: "ENGINEERS", color: "text-tile-green", title: "MCP servers", body: "Engineers use the project through their own agents." },
    { label: "SPONSORS", color: "text-tile-orange", title: "Project updates", body: "Project management and sponsor updates, automated." },
    { label: "FINANCE", color: "text-tile-violet", title: "Gains tracking", body: "Tracks the ~USD 2M in realised savings." },
];

const tileBase = "block bg-card border border-border rounded-xl p-5";

export default function Flagship() {
    return (
        <Reveal as="section" id="delivery" className="mx-auto max-w-[1160px] px-6 sm:px-8 pt-20 md:pt-[88px] scroll-mt-20">
            <p className="eyebrow mb-2">Flagship · I lead the delivery</p>
            <h2 className="text-3xl md:text-4xl font-extrabold leading-[1.15] max-w-[820px]">
                Predictive maintenance: one project, every part of the delivery automated with AI.
            </h2>

            <div className="mt-8 flex flex-col lg:flex-row gap-4 items-stretch">
                <Link
                    href="/experience/predictive-maintenance"
                    className="group card-hover lg:flex-1 bg-raised border border-border-hover rounded-2xl p-7 flex flex-col gap-2"
                >
                    <div className="eyebrow text-xs">The project</div>
                    <div className="text-[22px] font-extrabold">Parts replaced by wear, not by date</div>
                    <div className="text-[15px] text-muted-foreground">Live on 10 workstations, scaling to 50.</div>
                    <div className="mt-2 text-[22px] font-extrabold">
                        ~USD 2M <span className="text-sm font-normal text-muted-foreground">saved a year</span>
                    </div>
                    <span className="mt-auto pt-3 font-semibold text-[15px] text-accent group-hover:text-accent-hover transition-colors">
                        Read the case study{" "}
                        <span aria-hidden="true" className="inline-block transition-transform group-hover:translate-x-1">→</span>
                    </span>
                </Link>

                <div className="lg:flex-[2] grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {tiles.map((t) => {
                        const inner = (
                            <>
                                <div className={`text-xs font-bold tracking-[0.08em] ${t.color}`}>{t.label}</div>
                                <div className="font-bold mt-1">{t.title}</div>
                                <div className="text-sm text-muted-foreground">{t.body}</div>
                            </>
                        );
                        return t.href ? (
                            <Link
                                key={t.title}
                                href={t.href}
                                className={`${tileBase} card-hover hover:bg-raised`}
                            >
                                {inner}
                            </Link>
                        ) : (
                            <div key={t.title} className={tileBase}>{inner}</div>
                        );
                    })}
                </div>
            </div>

            <p className="mt-4 text-[13px] text-muted-foreground">
                <span className="text-foreground font-semibold">Built with</span> · Python · scikit-learn · BigQuery · Cloud Run · MCP · coding-agent skills
            </p>
        </Reveal>
    );
}
