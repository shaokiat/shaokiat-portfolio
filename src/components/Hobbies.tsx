"use client";

import { useState } from "react";

// Add one true sentence to `line` and it shows when the chip is hovered, focused or tapped.
const hobbies: { emoji: string; name: string; color: string; line?: string }[] = [
    { emoji: "🏂", name: "Snowboarding", color: "var(--tile-blue)" },
    { emoji: "🏍️", name: "Motorcycling", color: "var(--tile-orange)" },
    { emoji: "🎾", name: "Tennis", color: "var(--tile-green)" },
    { emoji: "🤿", name: "Diving", color: "var(--tile-blue)" },
    { emoji: "📷", name: "Photography", color: "var(--tile-violet)" },
];

export default function Hobbies() {
    const [active, setActive] = useState<string>();
    const hasLines = hobbies.some((h) => h.line);
    const line = hobbies.find((h) => h.name === active)?.line;

    return (
        <div className="mt-7">
            <p className="text-sm text-muted-foreground mb-2">When I&apos;m not working</p>
            <ul className="flex flex-wrap gap-2">
                {hobbies.map((h) => {
                    const chip = (
                        <>
                            <span aria-hidden="true">{h.emoji}</span> {h.name}
                        </>
                    );
                    const cls = "inline-block text-sm px-3 py-1.5 rounded-full border backdrop-blur";
                    const style = {
                        borderColor: `color-mix(in oklab, ${h.color} 35%, transparent)`,
                        background: `color-mix(in oklab, ${h.color} 12%, transparent)`,
                    };
                    return (
                        <li key={h.name}>
                            {h.line ? (
                                <button
                                    type="button"
                                    className={cls}
                                    style={style}
                                    onMouseEnter={() => setActive(h.name)}
                                    onFocus={() => setActive(h.name)}
                                    onClick={() => setActive(h.name)}
                                >
                                    {chip}
                                </button>
                            ) : (
                                <span className={cls} style={style}>{chip}</span>
                            )}
                        </li>
                    );
                })}
            </ul>
            {hasLines && (
                <p className="mt-2 min-h-[1.6em] text-sm text-muted-foreground" aria-live="polite">{line}</p>
            )}
        </div>
    );
}
