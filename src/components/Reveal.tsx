"use client";

import { motion } from "framer-motion";

export default function Reveal({
    children,
    className,
    id,
    as = "div",
}: {
    children: React.ReactNode;
    className?: string;
    id?: string;
    as?: "div" | "section";
}) {
    const Tag = as === "section" ? motion.section : motion.div;
    return (
        <Tag
            id={id}
            className={className}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5 }}
        >
            {children}
        </Tag>
    );
}
