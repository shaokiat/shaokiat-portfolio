import { isValidElement, type ComponentProps, type ReactElement } from "react";
import Mermaid from "./Mermaid";
import Chart from "./Chart";

type CodeChild = ReactElement<{ className?: string; children?: string }>;

export const mdxComponents = {
    Chart,
    h2: (p: ComponentProps<"h2">) => (
        <h2 className="text-xl font-bold text-white mt-6 mb-2 pb-1.5 border-b border-white/10" {...p} />
    ),
    h3: (p: ComponentProps<"h3">) => (
        <h3 className="text-sm font-semibold uppercase tracking-widest text-blue-400 mt-10 mb-3" {...p} />
    ),
    // A paragraph that is only *Figure N: ...* is a diagram caption.
    p: ({ children, ...p }: ComponentProps<"p">) =>
        isValidElement<{ children?: unknown }>(children) && String(children.props.children).startsWith("Figure") ? (
            <p className="-mt-3 mb-5 text-sm italic text-gray-400 leading-relaxed" {...p}>{children.props.children as string}</p>
        ) : (
            <p className="text-gray-300 leading-relaxed my-4" {...p}>{children}</p>
        ),
    strong: (p: ComponentProps<"strong">) => <strong className="text-white font-semibold" {...p} />,
    em: (p: ComponentProps<"em">) => <em className="text-blue-200" {...p} />,
    ul: (p: ComponentProps<"ul">) => <ul className="my-2 space-y-1 pl-5 list-disc marker:text-blue-400 text-sm text-gray-300" {...p} />,
    ol: (p: ComponentProps<"ol">) => <ol className="my-4 space-y-2 pl-5 list-decimal marker:text-blue-400 text-gray-300" {...p} />,
    li: (p: ComponentProps<"li">) => <li className="leading-relaxed pl-1" {...p} />,
    blockquote: (p: ComponentProps<"blockquote">) => (
        <blockquote className="my-6 rounded-r-xl border-l-2 border-purple-400/60 bg-purple-500/5 px-5 py-1 text-gray-200" {...p} />
    ),
    table: (p: ComponentProps<"table">) => (
        <div className="my-6 overflow-x-auto rounded-xl border border-white/10 bg-white/5">
            <table className="w-full text-sm" {...p} />
        </div>
    ),
    th: (p: ComponentProps<"th">) => (
        <th className="text-left px-4 py-3 text-xs font-semibold uppercase tracking-widest text-blue-400 border-b border-white/10" {...p} />
    ),
    td: (p: ComponentProps<"td">) => <td className="px-4 py-3 text-gray-300 border-b border-white/5" {...p} />,
    code: (p: ComponentProps<"code">) => (
        <code className="px-1.5 py-0.5 rounded bg-white/10 text-blue-200 text-[0.9em]" {...p} />
    ),
    pre: ({ children }: { children: CodeChild }) =>
        children.props.className === "language-mermaid" ? (
            <Mermaid chart={children.props.children ?? ""} />
        ) : (
            <pre className="my-6 p-4 rounded-xl bg-white/5 border border-white/10 overflow-x-auto text-sm">{children}</pre>
        ),
};
