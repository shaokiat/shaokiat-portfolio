import { BookOpen, GraduationCap, Ship } from "lucide-react";
import Reveal from "./Reveal";

const items = [
    {
        Icon: GraduationCap,
        color: "var(--tile-green)",
        title: "AI Bridges",
        meta: "Volunteer master trainer",
        body: "I teach practical AI to the general public, polytechnic and ITE students, and residents at community centres.",
    },
    {
        Icon: BookOpen,
        color: "var(--tile-blue)",
        title: "Technical blog",
        meta: "Writing",
        body: "Study guides from my certs and projects: CKAD with self-checking labs, GCP, GenAI agents and MLOps.",
        link: { label: "Read", href: "https://shaokiat.github.io/shaokiat-blog/" },
    },
    {
        Icon: Ship,
        color: "var(--tile-orange)",
        title: "Client demos at Angsana",
        meta: "Software engineer, 2022 to 2023",
        body: "I ran demos of our platform for clients on board their bunker ships.",
    },
];

export default function Teaching() {
    return (
        <Reveal as="section" id="teaching" className="mx-auto max-w-[1160px] px-6 sm:px-8 pt-20 scroll-mt-20">
            <p className="eyebrow mb-2">Teaching and writing</p>
            <h2 className="text-3xl md:text-4xl font-extrabold leading-[1.15]">I explain AI to people outside the field</h2>

            <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
                {items.map(({ Icon, color, title, meta, body, link }) => {
                    const inner = (
                        <>
                            <div
                                className="w-10 h-10 rounded-lg flex items-center justify-center border"
                                style={{ color, borderColor: `color-mix(in oklab, ${color} 35%, transparent)`, background: `color-mix(in oklab, ${color} 12%, transparent)` }}
                            >
                                <Icon className="w-5 h-5" aria-hidden="true" />
                            </div>
                            <div>
                                <div className="font-bold group-hover:text-accent-hover transition-colors">{title}</div>
                                <div className="text-xs text-muted-foreground">{meta}</div>
                            </div>
                            <p className="text-[15px] text-muted-foreground leading-relaxed">{body}</p>
                            {link && (
                                <span className="mt-auto text-sm font-semibold text-accent group-hover:text-accent-hover transition-colors">
                                    {link.label}{" "}
                                    <span aria-hidden="true" className="inline-block transition-transform group-hover:translate-x-1">→</span>
                                </span>
                            )}
                        </>
                    );
                    const cls = "group bg-card border border-border rounded-2xl p-6 flex flex-col gap-3";
                    return link ? (
                        <a key={title} href={link.href} target="_blank" rel="noopener noreferrer" className={`${cls} card-hover`}>
                            {inner}
                        </a>
                    ) : (
                        <div key={title} className={cls}>{inner}</div>
                    );
                })}
            </div>
        </Reveal>
    );
}
