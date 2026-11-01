"use client";

import { useEffect, useId, useRef } from "react";

export default function Mermaid({ chart }: { chart: string }) {
    const ref = useRef<HTMLDivElement>(null);
    const id = "m" + useId().replace(/:/g, "");

    useEffect(() => {
        let cancelled = false;
        import("mermaid").then(async ({ default: mermaid }) => {
            mermaid.initialize({
                startOnLoad: false,
                flowchart: { nodeSpacing: 28, rankSpacing: 36, padding: 10 },
                theme: "base",
                fontFamily: "var(--font-outfit), sans-serif",
                themeVariables: {
                    darkMode: true,
                    background: "transparent",
                    primaryColor: "#172554",
                    primaryBorderColor: "#3b82f6",
                    primaryTextColor: "#e5e7eb",
                    secondaryColor: "#2e1065",
                    tertiaryColor: "#0f172a",
                    lineColor: "#818cf8",
                    textColor: "#d1d5db",
                    clusterBkg: "rgba(255,255,255,0.03)",
                    clusterBorder: "rgba(168,85,247,0.4)",
                    edgeLabelBackground: "#0b1120",
                    fontSize: "15px",
                },
            });
            const { svg } = await mermaid.render(id, chart);
            if (cancelled || !ref.current) return;
            ref.current.innerHTML = svg;
            // Scale wide diagrams to fit, but not below 75% so labels stay readable (scrolls instead).
            const el = ref.current.querySelector("svg");
            const natural = el?.viewBox.baseVal.width;
            if (el && natural) el.style.minWidth = `${natural * 0.75}px`;
        });
        return () => { cancelled = true; };
    }, [chart, id]);

    return (
        <div className="my-6 lg:-mx-24 p-3 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm overflow-x-auto">
            <div ref={ref} className="min-h-24 [&_svg]:mx-auto" aria-label="Workflow diagram" role="img" />
        </div>
    );
}
