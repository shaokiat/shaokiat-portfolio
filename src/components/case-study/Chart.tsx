"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

// Dark-surface steps of the validated categorical order (blue, orange, aqua).
const C = {
    blue: "#3987e5",
    orange: "#d95926",
    aqua: "#199e70",
    neutral: "#9ca3af",
    critical: "#e66767",
    grid: "rgba(255,255,255,0.08)",
    text: "#d1d5db",
    muted: "#9ca3af",
};

type Series = { name: string; values: number[]; color: string; dashed?: boolean };
type Tip = { x: number; y: number; title: string; rows: { label: string; value: string; color?: string }[] } | null;

const H = 280;
const M = { t: 44, r: 20, b: 48, l: 52 };

function useWidth() {
    const ref = useRef<HTMLDivElement>(null);
    const [w, setW] = useState(560);
    useEffect(() => {
        if (!ref.current) return;
        const ro = new ResizeObserver(([e]) => setW(e.contentRect.width));
        ro.observe(ref.current);
        return () => ro.disconnect();
    }, []);
    return [ref, w] as const;
}

function niceTicks(max: number) {
    const raw = max / 4;
    const p = 10 ** Math.floor(Math.log10(raw));
    const step = [1, 2, 5, 10].map(m => m * p).find(s => s >= raw)!;
    const top = Math.ceil(max / step) * step;
    return Array.from({ length: Math.round(top / step) + 1 }, (_, i) => i * step);
}

function Frame({ w, children, tip, onLeave, label }: { w: number; children: ReactNode; tip: Tip; onLeave?: () => void; label: string }) {
    return (
        <>
            <svg width={w} height={H} viewBox={`0 0 ${w} ${H}`} role="img" aria-label={label} onPointerLeave={onLeave} className="block">
                {children}
            </svg>
            {tip && (
                <div
                    className="pointer-events-none absolute z-10 rounded-lg border border-white/10 bg-gray-950/90 backdrop-blur px-3 py-2 text-xs shadow-xl"
                    style={{ left: Math.min(tip.x + 12, w - 170), top: Math.max(tip.y - 20, 0) }}
                >
                    <div className="text-gray-400 mb-1">{tip.title}</div>
                    {tip.rows.map(r => (
                        <div key={r.label} className="flex items-center gap-2">
                            {r.color && <span className="w-3 h-0.5 rounded" style={{ background: r.color }} />}
                            <span className="font-semibold text-white">{r.value}</span>
                            <span className="text-gray-400">{r.label}</span>
                        </div>
                    ))}
                </div>
            )}
        </>
    );
}

function YAxis({ ticks, y, w, label, }: { ticks: number[]; y: (v: number) => number; w: number; label: string }) {
    return (
        <g fontSize={12} fill={C.muted}>
            {ticks.map(t => (
                <g key={t}>
                    <line x1={M.l} x2={w - M.r} y1={y(t)} y2={y(t)} stroke={C.grid} />
                    <text x={M.l - 8} y={y(t)} dy="0.32em" textAnchor="end">{t >= 1000 ? `${t / 1000}K` : t}</text>
                </g>
            ))}
            <text x={M.l} y={12} fill={C.muted}>{label}</text>
        </g>
    );
}

function Legend({ items }: { items: { name: string; color: string; line?: boolean; dashed?: boolean }[] }) {
    return (
        <div className="flex flex-wrap gap-x-5 gap-y-1 mb-3 text-xs text-gray-300">
            {items.map(i => (
                <span key={i.name} className="flex items-center gap-2">
                    {i.line
                        ? <span className="w-4 border-t-2" style={{ borderColor: i.color, borderStyle: i.dashed ? "dashed" : "solid" }} />
                        : <span className="w-3 h-3 rounded-sm" style={{ background: i.color }} />}
                    {i.name}
                </span>
            ))}
        </div>
    );
}

// Rounded 4px data-end, square at the baseline.
function barPath(x: number, y: number, w: number, h: number) {
    const r = Math.min(4, h);
    return `M${x},${y + h}V${y + r}Q${x},${y} ${x + r},${y}H${x + w - r}Q${x + w},${y} ${x + w},${y + r}V${y + h}Z`;
}

