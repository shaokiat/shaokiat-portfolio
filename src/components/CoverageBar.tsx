"use client";

import { MotionConfig, motion } from "framer-motion";

export default function CoverageBar({ now, target, targetLabel }: { now: number; target: number; targetLabel: string }) {
    return (
        <MotionConfig reducedMotion="user">
            <div role="img" aria-label={`${now}% today, ${targetLabel}`}>
                <div className="relative mt-2 h-2.5 rounded-full bg-white/10">
                    {/* striped stretch up to the target */}
                    <div
                        className="absolute inset-y-0 left-0 rounded-full bg-[repeating-linear-gradient(135deg,rgba(192,132,252,0.35)_0_6px,transparent_6px_12px)]"
                        style={{ width: `${target}%` }}
                    />
                    <motion.div
                        className="absolute inset-y-0 left-0 origin-left rounded-full bg-gradient-to-r from-blue-500 to-purple-500 shadow-[0_0_8px_rgba(129,140,248,0.4)]"
                        style={{ width: `${now}%` }}
                        initial={{ scaleX: 0 }}
                        whileInView={{ scaleX: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.2, delay: 0.3, ease: "easeOut" }}
                    />
                    <div className="absolute -inset-y-1 w-0.5 bg-purple-200" style={{ left: `${target}%` }} />
                </div>
                <div className="relative h-5 mt-1 text-xs text-muted-foreground">
                    <span className="absolute -translate-x-1/2 whitespace-nowrap" style={{ left: `${now}%` }}>Today</span>
                    <span className="absolute -translate-x-1/2 whitespace-nowrap" style={{ left: `${target}%` }}>{targetLabel}</span>
                </div>
            </div>
        </MotionConfig>
    );
}
