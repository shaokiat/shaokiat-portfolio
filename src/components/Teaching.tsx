import { BookOpen, GraduationCap, type LucideIcon } from "lucide-react";
import Reveal from "./Reveal";
import { pan } from "@/lib/utils";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

// Shown as an overlapping row; the hovered one lifts to the front.
const photos = [
    { file: "ite-group.jpg", alt: "AI Bridges workshop group photo with ITE students and volunteers" },
    { file: "ite-workshop.jpg", alt: "Students at laptops during a workshop" },
    { file: "volunteers.jpg", alt: "Micron volunteers at Raikan Ilmu 2026" },
    { file: "basics-of-ai.jpg", alt: "Stage screen reading Unlock the Basics of AI" },
];

function IconTile({ Icon, color }: { Icon: LucideIcon; color: string }) {
    return (
        <div
            className="w-10 h-10 shrink-0 rounded-lg flex items-center justify-center border"
            style={{ color, borderColor: `color-mix(in oklab, ${color} 35%, transparent)`, background: `color-mix(in oklab, ${color} 12%, transparent)` }}
        >
            <Icon className="w-5 h-5" aria-hidden="true" />
        </div>
    );
}

export default function Teaching() {
    return (
        <Reveal as="section" id="teaching" className="mx-auto max-w-[1160px] px-6 sm:px-8 pt-20 scroll-mt-20">
            <p className="eyebrow mb-2">Teaching and writing</p>
            <h2 className="mb-6 text-[32px] font-extrabold leading-[1.15]">Sharing what I learn</h2>

            <div className="bg-card border border-border rounded-2xl p-6 flex flex-col gap-5">
                <div className="flex flex-col gap-3">
                    <div className="flex items-center gap-4">
                        <IconTile Icon={GraduationCap} color="var(--tile-green)" />
                        <div>
                            <div className="font-bold">AI Bridges</div>
                            <div className="text-[13px] text-muted-foreground">Volunteer master trainer · External Relations, GAIN (Global AI Network) ERG</div>
                        </div>
                    </div>
                    <p className="max-w-[760px] text-[15px] text-muted-foreground leading-relaxed">
                        I teach practical AI at community centres and schools. For GAIN, I reach out to community clubs, schools and AI Singapore about working together on AI literacy.
                    </p>
                </div>
                <div className="grid grid-cols-2 gap-2 pt-1 sm:flex sm:gap-0">
                    {photos.map((p) => (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                            key={p.file}
                            src={`${basePath}/teaching/${p.file}`}
                            alt={p.alt}
                            width={1000}
                            height={625}
                            loading="lazy"
                            className="relative w-full sm:w-[28%] h-auto rounded-lg border-2 border-foreground/80 shadow-[-8px_0_20px_rgba(0,0,0,0.45)] sm:not-first:-ml-[4%] [transition:translate_500ms_ease-out,scale_500ms_ease-out,z-index_0s_500ms] hover:[transition:translate_500ms_ease-out,scale_500ms_ease-out,z-index_0s] hover:z-10 motion-safe:hover:-translate-y-1.5 motion-safe:hover:scale-105"
                        />
                    ))}
                </div>
            </div>

            <a href="https://shaokiat.github.io/shaokiat-blog/" target="_blank" rel="noopener noreferrer" className="group mt-4 bg-card border border-border rounded-2xl p-6 flex flex-col md:flex-row md:items-start gap-6 card-hover">
                <div className="min-w-0 flex-1 flex flex-col gap-3">
                    <div className="flex items-center gap-4">
                        <IconTile Icon={BookOpen} color="var(--tile-blue)" />
                        <div>
                            <div className="font-bold group-hover:text-accent-hover transition-colors">Technical blog</div>
                            <div className="text-[13px] text-muted-foreground">Writing</div>
                        </div>
                    </div>
                    <p className="text-[15px] text-muted-foreground leading-relaxed">Study guides and write-ups from my projects and certifications.</p>
                    <div className="flex flex-wrap gap-2 text-[13px] text-muted-foreground">
                        {["Kubernetes", "GCP", "GenAI agents", "MLOps"].map((topic) => (
                            <span key={topic} className="border border-border-strong rounded-full px-3 py-1">{topic}</span>
                        ))}
                    </div>
                    <span className="text-sm font-semibold text-accent group-hover:text-accent-hover transition-colors">
                        Read <span aria-hidden="true" className="inline-block transition-transform group-hover:translate-x-1">→</span>
                    </span>
                </div>
                <div className="w-full md:w-[520px] md:shrink-0 aspect-[16/9] overflow-hidden rounded-lg border border-border">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={`${basePath}/projects/blog-scroll.jpg`} alt="" loading="lazy" className={pan} />
                </div>
            </a>
        </Reveal>
    );
}