type BarSpec = {
    labels: string[];
    series: Series[];
    yLabel: string;
    fmt?: (v: number) => string;
    labelBars?: number[]; // indexes to direct-label (single series only)
    bracket?: { from: number; to: number; text: string };
};

function BarChart({ labels, series, yLabel, fmt = String, labelBars, bracket }: BarSpec) {
    const [ref, w] = useWidth();
    const [tip, setTip] = useState<Tip>(null);
    const ticks = niceTicks(Math.max(...series.flatMap(s => s.values)));
    const top = ticks.at(-1)!;
    const y = (v: number) => M.t + (H - M.t - M.b) * (1 - v / top);
    const right = bracket ? 76 : M.r;
    const band = (w - M.l - right) / labels.length;
    const barW = Math.min(28, (band * 0.6) / series.length);
    const gap = 2;
    const groupW = series.length * barW + (series.length - 1) * gap;
    const xOf = (i: number, s: number) => M.l + band * i + (band - groupW) / 2 + s * (barW + gap);
    const direct = series.length === 1 ? (labelBars ?? labels.map((_, i) => i)) : [];

    return (
        <div ref={ref} className="relative">
            {series.length > 1 && <Legend items={series} />}
            <Frame w={w} tip={tip} onLeave={() => setTip(null)} label={`${yLabel} by ${labels.join(", ")}`}>
                <YAxis ticks={ticks} y={y} w={w} label={yLabel} />
                {labels.map((l, i) => (
                    <g
                        key={l}
                        className="group"
                        tabIndex={0}
                        onPointerMove={e => setTip({
                            x: e.nativeEvent.offsetX, y: e.nativeEvent.offsetY, title: l,
                            rows: series.map(s => ({ label: s.name, value: fmt(s.values[i]), color: s.color })),
                        })}
                        onFocus={() => setTip({ x: xOf(i, 0), y: M.t, title: l, rows: series.map(s => ({ label: s.name, value: fmt(s.values[i]), color: s.color })) })}
                        onBlur={() => setTip(null)}
                    >
                        <rect x={M.l + band * i} y={M.t} width={band} height={H - M.t - M.b} fill="transparent" />
                        {series.map((s, si) => (
                            <path key={s.name} d={barPath(xOf(i, si), y(s.values[i]), barW, y(0) - y(s.values[i]))} fill={s.color} className="transition-opacity group-hover:opacity-75" />
                        ))}
                        {direct.includes(i) && (
                            <text x={xOf(i, 0) + barW / 2} y={y(series[0].values[i]) - 8} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.text}>
                                {fmt(series[0].values[i])}
                            </text>
                        )}
                        <text x={M.l + band * i + band / 2} y={H - M.b + 20} textAnchor="middle" fontSize={12} fill={C.muted}>{l}</text>
                    </g>
                ))}
                <line x1={M.l} x2={w - M.r} y1={y(0)} y2={y(0)} stroke="rgba(255,255,255,0.25)" />
                {bracket && (() => {
                    const bx = w - right + 12;
                    const [y1, y2] = [y(bracket.to), y(bracket.from)];
                    return (
                        <g stroke={C.text} fill="none">
                            <line x1={M.l} x2={bx} y1={y2} y2={y2} stroke={C.muted} strokeDasharray="4 4" />
                            <path d={`M${bx},${y1}H${bx + 6}V${y2}H${bx}`} />
                            <text x={bx + 12} y={(y1 + y2) / 2} dy="0.32em" fontSize={12} fontWeight={600} fill={C.text} stroke="none">{bracket.text}</text>
                        </g>
                    );
                })()}
            </Frame>
        </div>
    );
}

type LineSpec = {
    x: number[];
    series: Series[];
    yLabel: string;
    xLabel: string;
    yMax?: number;
    shadeX?: { from: number; to: number; text: string };
    band?: { lower: number[]; upper: number[]; color: string; name: string };
    refLines?: { y: number; text: string; color: string; dashed?: boolean; below?: boolean }[];
    marker?: { x: number; y: number; text: string };
    vLine?: { x: number; text: string };
};

