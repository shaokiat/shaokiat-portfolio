import Image from "next/image";
import CountUp from "./CountUp";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const stats: { key: string; value: React.ReactNode; label: string }[] = [
    { key: "savings", value: <CountUp from={0} to={2} decimals={1} prefix="~USD " suffix="M" />, label: "realised annual savings" },
    { key: "workstations", value: <CountUp from={10} to={50} prefix="10 → " />, label: "workstations by FY2027" },
    { key: "onboarding", value: <CountUp from={3} to={1} prefix="3 wk → " suffix=" wk" />, label: "to onboard an ML use case" },
    { key: "ai-bridges", value: "AI Bridges", label: "volunteer master trainer, closing the AI gap" },
];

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
                        I deliver AI projects end to end,{" "}
                        <span className="text-accent">and use AI to run the delivery.</span>
                    </h1>
                    <p className="mt-5 text-lg md:text-[19px] text-muted-foreground max-w-[640px]">
                        AI engineer at Micron, Singapore. I lead projects from discovery to adoption and automate the work around them.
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

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 mt-12 border-y border-border">
                {stats.map((s, i) => (
                    <div
                        key={s.key}
                        className={`py-5 ${i < 3 ? "pr-5" : ""} ${i > 0 ? "border-t sm:border-t-0 border-border" : ""}`}
                    >
                        <div className="text-[28px] font-extrabold leading-tight">{s.value}</div>
                        <div className="text-sm text-muted-foreground">{s.label}</div>
                    </div>
                ))}
            </div>
        </header>
    );
}
