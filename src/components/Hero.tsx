import Image from "next/image";
import ProofStrip from "./ProofStrip";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export default function Hero() {
    return (
        <header id="top" className="mx-auto max-w-[1160px] px-6 sm:px-8 pt-10 md:pt-16 scroll-mt-24">
            <div className="flex flex-col-reverse md:flex-row md:items-center gap-10 md:gap-12">
                <div className="min-w-0 flex-1">
                    <span className="inline-flex items-center gap-2 text-[13px] text-accent border border-border-strong px-3 py-1 rounded-full">
                        <span className="w-[7px] h-[7px] rounded-full bg-good" aria-hidden="true" />
                        Open to forward deployed &amp; solutions engineering roles
                    </span>
                    <h1 className="mt-5 text-4xl sm:text-5xl md:text-6xl font-extrabold leading-[1.06] tracking-[-0.02em]">
                        I build AI systems with the engineers who use them,{" "}
                        <span className="text-accent">and get them into production.</span>
                    </h1>
                    <p className="mt-5 text-lg md:text-[19px] text-muted-foreground max-w-[640px]">
                        AI engineer at Micron in Singapore. My users are process engineers in the fab. I work with them from the first conversation until the system is part of how they run their tools.
                    </p>
                </div>

                <div className="relative shrink-0 self-start md:self-auto">
                    <div
                        className="absolute inset-0 rounded-full bg-gradient-to-tr from-blue-500 to-purple-500 blur-3xl opacity-30"
                        aria-hidden="true"
                    />
                    <Image
                        src={`${basePath}/profile.jpg`}
                        alt="Shao Kiat"
                        width={220}
                        height={220}
                        priority
                        className="relative w-[160px] h-[160px] md:w-[220px] md:h-[220px] rounded-full object-cover border-2 border-border-strong"
                    />
                </div>
            </div>

            <ProofStrip />
        </header>
    );
}
