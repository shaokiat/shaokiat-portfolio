import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Briefcase, CircleDot } from "lucide-react";
import { getCaseStudies, getCaseStudy } from "@/lib/case-studies";

export const dynamicParams = false;

export async function generateStaticParams() {
    return (await getCaseStudies()).map(c => ({ slug: c.frontmatter.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
    const study = await getCaseStudy((await params).slug);
    return study ? { title: `${study.frontmatter.title} | Shao Kiat`, description: study.frontmatter.summary } : {};
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const all = await getCaseStudies();
    const i = all.findIndex(c => c.frontmatter.slug === slug);
    if (i < 0) notFound();
    const { frontmatter: fm, content } = all[i];
    const next = all[(i + 1) % all.length].frontmatter;

    return (
        <article className="relative py-8">
            <div className="absolute inset-x-0 top-0 h-96 bg-gradient-to-b from-blue-600/15 via-purple-600/5 to-transparent pointer-events-none" />
            <div className="relative container mx-auto px-4 sm:px-6 max-w-3xl">
                <Link href="/#experience" className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors mb-5">
                    <ArrowLeft className="w-4 h-4" /> Back to experience
                </Link>

                <div className="flex flex-wrap items-center gap-3 text-sm mb-3">
                    <span className="flex items-center gap-1.5 text-gray-300"><Briefcase className="w-4 h-4" />{fm.company}</span>
                    <span className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-xs">
                        <CircleDot className="w-3 h-3" />{fm.status}
                    </span>
                </div>
                <h1 className="text-3xl md:text-4xl font-bold leading-tight bg-gradient-to-r from-white via-blue-100 to-purple-200 bg-clip-text text-transparent">
                    {fm.title}
                </h1>
                <p className="mt-3 text-gray-300 leading-relaxed">{fm.summary}</p>
                <p className="mt-2 text-sm text-gray-400"><span className="text-blue-400 font-semibold">My role:</span> {fm.role}</p>

                <div className="grid sm:grid-cols-3 gap-3 mt-5">
                    {fm.metrics.map(m => (
                        <div key={m.label} className="p-3 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm">
                            <div className="text-xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">{m.value}</div>
                            <div className="text-xs text-gray-400 leading-snug">{m.label}</div>
                        </div>
                    ))}
                </div>

                <div className="flex flex-wrap gap-2 mt-4">
                    {fm.stack.map(s => (
                        <span key={s} className="px-2 py-0.5 rounded text-xs bg-blue-500/10 text-blue-300 border border-blue-500/10">{s}</span>
                    ))}
                </div>

                <div className="mt-2">{content}</div>

                <div className="mt-8 pt-4 border-t border-white/10 flex flex-wrap justify-between gap-4 text-sm">
                    <Link href="/#experience" className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors">
                        <ArrowLeft className="w-4 h-4" /> All experience
                    </Link>
                    <Link href={`/experience/${next.slug}`} className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 transition-colors">
                        Next: {next.title} <ArrowRight className="w-4 h-4" />
                    </Link>
                </div>
            </div>
        </article>
    );
}
