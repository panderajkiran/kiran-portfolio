"use client";

import { useRef, useState } from "react";
import { motion, useInView, type Variants } from "framer-motion";
import { skillsData } from "@/data/skills";
import { Code2, Globe, Database, Wrench } from "lucide-react";

const iconMap: Record<string, React.ReactNode> = {
    Code2: <Code2 size={22} />,
    Globe: <Globe size={22} />,
    Database: <Database size={22} />,
    Wrench: <Wrench size={22} />,
};

const fadeUp: Variants = {
    hidden: { opacity: 0, y: 40 },
    visible: (delay: number = 0) => ({
        opacity: 1,
        y: 0,
        transition: { duration: 0.6, delay, ease: "easeOut" as const },
    }),
};


export default function Skills() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-80px" });
    const [hoveredCard, setHoveredCard] = useState<string | null>(null);

    return (
        <section id="skills" className="section gradient-bg" ref={ref}>
            <div className="container">
                {/* Header */}
                <motion.p
                    variants={fadeUp}
                    initial="hidden"
                    animate={isInView ? "visible" : "hidden"}
                    custom={0}
                    style={{
                        textAlign: "center",
                        fontSize: "0.85rem",
                        fontWeight: 600,
                        letterSpacing: "0.15em",
                        color: "var(--accent-violet-light)",
                        textTransform: "uppercase",
                        marginBottom: "0.75rem",
                    }}
                >
                    Technical Expertise
                </motion.p>
                <motion.h2
                    variants={fadeUp}
                    initial="hidden"
                    animate={isInView ? "visible" : "hidden"}
                    custom={0.1}
                    className="section-title"
                >
                    Skills & Technologies
                </motion.h2>
                <motion.p
                    variants={fadeUp}
                    initial="hidden"
                    animate={isInView ? "visible" : "hidden"}
                    custom={0.2}
                    className="section-subtitle"
                >
                    A growing toolkit of languages, frameworks, and tools — carefully built through
                    real projects, coursework, and self-directed learning.
                </motion.p>

                {/* Skills grid */}
                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
                        gap: "1.75rem",
                    }}
                >
                    {skillsData.map((category, index) => (
                        <motion.div
                            key={category.id}
                            variants={fadeUp}
                            initial="hidden"
                            animate={isInView ? "visible" : "hidden"}
                            custom={0.3 + index * 0.12}
                            onMouseEnter={() => setHoveredCard(category.id)}
                            onMouseLeave={() => setHoveredCard(null)}
                            className="glass-card"
                            style={{
                                padding: "2rem",
                                cursor: "default",
                                position: "relative",
                                overflow: "hidden",
                                transition: "all 0.3s ease-out",
                                borderColor:
                                    hoveredCard === category.id
                                        ? "rgba(124,58,237,0.5)"
                                        : "rgba(148,163,184,0.15)",
                                boxShadow:
                                    hoveredCard === category.id
                                        ? "0 0 40px rgba(124,58,237,0.15), 0 18px 45px rgba(15,23,42,0.7)"
                                        : "0 18px 45px rgba(15,23,42,0.7)",
                                transform:
                                    hoveredCard === category.id ? "translateY(-6px)" : "none",
                            }}
                        >
                            {/* Background glow */}
                            <div
                                style={{
                                    position: "absolute",
                                    top: "-20px",
                                    right: "-20px",
                                    width: "100px",
                                    height: "100px",
                                    borderRadius: "50%",
                                    background:
                                        "radial-gradient(circle, rgba(124,58,237,0.12), transparent)",
                                    transition: "opacity 0.3s",
                                    opacity: hoveredCard === category.id ? 1 : 0,
                                }}
                            />

                            {/* Icon */}
                            <div
                                style={{
                                    width: "48px",
                                    height: "48px",
                                    borderRadius: "12px",
                                    background:
                                        "linear-gradient(135deg, rgba(124,58,237,0.25), rgba(56,189,248,0.15))",
                                    border: "1px solid rgba(124,58,237,0.3)",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    color: "var(--accent-violet-light)",
                                    marginBottom: "1.2rem",
                                }}
                            >
                                {iconMap[category.icon]}
                            </div>

                            {/* Category title */}
                            <h3
                                style={{
                                    fontFamily: "Sora, sans-serif",
                                    fontSize: "1.05rem",
                                    fontWeight: 700,
                                    color: "#f9fafb",
                                    marginBottom: "0.4rem",
                                }}
                            >
                                {category.title}
                            </h3>
                            <p
                                style={{
                                    fontSize: "0.83rem",
                                    color: "var(--text-muted)",
                                    marginBottom: "1.25rem",
                                    lineHeight: 1.5,
                                }}
                            >
                                {category.description}
                            </p>

                            {/* Skill pills */}
                            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
                                {category.skills.map((skill, i) => (
                                    <motion.span
                                        key={skill}
                                        initial={{ opacity: 0, scale: 0.8 }}
                                        animate={
                                            isInView
                                                ? { opacity: 1, scale: 1 }
                                                : { opacity: 0, scale: 0.8 }
                                        }
                                        transition={{
                                            duration: 0.3,
                                            delay: 0.4 + index * 0.12 + i * 0.04,
                                        }}
                                        className="skill-pill"
                                    >
                                        {skill}
                                    </motion.span>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
