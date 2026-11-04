"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Briefcase, Calendar } from "lucide-react";

type Group = { label: string; slug?: string; impact: string; ownership: string; stack: string[] };

const experiences: { role: string; company: string; period: string; groups: Group[] }[] = [
    {
        role: "AI Engineer II",
        company: "Micron Semiconductor Asia",
        period: "Jul 2023 – Present",
        groups: [
            {
                label: "Predictive Maintenance Platform",
                slug: "predictive-maintenance",
                impact: "Replaced fixed-schedule part replacement with wear predictions to maximize equipment utilization. Live on 10 workstations, scaling to 50 by FY2027, with ~USD 2M in realized annual savings.",
                ownership: "Sole owner, from discovery to production.",
                stack: ["Python", "scikit-learn", "BigQuery", "Cloud Run"]
            },
            {
                label: "Agent-Driven ML Workflows",
                slug: "agent-ml-workflow",
                impact: "Cut onboarding of a new ML use case across 3 repos from ~3 weeks to ~1 week, with engineer approval at every stage.",
                ownership: "Built a set of custom skills that let a coding agent guide and complete the full onboarding.",
                stack: ["Opencode", "Agent Skills", "Human-in-the-loop", "Jira"]
            },
            {
                label: "LLM Data-Validation Agent",
                slug: "data-validation-agent",
                impact: "Engineers now get the row and likely cause of a failed sensor file in 1–2 days, down from ~1 week of escalation to me. In UAT.",
                ownership: "Self-initiated, sole builder of the ADK agent and its three custom tools.",
                stack: ["Google ADK", "Gemini", "BigQuery", "Python"]
            },
            {
                label: "Computer Vision Defect Detection",
                slug: "cv-defect-detection",
                impact: "Brought automated defect detection to a high-compliance process, with inference 2x faster and no GPU. In late-stage production validation.",
                ownership: "Project lead for 6 people across 4 countries. Owned the ML.",
                stack: ["PyTorch", "YOLO", "GKE", "Streamlit"]
            }
        ]
    },
    {
        role: "Software Engineer",
        company: "Angsana Technology",
        period: "Aug 2022 – Jul 2023",
        groups: [
            {
                label: "MPA Platform",
                impact: "Delivered MPA Singapore's digitalization platform, with CI/CD automating tests and deployments.",
                ownership: "Full stack developer. Met clients and ran demos on their actual bunker ships.",
                stack: ["TypeScript", "GitHub Actions", "CI/CD"]
            }
        ]
    }
];

export default function Experience() {
    return (
        <section id="experience" className="py-20 relative">
            <div className="container mx-auto px-6 max-w-4xl">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-16 text-center"
                >
                    <h2 className="text-3xl md:text-5xl font-bold">Experience</h2>
                </motion.div>

                <div className="relative space-y-10">
                    {/* Vertical timeline line */}
                    <div className="absolute left-0 top-2 bottom-2 w-px bg-gradient-to-b from-blue-500/60 via-blue-500/20 to-transparent" />

                    {experiences.map((exp, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="pl-8 relative"
                        >
                            {/* Timeline dot */}
                            <div className="absolute left-0 top-2 w-3 h-3 rounded-full bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.6)] -translate-x-1/2" />

                            <div className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-blue-500/30 transition-colors backdrop-blur-sm">
                                {/* Header */}
                                <div className="flex flex-wrap items-start justify-between gap-2 mb-1">
                                    <h3 className="text-xl font-bold text-white">{exp.role}</h3>
                                    <div className="flex items-center gap-1.5 text-blue-400 font-mono text-xs">
                                        <Calendar className="w-3.5 h-3.5" />
                                        {exp.period}
                                    </div>
                                </div>
                                <div className="flex items-center gap-2 text-gray-300 text-sm mb-6">
                                    <Briefcase className="w-4 h-4" />
                                    {exp.company}
                                </div>

                                {/* One row per project; rows with a case study link to it */}
                                <div className="space-y-1 -mx-3">
                                    {exp.groups.map(group => {
                                        const row = (
                                            <>
                                                <div className="flex items-center justify-between gap-4 mb-2">
                                                    <p className="text-xs font-semibold uppercase tracking-widest text-blue-400">
                                                        {group.label}
                                                    </p>
                                                    {group.slug && (
                                                        <span className="shrink-0 flex items-center gap-1 text-xs text-gray-400 group-hover/row:text-white transition-colors">
                                                            Case study
                                                            <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover/row:translate-x-0.5" />
                                                        </span>
                                                    )}
                                                </div>
                                                <dl className="grid grid-cols-[4rem_1fr] gap-x-3 gap-y-1.5 text-sm leading-relaxed">
                                                    <dt className="text-gray-400">Impact</dt>
                                                    <dd className="text-white font-medium">{group.impact}</dd>
                                                    <dt className="text-gray-400">Role</dt>
                                                    <dd className="text-gray-300">{group.ownership}</dd>
                                                </dl>
                                                <div className="flex flex-wrap gap-2 mt-3">
                                                    {group.stack.map(tech => (
                                                        <span key={tech} className="px-2 py-0.5 rounded text-xs bg-blue-500/10 text-blue-300 border border-blue-500/10">
                                                            {tech}
                                                        </span>
                                                    ))}
                                                </div>
                                            </>
                                        );
                                        return group.slug ? (
                                            <Link
                                                key={group.label}
                                                href={`/experience/${group.slug}`}
                                                className="group/row block px-3 py-3 rounded-lg hover:bg-white/5 transition-colors"
                                            >
                                                {row}
                                            </Link>
                                        ) : (
                                            <div key={group.label} className="px-3 py-3">{row}</div>
                                        );
                                    })}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
