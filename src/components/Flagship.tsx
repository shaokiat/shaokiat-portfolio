import Link from "next/link";
import Reveal from "./Reveal";

type Tile = {
    label: string;
    color: string; // CSS colour for label, connector and accent
    title: string;
    body: string;
    href?: string;
    side: "left" | "right";
};

const tiles: Tile[] = [
    { label: "TEAM", color: "var(--tile-blue)", title: "Agent skills", body: "Onboarding a new ML use case: 3 weeks → 1.", href: "/experience/agent-ml-workflow", side: "left" },
    { label: "ENGINEERS", color: "var(--tile-green)", title: "MCP servers", body: "Engineers use the project through their own agents.", side: "right" },
    { label: "SPONSORS", color: "var(--tile-orange)", title: "Project updates", body: "Project management and sponsor updates, automated.", side: "left" },
    { label: "FINANCE", color: "var(--tile-violet)", title: "Gains tracking", body: "Tracks the ~USD 2M in realised savings.", side: "right" },
];

// Connector from a tile to the hub card. Only drawn on the 3-column (lg) layout.
function Connector({ side, color }: { side: Tile["side"]; color: string }) {
    const toHub = side === "left" ? "to right" : "to left";
    return (
        <span
            aria-hidden="true"
            className={`connector hidden lg:block absolute top-1/2 h-px w-12 ${side === "left" ? "left-full" : "right-full"}`}
            style={{ background: `linear-gradient(${toHub}, ${color}, var(--accent))` }}
        >
            <span
                className={`connector-pulse absolute top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full ${side === "left" ? "pulse-ltr" : "pulse-rtl"}`}
                style={{ background: color, boxShadow: `0 0 8px ${color}` }}
            />
        </span>
    );
}

function TileCard({ tile }: { tile: Tile }) {
    const inner = (
        <>
            <div className="text-xs font-bold tracking-[0.08em]" style={{ color: tile.color }}>{tile.label}</div>
            <div className="font-bold mt-1">{tile.title}</div>
            <div className="text-sm text-muted-foreground">{tile.body}</div>
        </>
    );
    const base = "relative block h-full bg-card border border-border rounded-xl p-5 border-t-2";
    const style = { borderTopColor: tile.color };
    return tile.href ? (
        <Link href={tile.href} className={`${base} card-hover hover:bg-raised`} style={style}>
            {inner}
            <Connector side={tile.side} color={tile.color} />
        </Link>
    ) : (
        <div className={base} style={style}>
            {inner}
            <Connector side={tile.side} color={tile.color} />
        </div>
    );
}

export default function Flagship() {
    const [team, engineers, sponsors, finance] = tiles;
    return (
        <Reveal as="section" id="delivery" className="relative mx-auto max-w-[1160px] px-6 sm:px-8 pt-20 md:pt-[88px] scroll-mt-20">
            <div aria-hidden="true" className="pointer-events-none absolute -z-10 left-1/2 top-40 -translate-x-1/2 w-[720px] h-[420px] rounded-full bg-gradient-to-r from-blue-600/15 via-indigo-500/10 to-purple-600/15 blur-3xl" />

            <p className="eyebrow mb-2">Flagship · I lead the delivery</p>
            <h2 className="text-3xl md:text-4xl font-extrabold leading-[1.15] max-w-[820px]">
                Predictive maintenance: one project, every part of the delivery automated with AI.
            </h2>

            {/* Hub and spoke: project in the middle, the four automations around it */}
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1fr_1.15fr_1fr] gap-4 lg:gap-x-12 lg:gap-y-4 items-stretch">
                <Link
                    href="/experience/predictive-maintenance"
                    className="group card-hover sm:col-span-2 lg:col-span-1 lg:col-start-2 lg:row-start-1 lg:row-span-2 bg-raised border border-border-hover rounded-2xl p-7 flex flex-col gap-2 shadow-[0_0_40px_-12px_rgba(129,140,248,0.35)]"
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

                <div className="h-full lg:col-start-1 lg:row-start-1"><TileCard tile={team} /></div>
                <div className="h-full lg:col-start-3 lg:row-start-1"><TileCard tile={engineers} /></div>
                <div className="h-full lg:col-start-1 lg:row-start-2"><TileCard tile={sponsors} /></div>
                <div className="h-full lg:col-start-3 lg:row-start-2"><TileCard tile={finance} /></div>
            </div>

            <p className="mt-4 text-[13px] text-muted-foreground">
                <span className="text-foreground font-semibold">Built with</span> · Python · scikit-learn · BigQuery · Cloud Run · MCP · coding-agent skills
            </p>
        </Reveal>
    );
}
