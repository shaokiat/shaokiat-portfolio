import Link from "next/link";
import CountUp from "./CountUp";

type Proof = {
    key: string;
    eyebrow: string;
    color: string;
    value: React.ReactNode;
    label: string;
    href: string;
    visual: React.ReactNode;
};

function Bar({ pct, color, faint = false }: { pct: number; color: string; faint?: boolean }) {
    return (
        <div className="h-1.5 w-full rounded-full bg-border overflow-hidden">
            <div
                className="h-full rounded-full grow-x"
                style={{ width: `${pct}%`, background: faint ? "var(--border-hover)" : color }}
            />
        </div>
    );
}

const proofs: Proof[] = [
    {
        key: "impact",
        eyebrow: "Impact",
        color: "var(--tile-green)",
        value: <CountUp from={0} to={2} decimals={1} prefix="~USD " suffix="M" />,
        label: "realised annual savings from predictive maintenance",
        href: "/experience/predictive-maintenance",
        visual: (
            <span className="inline-flex items-center gap-2 text-xs font-semibold text-good border border-good/30 bg-good/10 px-2.5 py-1 rounded-full">
                <span className="w-1.5 h-1.5 rounded-full bg-good animate-pulse" aria-hidden="true" />
                Live in production
            </span>
        ),
    },
    {
        key: "adoption",
        eyebrow: "Adoption",
        color: "var(--tile-blue)",
        value: <CountUp from={10} to={50} prefix="10 → " />,
        label: "workstations acting on the predictions, 50 by FY2027",
        href: "/experience/predictive-maintenance",
        visual: (
            <div>
                <Bar pct={20} color="var(--tile-blue)" />
                <div className="mt-1.5 flex justify-between text-[11px] text-muted-foreground">
                    <span>10 live</span>
                    <span>50 by FY2027</span>
                </div>
            </div>
        ),
    },
    {
        key: "speed",
        eyebrow: "Speed",
        color: "var(--tile-orange)",
        value: <CountUp from={3} to={1} prefix="3 wk → " suffix=" wk" duration={2} />,
        label: "to onboard a new ML use case, with agent skills I built",
        href: "/experience/agent-ml-workflow",
        visual: (
            <div className="grid grid-cols-[44px_1fr] items-center gap-x-2 gap-y-1.5 text-[11px] text-muted-foreground">
                <span>Before</span>
                <Bar pct={100} color="" faint />
                <span>Now</span>
                <Bar pct={33} color="var(--tile-orange)" />
            </div>
        ),
    },
    {
        key: "team",
        eyebrow: "Cross-functional",
        color: "var(--tile-violet)",
        value: <CountUp from={0} to={6} suffix=" people" />,
        label: "led across 4 countries and 3 functions on CV defect detection",
        href: "/experience/cv-defect-detection",
        visual: (
            <div className="flex gap-1.5">
                {["SG", "TW", "US", "JP"].map((c) => (
                    <span key={c} className="text-[11px] font-semibold px-2 py-0.5 rounded-md border border-tile-violet/30 bg-tile-violet/10 text-tile-violet">
                        {c}
                    </span>
                ))}
            </div>
        ),
    },
];

export default function ProofStrip() {
    return (
        <div className="mt-12">
            <p className="eyebrow mb-4">What I have delivered at Micron</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {proofs.map((p) => (
                    <Link
                        key={p.key}
                        href={p.href}
                        className="group card-hover relative overflow-hidden rounded-2xl border border-border bg-card/70 backdrop-blur-sm p-5 flex flex-col gap-3"
                    >
                        {/* colour accents: top hairline and a soft corner glow */}
                        <span
                            aria-hidden="true"
                            className="absolute inset-x-0 top-0 h-px"
                            style={{ background: `linear-gradient(to right, transparent, ${p.color}, transparent)` }}
                        />
                        <span
                            aria-hidden="true"
                            className="pointer-events-none absolute -top-16 -right-16 w-40 h-40 rounded-full blur-3xl opacity-20 transition-opacity duration-300 group-hover:opacity-40"
                            style={{ background: p.color }}
                        />

                        <div className="flex items-center justify-between">
                            <span className="text-xs font-bold tracking-[0.08em] uppercase" style={{ color: p.color }}>
                                {p.eyebrow}
                            </span>
                            <span
                                aria-hidden="true"
                                className="text-muted-foreground opacity-0 -translate-x-1 transition-all group-hover:opacity-100 group-hover:translate-x-0"
                            >
                                →
                            </span>
                        </div>
                        <div className="text-[30px] font-extrabold leading-tight tracking-[-0.01em]">{p.value}</div>
                        <div className="text-sm text-muted-foreground leading-snug">{p.label}</div>
                        <div className="mt-auto pt-1">{p.visual}</div>
                    </Link>
                ))}
            </div>
        </div>
    );
}
