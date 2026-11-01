import fs from "node:fs";
import path from "node:path";
import { compileMDX } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import { mdxComponents } from "@/components/case-study/mdx-components";

export type CaseStudyMeta = {
    title: string;
    slug: string;
    order: number;
    company: string;
    role: string;
    status: string;
    stack: string[];
    summary: string;
    metrics: { value: string; label: string }[];
};

const dir = path.join(process.cwd(), "src/content/experience");

async function compile(file: string) {
    return compileMDX<CaseStudyMeta>({
        source: fs.readFileSync(path.join(dir, file), "utf8"),
        components: mdxComponents,
        options: { parseFrontmatter: true, mdxOptions: { remarkPlugins: [remarkGfm] } },
    });
}

export async function getCaseStudies() {
    const all = await Promise.all(fs.readdirSync(dir).filter(f => f.endsWith(".mdx")).map(compile));
    return all.sort((a, b) => a.frontmatter.order - b.frontmatter.order);
}

export async function getCaseStudy(slug: string) {
    return (await getCaseStudies()).find(c => c.frontmatter.slug === slug);
}
