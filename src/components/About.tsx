"use client";

import { motion } from "framer-motion";
import { Search, Zap, Rocket, Users, TrendingUp } from "lucide-react";

const steps = [
    {
        icon: <Search className="w-3.5 h-3.5" />,
        title: "Discover",
        proof: "Found 20% underutilization in fixed-schedule maintenance.",
        se: "Discovery call",
        dot: "bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.6)]",
        chip: "bg-blue-500/10 border-blue-500/20 text-blue-300",
    },
    {
        icon: <Zap className="w-3.5 h-3.5" />,
        title: "Prototype",
        proof: "A wear model engineers could question.",
        se: "POC / Demo",
        dot: "bg-purple-500 shadow-[0_0_10px_rgba(168,85,247,0.6)]",
        chip: "bg-purple-500/10 border-purple-500/20 text-purple-300",
    },
    {
        icon: <Rocket className="w-3.5 h-3.5" />,
        title: "Productionize",
        proof: "Validated 2 months against real failures. Runs on GCP.",
        se: "Technical validation",
        dot: "bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.6)]",
        chip: "bg-green-500/10 border-green-500/20 text-green-300",
    },
    {
        icon: <Users className="w-3.5 h-3.5" />,
        title: "Adopt",
        proof: "Engineers act on alerts across 3 workstations.",
        se: "Adoption",
        dot: "bg-orange-500 shadow-[0_0_10px_rgba(249,115,22,0.6)]",
        chip: "bg-orange-500/10 border-orange-500/20 text-orange-300",
    },
];

export default function About() {
    return (
        <section id="work" className="py-20 bg-black/20">
            <div className="container mx-auto px-6 max-w-5xl">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-16 text-center"
                >
                    <h2 className="text-3xl md:text-5xl font-bold mb-4">From discovery to adoption</h2>
                    <p className="text-gray-300">
                        My predictive maintenance model at Micron, step by step.
                    </p>
                </motion.div>

                <div className="relative">
                    {/* Pipeline line: vertical on mobile, horizontal on desktop */}
                    <div className="absolute left-3 top-3 bottom-3 w-px bg-gradient-to-b from-blue-500 via-green-500 to-orange-500 md:left-[calc(12.5%-0.5625rem)] md:right-[calc(12.5%-0.5625rem)] md:bottom-auto md:w-auto md:h-px md:bg-gradient-to-r" />

                    <ol className="relative grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-6">
                        {steps.map((step, index) => (
                            <motion.li
                                key={step.title}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="relative pl-10 md:pl-0 md:text-center"
                            >
                                <div className={`absolute left-0 top-0 md:relative md:mx-auto z-10 w-6 h-6 rounded-full flex items-center justify-center text-white ${step.dot}`}>
                                    {step.icon}
                                </div>
                                <h3 className="font-bold text-white md:mt-4 mb-1">{step.title}</h3>
                                <p className="text-sm text-gray-300 leading-relaxed mb-3">{step.proof}</p>
                                <span className={`inline-block px-2.5 py-1 rounded-full border text-xs ${step.chip}`}>
                                    {step.se}
                                </span>
                            </motion.li>
                        ))}
                    </ol>
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 }}
                    className="mt-10 p-6 rounded-2xl bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-white/10 backdrop-blur-sm flex flex-col sm:flex-row items-center justify-center gap-3 text-center sm:text-left"
                >
                    <TrendingUp className="w-8 h-8 text-green-400 shrink-0" />
                    <p className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-400">
                        ~$2M / yr saved
                    </p>
                    <p className="text-sm text-gray-300 sm:ml-2">Confirmed by the global SPARES team</p>
                </motion.div>
            </div>
        </section>
    );
}