function LineChart({ x, series, yLabel, xLabel, yMax, shadeX, band, refLines = [], marker, vLine }: LineSpec) {
    const [ref, w] = useWidth();
    const [hover, setHover] = useState<number | null>(null);
    const ticks = niceTicks(yMax ?? Math.max(...series.flatMap(s => s.values), ...(band?.upper ?? [])));
    const top = ticks.at(-1)!;
    const xMax = x.at(-1)!;
    const px = (v: number) => M.l + (w - M.l - M.r) * (v / xMax);
    const y = (v: number) => M.t + (H - M.t - M.b) * (1 - v / top);
    const line = (vals: number[]) => vals.map((v, i) => `${i ? "L" : "M"}${px(x[i])},${y(v)}`).join("");

    const tip: Tip = hover === null ? null : {
        x: px(x[hover]), y: M.t + 10, title: `${xLabel}: ${x[hover]}`,
        rows: [
            ...series.map(s => ({ label: s.name, value: String(s.values[hover]), color: s.color })),
            ...(band ? [{ label: band.name, value: `${band.lower[hover]} to ${band.upper[hover]}` }] : []),
        ],
    };

    return (
        <div ref={ref} className="relative">
            <Legend items={[...series.map(s => ({ ...s, line: true })), ...(band ? [{ name: band.name, color: band.color + "40" }] : [])]} />
            <Frame w={w} tip={tip} onLeave={() => setHover(null)} label={`${yLabel} against ${xLabel}`}>
                {shadeX && (
                    <g>
                        <rect x={px(shadeX.from)} y={M.t} width={px(shadeX.to) - px(shadeX.from)} height={H - M.t - M.b} fill="rgba(168,85,247,0.08)" />
                        <text x={(px(shadeX.from) + px(shadeX.to)) / 2} y={M.t + 16} textAnchor="middle" fontSize={12} fill={C.muted}>{shadeX.text}</text>
                    </g>
                )}
                <YAxis ticks={ticks} y={y} w={w} label={yLabel} />
                {band && (
                    <path d={`${line(band.upper)}${band.lower.map((v, i) => `L${px(x[i])},${y(v)}`).reverse().join("")}Z`} fill={band.color} fillOpacity={0.12} />
                )}
                {refLines.map(r => (
                    <g key={r.text}>
                        <line x1={M.l} x2={w - M.r} y1={y(r.y)} y2={y(r.y)} stroke={r.color} strokeWidth={1.5} strokeDasharray={r.dashed ? "6 4" : undefined} />
                        <text x={M.l + 6} y={y(r.y) + (r.below ? 16 : -6)} fontSize={12} fill={C.text}>{r.text}</text>
                    </g>
                ))}
                {series.map(s => (
                    <path key={s.name} d={line(s.values)} fill="none" stroke={s.color} strokeWidth={2} strokeLinejoin="round" strokeLinecap="round" strokeDasharray={s.dashed ? "6 5" : undefined} />
                ))}
                {vLine && (
                    <g>
                        <line x1={px(vLine.x)} x2={px(vLine.x)} y1={M.t} y2={y(0)} stroke={C.critical} strokeWidth={1.5} strokeDasharray="6 4" />
                        <text x={px(vLine.x) - 6} y={y(0) - 8} textAnchor="end" fontSize={12} fill={C.text}>{vLine.text}</text>
                    </g>
                )}
                {marker && (
                    <g>
                        <circle cx={px(marker.x)} cy={y(marker.y)} r={5} fill={C.critical} stroke="#0b1120" strokeWidth={2} />
                        <text x={px(marker.x) - 8} y={y(marker.y) + 18} textAnchor="end" fontSize={12} fontWeight={600} fill={C.text}>{marker.text}</text>
                    </g>
                )}
                {hover !== null && <line x1={px(x[hover])} x2={px(x[hover])} y1={M.t} y2={y(0)} stroke="rgba(255,255,255,0.3)" />}
                <line x1={M.l} x2={w - M.r} y1={y(0)} y2={y(0)} stroke="rgba(255,255,255,0.25)" />
                <text x={(w + M.l) / 2} y={H - 10} textAnchor="middle" fontSize={12} fill={C.muted}>{xLabel}</text>
                <rect
                    x={M.l} y={M.t} width={w - M.l - M.r} height={H - M.t - M.b} fill="transparent"
                    onPointerMove={e => {
                        const v = ((e.nativeEvent.offsetX - M.l) / (w - M.l - M.r)) * xMax;
                        setHover(x.reduce((best, xv, i) => (Math.abs(xv - v) < Math.abs(x[best] - v) ? i : best), 0));
                    }}
                />
            </Frame>
        </div>
    );
}

