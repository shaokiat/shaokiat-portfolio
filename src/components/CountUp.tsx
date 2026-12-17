"use client";

import { animate, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useLayoutEffect, useRef, useState } from "react";

// useLayoutEffect warns during static prerender; fall back to useEffect there.
const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

/**
 * Counts a number from `from` to `to` the first time it scrolls into view.
 * The server render shows the final value, so the stat reads correctly without JS.
 */
export default function CountUp({
    from,
    to,
    prefix = "",
    suffix = "",
    decimals = 0,
    duration = 1.4,
}: {
    from: number;
    to: number;
    prefix?: string;
    suffix?: string;
    decimals?: number; // shown while counting; the final value is printed as-is
    duration?: number;
}) {
    const ref = useRef<HTMLSpanElement>(null);
    const inView = useInView(ref, { once: true, margin: "-40px" });
    const reduce = useReducedMotion();
    const [value, setValue] = useState<number>(to);
    const [done, setDone] = useState(true);

    // Before first paint, rewind to the start value so there is no flash of the final number.
    useIsoLayoutEffect(() => {
        if (reduce) return;
        setValue(from);
        setDone(false);
    }, [from, reduce]);

    useEffect(() => {
        if (!inView || reduce) return;
        const controls = animate(from, to, {
            duration,
            ease: [0.16, 1, 0.3, 1],
            onUpdate: setValue,
            onComplete: () => setDone(true),
        });
        return () => controls.stop();
    }, [inView, reduce, from, to, duration]);

    const shown = done ? String(to) : value.toFixed(decimals);
    return (
        <span ref={ref} className="tabular-nums">
            {prefix}
            {shown}
            {suffix}
        </span>
    );
}
