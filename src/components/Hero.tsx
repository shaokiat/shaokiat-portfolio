import Image from "next/image";
import Link from "next/link";
import { Github, Linkedin } from "lucide-react";
import Hobbies from "./Hobbies";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

export default function Hero() {
    return (
        <header id="top" className="relative mx-auto max-w-[1160px] px-6 sm:px-8 pt-12 md:pt-20 scroll-mt-24">
            <div className="flex flex-col-reverse md:flex-row md:items-center gap-10 md:gap-16">
                <div className="min-w-0 flex-1">
                    <span className="inline-flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px] text-muted-foreground border border-border-strong bg-card/60 px-3 py-1 rounded-2xl sm:rounded-full">
                        <span className="w-[7px] h-[7px] rounded-full bg-good animate-pulse" aria-hidden="true" />
                        <span>AI engineer in Singapore</span>
                        <span aria-hidden="true" className="hidden sm:inline">·</span>
                        <span className="text-accent">Open to FDE and solutions roles</span>
                    </span>

                    <p className="mt-6 text-xl md:text-2xl font-semibold">
                        Hi, I&apos;m Shao Kiat <span aria-hidden="true">👋</span>
                    </p>

                    <h1 className="mt-2 text-5xl sm:text-6xl md:text-7xl font-extrabold leading-[1.02] tracking-[-0.03em]">
                        I get AI into production{" "}
                        <span className="whitespace-nowrap bg-gradient-to-r from-blue-300 via-indigo-300 to-purple-300 bg-clip-text text-transparent">
                            at Micron.
                        </span>
                    </h1>

                    <p className="mt-5 text-lg md:text-xl text-muted-foreground max-w-[640px]">
                        I build ML and LLM systems with the fab engineers who use them.
                    </p>

                    <Hobbies />

                    <div className="mt-8 flex flex-wrap items-center gap-3">
                        <a
                            href="mailto:shaokiat@gmail.com"
                            className="bg-foreground text-background font-semibold px-5 py-3 rounded-lg hover:bg-white transition-colors"
                        >
                            Email me
                        </a>
                        <Link
                            href="/#work"
                            className="group border border-border-strong text-foreground font-semibold px-5 py-3 rounded-lg hover:bg-raised hover:border-border-hover transition-colors"
                        >
                            See my work{" "}
                            <span aria-hidden="true" className="inline-block transition-transform group-hover:translate-y-0.5">↓</span>
                        </Link>
                        <div className="flex items-center gap-1 ml-1">
                            <a href="https://www.linkedin.com/in/shaokiat/" {...ext} aria-label="LinkedIn" className="p-2.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-raised transition-colors">
                                <Linkedin className="w-5 h-5" aria-hidden="true" />
                            </a>
                            <a href="https://github.com/shaokiat" {...ext} aria-label="GitHub" className="p-2.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-raised transition-colors">
                                <Github className="w-5 h-5" aria-hidden="true" />
                            </a>
                        </div>
                    </div>
                </div>

                <div className="group relative shrink-0 self-start md:self-auto" tabIndex={0}>
                    <div
                        className="absolute -inset-4 rounded-full bg-gradient-to-tr from-blue-500 to-purple-500 blur-3xl opacity-30"
                        aria-hidden="true"
                    />
                    <Image
                        src={`${basePath}/profile.jpg`}
                        alt="Shao Kiat"
                        width={320}
                        height={320}
                        priority
                        className="relative w-[120px] h-[120px] md:w-[260px] md:h-[260px] lg:w-[320px] lg:h-[320px] rounded-full object-cover border-2 border-border-strong transition-transform duration-300 motion-safe:group-hover:rotate-6 motion-safe:group-focus:rotate-6"
                    />
                    <span
                        aria-hidden="true"
                        className="pointer-events-none absolute -top-3 -right-4 whitespace-nowrap rounded-2xl rounded-bl-none bg-foreground text-background text-sm font-semibold px-3 py-1.5 opacity-0 transition-opacity group-hover:opacity-100 group-focus:opacity-100"
                    >
                        Hello there!
                    </span>
                </div>
            </div>
        </header>
    );
}
