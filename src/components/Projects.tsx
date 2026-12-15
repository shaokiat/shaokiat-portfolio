"use client";

import { motion } from "framer-motion";
import { Github, ExternalLink, ArrowRight, BarChart3, BookOpen, Wallet, Check } from "lucide-react";

type Theme = "purple" | "blue" | "green";

// Full class strings so Tailwind can see them. Each card uses one colour throughout.
const themes: Record<Theme, { text: string; iconBox: string; hoverBorder: string; hoverTitle: string; button: string }> = {
    purple: {
        text: "text-purple-400",
        iconBox: "bg-purple-500/10 group-hover:bg-purple-500/20",
        hoverBorder: "hover:border-purple-500/50",
        hoverTitle: "group-hover:text-purple-400",
        button: "bg-purple-500/10 border-purple-500/20 text-purple-300 hover:bg-purple-500/20",
    },
    blue: {
        text: "text-blue-400",
        iconBox: "bg-blue-500/10 group-hover:bg-blue-500/20",
        hoverBorder: "hover:border-blue-500/50",
        hoverTitle: "group-hover:text-blue-400",
        button: "bg-blue-500/10 border-blue-500/20 text-blue-300 hover:bg-blue-500/20",
    },
    green: {
        text: "text-green-400",
        iconBox: "bg-green-500/10 group-hover:bg-green-500/20",
        hoverBorder: "hover:border-green-500/50",
        hoverTitle: "group-hover:text-green-400",
        button: "bg-green-500/10 border-green-500/20 text-green-300 hover:bg-green-500/20",
    },
};

interface Project {
    title: string;
    status: string;
    value: string;
    highlights: string[];
    stack: { layer: string; items: string[] }[];
    icon: React.ReactNode;
    theme: Theme;
    dot: string;
    cta?: {
        label: string;
        link: string;
        type: "blog" | "github" | "live";
    };
}

const projects: Project[] = [
    {
        title: "Spendlah",
        status: "Live",
        value: "Tracks spending from cards, transfers and payment apps without manual entry.",
        highlights: [
            "Reads alerts from 7 banks and PayLah!, and an LLM handles formats the rules miss",
            "Telegram bot confirms each purchase and sends card bill reminders",
            "Row-level security per user, plus encrypted weekly backups",
        ],
        stack: [
            { layer: "AI", items: ["DeepSeek", "OpenRouter"] },
            { layer: "Backend", items: ["Cloudflare Workers", "Supabase Postgres"] },
            { layer: "App", items: ["React", "Telegram Bot"] },
        ],
        icon: <Wallet className="w-8 h-8" />,
        theme: "purple",
        dot: "bg-emerald-400",
        cta: {
            label: "View Live",
            link: "https://spendlah.app",
            type: "live",
        },
    },
    {
        title: "agentic-cookbook",
        status: "Open source",
        value: "Agent architectures built on raw tool-use APIs, each with a runnable example.",
        highlights: [
            "ReAct, plan-and-execute, memory and multi-agent fan-out",
            "Full agents: text-to-SQL, an options screener with human approval, and deep research",
            "Evals and self-hosted inference on vLLM",
        ],
        stack: [
            { layer: "AI", items: ["Anthropic API", "LangGraph"] },
            { layer: "Infra", items: ["Python", "vLLM", "Streamlit"] },
        ],
        icon: <BarChart3 className="w-8 h-8" />,
        theme: "blue",
        dot: "bg-blue-400",
        cta: {
            label: "View Code",
            link: "https://github.com/shaokiat/agentic-cookbook",
            type: "github",
        },
    },
    {
        title: "Technical Blog",
        status: "Writing",
        value: "Study guides and write-ups from my projects and certifications.",
        highlights: [
            "CKAD prep guide: 8 phases with self-checking labs",
            "Scenarios: ML model serving, canary releases and a timed mock interview",
            "Also covers GCP Cloud Architect, GenAI agents and ML engineering",
        ],
        stack: [{ layer: "Topics", items: ["Kubernetes", "GCP", "GenAI", "MLOps"] }],
        icon: <BookOpen className="w-8 h-8" />,
        theme: "green",
        dot: "bg-green-400",
        cta: {
            label: "Read Articles",
            link: "https://shaokiat.github.io/shaokiat-blog/",
            type: "blog",
        },
    },
];

export default function Projects() {
    return (
        <section id="projects" className="py-20 relative">
            <div className="absolute inset-0 bg-blue-900/5 -skew-y-3 -z-10" />

            <div className="container mx-auto px-6 max-w-6xl">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-16 text-center"
                >
                    <h2 className="text-3xl md:text-5xl font-bold">Technical Projects</h2>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project, index) => {
                        const t = themes[project.theme];
                        return (
                        <motion.div
                            key={project.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className={`group relative flex flex-col p-6 bg-white/5 border border-white/10 rounded-2xl ${t.hoverBorder} transition-colors backdrop-blur-sm`}
                        >
                            <div className="flex items-start justify-between mb-4">
                                <div className={`p-3 rounded-lg transition-colors ${t.iconBox} ${t.text}`}>
                                    {project.icon}
                                </div>
                                <span className="flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-full bg-white/5 border border-white/10 text-gray-300">
                                    <span className={`w-1.5 h-1.5 rounded-full ${project.dot}`} />
                                    {project.status}
                                </span>
                            </div>

                            <h3 className={`text-xl font-bold mb-2 transition-colors ${t.hoverTitle}`}>
                                {project.title}
                            </h3>
                            <p className="text-gray-300 text-sm leading-relaxed mb-5">{project.value}</p>

                            <ul className="space-y-2 mb-6 flex-grow">
                                {project.highlights.map((item) => (
                                    <li key={item} className="flex gap-2 text-sm text-gray-400 leading-snug">
                                        <Check className={`w-4 h-4 mt-0.5 shrink-0 ${t.text}`} />
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>

                            <div className="space-y-2 mb-6 pt-4 border-t border-white/10">
                                {project.stack.map((group) => (
                                    <div key={group.layer} className="flex items-start gap-3">
                                        <span className={`w-16 shrink-0 pt-1 text-[10px] font-semibold uppercase tracking-widest ${t.text}`}>
                                            {group.layer}
                                        </span>
                                        <div className="flex flex-wrap gap-1.5">
                                            {group.items.map((item) => (
                                                <span key={item} className="px-2 py-0.5 text-xs rounded-md bg-white/5 text-gray-300 border border-white/5">
                                                    {item}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {project.cta && (
                                <a
                                    href={project.cta.link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className={`w-full py-3 px-4 rounded-xl font-bold border transition-all flex items-center justify-center gap-2 group/btn ${t.button}`}
                                >
                                    {project.cta.type === "github" && <Github className="w-4 h-4" />}
                                    {project.cta.type === "live" && <ExternalLink className="w-4 h-4" />}
                                    {project.cta.label}
                                    <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                                </a>
                            )}
                        </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
