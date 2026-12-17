import Image from "next/image";
import Link from "next/link";
import { Github, Linkedin } from "lucide-react";
import CountUp from "./CountUp";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

const stats = [
    { key: "savings", value: <CountUp from={0} to={2} decimals={1} prefix="~USD " suffix="M" />, label: "saved a year by predictive maintenance" },
    { key: "diagnose", value: <CountUp from={7} to={2} prefix="1 wk → " suffix=" days" />, label: "to diagnose a bad file, with my LLM agent" },
    { key: "onboard", value: <CountUp from={3} to={1} prefix="3 wk → " suffix=" wk" duration={2} />, label: "to onboard an ML use case, with agent skills" },
];

export default function Hero() {
    return (
        <header id="top" className="relative mx-auto max-w-[1160px] px-6 sm:px-8 pt-12 md:pt-20 scroll-mt-24">
            <div className="flex flex-col-reverse md:flex-row md:items-center gap-10 md:gap-16">
                <div className="min-w-0 flex-1">
                    <span className="inline-flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px] text-muted-foreground border border-border-strong bg-card/60 px-3 py-1 rounded-full">
                        <span className="w-[7px] h-[7px] rounded-full bg-good animate-pulse" aria-hidden="true" />
                        <span className="font-semibold text-foreground">Shao Kiat</span>
                        <span aria-hidden="true">·</span>
                        <span>AI engineer in Singapore</span>
                        <span aria-hidden="true">·</span>
                        <span className="text-accent">Open to FDE and solutions roles</span>
                    </span>

                    <h1 className="mt-6 text-5xl sm:text-6xl md:text-7xl font-extrabold leading-[1.02] tracking-[-0.03em]">
                        I get AI into production{" "}
                        <span className="whitespace-nowrap bg-gradient-to-r from-blue-300 via-indigo-300 to-purple-300 bg-clip-text text-transparent">
                            at Micron.
                        </span>
                    </h1>

                    <p className="mt-5 text-lg md:text-xl text-muted-foreground max-w-[640px]">
                        I build ML and LLM systems with the fab engineers who use them.
                    </p>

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

                <div className="relative shrink-0 self-start md:self-auto">
                    <div
                        className="absolute -inset-4 rounded-full bg-gradient-to-tr from-blue-500 to-purple-500 blur-3xl opacity-30"
                        aria-hidden="true"
                    />
                    <Image
                        src={`${basePath}/profile.jpg`}
                        alt="Shao Kiat"
                        width={200}
                        height={200}
                        priority
                        className="relative w-[140px] h-[140px] md:w-[200px] md:h-[200px] rounded-full object-cover border-2 border-border-strong"
                    />
                </div>
            </div>

            <div className="mt-14 grid grid-cols-1 sm:grid-cols-3 border-y border-border divide-y sm:divide-y-0 sm:divide-x divide-border">
                {stats.map((s) => (
                    <div key={s.key} className="py-5 sm:px-6 sm:first:pl-0">
                        <div className="text-[28px] md:text-[32px] font-extrabold leading-tight tracking-[-0.01em]">{s.value}</div>
                        <div className="mt-1 text-sm text-muted-foreground">{s.label}</div>
                    </div>
                ))}
            </div>
        </header>
    );
}