// Frames with a detection; alert fires when K of the last N frames detect.
function XofYChart() {
    const [ref, w] = useWidth();
    const frames = 24, K = 3, N = 5;
    const hits = new Set([4, 13, 14, 16, 17, 18]);
    const alertAt = Array.from({ length: frames }, (_, i) => i + 1).find(f => {
        let n = 0;
        for (let j = f - N + 1; j <= f; j++) if (hits.has(j)) n++;
        return n >= K;
    })!;
    const step = (w - 32) / frames;
    const cx = (f: number) => 16 + step * (f - 0.5);
    const cy = 150;

    return (
        <div ref={ref} className="relative">
            <Legend items={[{ name: "Detection", color: C.blue }, { name: "No detection", color: "rgba(255,255,255,0.15)" }, { name: "Alert", color: C.critical }]} />
            <Frame w={w} tip={null} label={`Alert fires at frame ${alertAt}, when ${K} of the last ${N} frames show a defect. The single detection at frame 4 does not fire.`}>
                <rect x={cx(alertAt - N + 1) - step / 2} y={cy - 26} width={step * N} height={52} rx={8} fill="rgba(168,85,247,0.12)" stroke="rgba(168,85,247,0.5)" />
                <text x={cx(alertAt - N + 1) - step / 2} y={cy + 46} fontSize={12} fill={C.muted}>{`Window: last ${N} frames`}</text>
                {Array.from({ length: frames }, (_, i) => i + 1).map(f => (
                    <circle key={f} cx={cx(f)} cy={cy} r={Math.min(7, step / 2 - 2)} fill={hits.has(f) ? C.blue : "transparent"} stroke={hits.has(f) ? "#0b1120" : "rgba(255,255,255,0.3)"} strokeWidth={hits.has(f) ? 2 : 1.5}>
                        <title>{`Frame ${f}: ${hits.has(f) ? "detection" : "no detection"}`}</title>
                    </circle>
                ))}
                <g fontSize={12} fill={C.text}>
                    <line x1={cx(4)} x2={cx(4)} y1={cy - 12} y2={cy - 60} stroke={C.muted} />
                    <text x={cx(4) - 4} y={cy - 68}>Single-frame noise: no alert</text>
                    <line x1={cx(alertAt)} x2={cx(alertAt)} y1={cy - 28} y2={cy - 92} stroke={C.critical} strokeWidth={1.5} />
                    <circle cx={cx(alertAt)} cy={cy - 96} r={5} fill={C.critical} />
                    <text x={cx(alertAt)} y={cy - 108} textAnchor="middle" fontWeight={600}>{`Alert: ${K} of last ${N}`}</text>
                </g>
                <text x={w / 2} y={H - 10} textAnchor="middle" fontSize={12} fill={C.muted}>Video frames</text>
            </Frame>
        </div>
    );
}

const range = (n: number) => Array.from({ length: n + 1 }, (_, i) => i);
const pred = range(14).map(i => i * 7);

