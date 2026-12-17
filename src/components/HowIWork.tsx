import Reveal from "./Reveal";

const steps = [
    {
        title: "Prove the problem first.",
        body: "Before building any model, I used existing data to show a 20% utilisation gap between the most and least used tools.",
        color: "var(--tile-blue)",
    },
    {
        title: "Agree the error limit up front.",
        body: "The engineers and I set a 5% tolerance before I tested on cycles the model had never seen.",
        color: "var(--tile-green)",
    },
    {
        title: "Test on the line before rollout.",
        body: "We ran one tool to its predicted life and inspected the wafers for about two months, with no impact on production.",
        color: "var(--tile-orange)",
    },
    {
        title: "Leave the risk call with the engineer.",
        body: "The process engineer signs off before a part runs longer. In the validation agent, the pipeline makes the pass or fail call and the model doesn't.",
        color: "var(--tile-violet)",
    },
];

export default function HowIWork() {
    return (
        <Reveal as="section" id="how" className="mx-auto max-w-[1160px] px-6 sm:px-8 pt-20 scroll-mt-20">
            <p className="eyebrow mb-2">How I work</p>
            <h2 className="text-3xl md:text-4xl font-extrabold leading-[1.15]">How I get engineers to trust a new system</h2>

            <ol className="relative mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
                {/* gradient rail joining the steps on wide screens */}
                <span
                    aria-hidden="true"
                    className="hidden lg:block absolute top-[15px] left-4 right-4 h-px"
                    style={{ background: "linear-gradient(to right, var(--tile-blue), var(--tile-green), var(--tile-orange), var(--tile-violet))", opacity: 0.6 }}
                />
                {steps.map((s, i) => (
                    <li key={s.title} className="relative">
                        <span
                            className="relative z-10 flex w-8 h-8 items-center justify-center rounded-full text-sm font-bold text-background"
                            style={{ background: s.color, boxShadow: `0 0 16px -2px ${s.color}` }}
                        >
                            {i + 1}
                        </span>
                        <h3 className="mt-4 font-bold">{s.title}</h3>
                        <p className="mt-1 text-[15px] text-muted-foreground leading-relaxed">{s.body}</p>
                    </li>
                ))}
            </ol>
        </Reveal>
    );
}
