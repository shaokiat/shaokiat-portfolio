import Link from "next/link";
import { Cloud, Sparkles } from "lucide-react";
import Reveal from "./Reveal";

const caseStudies = [
    { label: "Predictive maintenance", slug: "predictive-maintenance" },
    { label: "Agent onboarding skills", slug: "agent-ml-workflow" },
    { label: "Data-validation agent", slug: "data-validation-agent" },
    { label: "CV defect detection", slug: "cv-defect-detection" },
];

const stack = [
    { label: "LLM & agents", items: "Claude · Gemini · Google ADK · MCP · LangGraph · RAG · evals" },
    { label: "ML", items: "scikit-learn · PyTorch · YOLO · vLLM" },
    { label: "Cloud & data", items: "GCP (BigQuery, Cloud Run, GKE) · Postgres · Cloudflare" },
    { label: "Languages", items: "Python · TypeScript · SQL · React" },
];

const rowClass = "flex flex-col sm:flex-row gap-x-8 gap-y-2 py-5 border-b border-border";
const dateClass = "sm:w-[180px] sm:shrink-0 text-sm text-muted-foreground";
const linkClass = "text-accent hover:text-accent-hover transition-colors";

export default function Experience() {
    return (
        <Reveal as="section" id="experience" className="mx-auto max-w-[1160px] px-6 sm:px-8 pt-20 scroll-mt-20">
            <p className="eyebrow mb-5">Experience</p>
            <div className="border-t border-border">
                <div className={rowClass}>
                    <div className={dateClass}>Jul 2023 – Present</div>
                    <div className="min-w-0 flex-1">
                        <div className="font-bold">AI Engineer II · Micron Semiconductor Asia</div>
                        <div className="text-[15px] text-muted-foreground">
                            Delivery lead for predictive maintenance. Project lead for computer vision defect detection: 6 people across 4 countries, 2× faster with no GPU.
                        </div>
                        <div className="text-[13px] text-muted-foreground mt-1">PyTorch · YOLO · GKE · Google ADK · Gemini</div>
                        <div className="text-[13px] text-muted-foreground mt-2">
                            Case studies:{" "}
                            {caseStudies.map((c, i) => (
                                <span key={c.slug}>
                                    {i > 0 && " · "}
                                    <Link href={`/experience/${c.slug}`} className={linkClass}>{c.label}</Link>
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
                <div className={rowClass}>
                    <div className={dateClass}>Ongoing</div>
                    <div className="min-w-0 flex-1">
                        <div className="font-bold">Volunteer master trainer · AI Bridges</div>
                        <div className="text-[15px] text-muted-foreground">
                            Bridging the AI knowledge gap: I teach practical AI to the general public, polytechnic and ITE students, and residents at community centres.
                        </div>
                    </div>
                </div>
                <div className={rowClass}>
                    <div className={dateClass}>Aug 2022 – Jul 2023</div>
                    <div className="min-w-0 flex-1">
                        <div className="font-bold">Software Engineer · Angsana Technology</div>
                        <div className="text-[15px] text-muted-foreground">
                            Full-stack on MPA Singapore&apos;s digitalisation platform. Ran client demos on their bunker ships.
                        </div>
                        <div className="text-[13px] text-muted-foreground mt-1">TypeScript · GitHub Actions · CI/CD</div>
                    </div>
                </div>
            </div>

            <div className="flex flex-col lg:flex-row gap-4 mt-8">
                <div className="lg:flex-1">
                    <p className="eyebrow mb-3">Certifications</p>
                    <div className="flex flex-col gap-3">
                        {[
                            { Icon: Cloud, title: "Professional Cloud Architect", org: "Google Cloud", status: "Certified", bg: "bg-good" },
                            { Icon: Sparkles, title: "Claude Certified Architect – Foundations", org: "Anthropic", status: "In progress", bg: "bg-warn" },
                        ].map(({ Icon, title, org, status, bg }) => (
                            <div key={title} className="bg-card border border-border rounded-xl px-5 py-4 flex items-center justify-between gap-3">
                                <div className="flex items-center gap-3.5 min-w-0">
                                    <div className="w-11 h-11 shrink-0 bg-raised border border-border-hover rounded-lg flex items-center justify-center text-muted-foreground">
                                        <Icon className="w-5 h-5" aria-hidden="true" />
                                    </div>
                                    <div className="min-w-0">
                                        <div className="font-bold">{title}</div>
                                        <div className="text-sm text-muted-foreground">{org}</div>
                                    </div>
                                </div>
                                <span className={`shrink-0 text-xs text-background ${bg} px-2.5 py-0.5 rounded-full font-semibold`}>{status}</span>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="lg:flex-1">
                    <p className="eyebrow mb-3">Stack</p>
                    <div className="bg-card border border-border rounded-xl px-5 py-4 flex flex-col gap-2 text-sm">
                        {stack.map((s) => (
                            <div key={s.label} className="flex flex-col sm:flex-row gap-x-4 gap-y-1">
                                <span className="sm:w-[110px] sm:shrink-0 text-muted-foreground">{s.label}</span>
                                <span className="flex-1">{s.items}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </Reveal>
    );
}