const charts: Record<string, { title: string; note?: string; render: () => ReactNode }> = {
    "fixed-schedule": {
        title: "Same replacement date, different wear",
        note: "Illustrative data",
        render: () => (
            <LineChart
                x={range(13)} xLabel="Weeks since replacement" yLabel="% of part life used" yMax={100}
                series={[
                    { name: "Heavy-use tool", values: range(13).map(i => Math.round(i * 100 / 13)), color: C.orange },
                    { name: "Light-use tool", values: range(13).map(i => Math.round(i * 80 / 13)), color: C.blue },
                ]}
                vLine={{ x: 13, text: "Fixed replacement (3 months)" }}
            />
        ),
    },
    "utilisation-gap": {
        title: "Part life used at replacement, by tool (fixed schedule)",
        note: "Illustrative data",
        render: () => (
            <BarChart
                labels={["T1", "T2", "T3", "T4", "T5", "T6", "T7", "T8"]}
                series={[{ name: "Life used", values: [80, 83, 85, 88, 91, 94, 97, 100], color: C.blue }]}
                yLabel="% of part life used" fmt={v => `${v}%`} labelBars={[0, 7]}
                bracket={{ from: 80, to: 100, text: "20% gap" }}
            />
        ),
    },
    extrapolation: {
        title: "Why tree models fail outside the training range",
        note: "Synthetic data, concept only",
        render: () => (
            <LineChart
                x={range(10)} xLabel="Cumulative usage" yLabel="Wear" yMax={100}
                shadeX={{ from: 0, to: 6, text: "Seen in training" }}
                series={[
                    { name: "Tree model", values: [0, 10, 20, 30, 40, 50, 60, 60, 60, 60, 60], color: C.orange },
                    { name: "Actual wear", values: [0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100], color: C.neutral },
                    { name: "Linear model", values: [0, 10, 20, 30, 40, 50, 60, 71, 81, 92, 102], color: C.blue, dashed: true },
                ]}
            />
        ),
    },
    threshold: {
        title: "How the alert threshold absorbs model error",
        note: "Illustrative data",
        render: () => (
            <LineChart
                x={range(14)} xLabel="Weeks since replacement" yLabel="Predicted wear" yMax={100}
                series={[{ name: "Predicted wear", values: pred, color: C.blue }]}
                band={{ name: "Model error (±8)", lower: pred.map(v => Math.max(0, v - 8)), upper: pred.map(v => v + 8), color: C.blue }}
                refLines={[
                    { y: 90, text: "Historical safe limit", color: C.neutral },
                    { y: 82, text: "Alert threshold", color: C.critical, dashed: true, below: true },
                ]}
                marker={{ x: 82 / 7, y: 82, text: "Alert fires" }}
            />
        ),
    },
    "class-imbalance": {
        title: "Rare defects before and after synthetic augmentation",
        note: "Illustrative data",
        render: () => (
            <BarChart
                labels={["Defect A", "Defect B", "Defect C", "Defect D", "Defect E"]}
                series={[
                    { name: "Real only", values: [1200, 800, 150, 40, 15], color: C.blue },
                    { name: "Real + synthetic", values: [1200, 800, 600, 500, 450], color: C.orange },
                ]}
                yLabel="Training samples" fmt={v => (v >= 1000 ? `${v / 1000}K` : String(v))}
            />
        ),
    },
    "x-of-y": {
        title: "How the X-out-of-Y rule filters noise",
        note: "Illustrative",
        render: () => <XofYChart />,
    },
    latency: {
        title: "Per-frame latency",
        render: () => (
            <BarChart
                labels={["Initial model (GPU)", "Quantised model (CPU)"]}
                series={[{ name: "Latency", values: [40, 20], color: C.blue }]}
                yLabel="ms per frame" fmt={v => `${v} ms`}
            />
        ),
    },
    "cycle-time": {
        title: "Time to diagnose a bad file",
        note: "Approximate",
        render: () => (
            <BarChart
                labels={["Before (manual escalation)", "After (agent)"]}
                series={[{ name: "Working days", values: [5, 1.5], color: C.blue }]}
                yLabel="Working days to diagnose" fmt={v => (v === 1.5 ? "1–2 days" : `${v} days`)}
            />
        ),
    },
    "onboarding-time": {
        title: "Time to onboard a new use case",
        note: "Approximate",
        render: () => (
            <BarChart
                labels={["Manual", "Agent-driven"]}
                series={[{ name: "Weeks", values: [3, 1], color: C.blue }]}
                yLabel="Weeks to production-ready" fmt={v => `~${v} wk`}
            />
        ),
    },
};

export default function Chart({ id }: { id: string }) {
    const chart = charts[id];
    if (!chart) return null;
    return (
        <figure className="my-8 p-5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm">
            <figcaption className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
                <span className="font-semibold text-white">{chart.title}</span>
                {chart.note && <span className="text-xs text-gray-400 italic">{chart.note}</span>}
            </figcaption>
            {chart.render()}
        </figure>
    );
}
