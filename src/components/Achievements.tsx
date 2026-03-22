"use client";

import { useRef } from "react";
import { motion, useInView, type Variants } from "framer-motion";
import { achievementsData } from "@/data/achievements";
import { Award, TrendingUp, Users, Star, CheckCircle2, ExternalLink } from "lucide-react";

const iconMap: Record<string, React.ReactNode> = {
    Award: <Award size={24} />,
    TrendingUp: <TrendingUp size={24} />,
    Users: <Users size={24} />,
    Star: <Star size={24} />,
};

const categoryColors: Record<string, { bg: string; border: string; text: string }> = {
    certification: {
        bg: "rgba(251,191,36,0.1)",
        border: "rgba(251,191,36,0.3)",
        text: "#8e6ee1",
    },
    growth: {
        bg: "rgba(74,222,128,0.1)",
        border: "rgba(74,222,128,0.3)",
        text: "#e16eb5",
    },
    leadership: {
        bg: "rgba(225,110,181,0.1)",
        border: "rgba(225,110,181,0.3)",
        text: "var(--accent-blue-light)",
    },
    academic: {
        bg: "rgba(142,110,225,0.12)",
        border: "rgba(142,110,225,0.35)",
        text: "var(--accent-violet-light)",
    },
};

const fadeUp: Variants = {
    hidden: { opacity: 0, y: 40 },
    visible: (delay: number = 0) => ({
        opacity: 1,
        y: 0,
        transition: { duration: 0.6, delay, ease: "easeOut" as const },
    }),
};

export default function Achievements() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-80px" });

    return (
        <section id="achievements" className="section gradient-bg" ref={ref}>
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
                        color: "var(--accent-blue-light)",
                        textTransform: "uppercase",
                        marginBottom: "0.75rem",
                    }}
                >
                    Recognition & Growth
                </motion.p>
                <motion.h2
                    variants={fadeUp}
                    initial="hidden"
                    animate={isInView ? "visible" : "hidden"}
                    custom={0.1}
                    className="section-title"
                >
                    Achievements & Leadership
                </motion.h2>
                <motion.p
                    variants={fadeUp}
                    initial="hidden"
                    animate={isInView ? "visible" : "hidden"}
                    custom={0.2}
                    className="section-subtitle"
                >
                    Beyond academics — a record of consistency, growth, and meaningful contributions
                    inside and outside the classroom.
                </motion.p>

                {/* Achievements grid */}
                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))",
                        gap: "1.75rem",
                    }}
                >
                    {achievementsData.map((item, index) => {
                        const colors = categoryColors[item.category];
                        return (
                            <motion.div
                                key={item.id}
                                variants={fadeUp}
                                initial="hidden"
                                animate={isInView ? "visible" : "hidden"}
                                custom={0.3 + index * 0.12}
                                className="glass-card"
                                style={{ padding: "2rem" }}
                            >
                                {/* Icon */}
                                <div
                                    style={{
                                        width: "52px",
                                        height: "52px",
                                        borderRadius: "14px",
                                        background: colors.bg,
                                        border: `1px solid ${colors.border}`,
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        color: colors.text,
                                        marginBottom: "1.25rem",
                                        animation: "float 4s ease-in-out infinite",
                                        animationDelay: `${index * 0.5}s`,
                                    }}
                                >
                                    {iconMap[item.icon]}
                                </div>

                                {/* Category label */}
                                <div
                                    style={{
                                        display: "inline-flex",
                                        padding: "0.2rem 0.7rem",
                                        borderRadius: "9999px",
                                        background: colors.bg,
                                        border: `1px solid ${colors.border}`,
                                        color: colors.text,
                                        fontSize: "0.72rem",
                                        fontWeight: 600,
                                        letterSpacing: "0.05em",
                                        textTransform: "capitalize",
                                        marginBottom: "0.75rem",
                                    }}
                                >
                                    {item.category}
                                </div>

                                {/* Title */}
                                <h3
                                    style={{
                                        fontFamily: "Sora, sans-serif",
                                        fontSize: "1.05rem",
                                        fontWeight: 700,
                                        color: "#2d2438",
                                        marginBottom: "0.35rem",
                                        lineHeight: 1.4,
                                    }}
                                >
                                    {item.title}
                                </h3>

                                {/* Organization */}
                                {item.organization && (
                                    <p
                                        style={{
                                            fontSize: "0.82rem",
                                            color: "var(--text-muted)",
                                            marginBottom: "1rem",
                                        }}
                                    >
                                        {item.organization}
                                    </p>
                                )}

                                {/* Highlights */}
                                <ul
                                    style={{
                                        listStyle: "none",
                                        display: "flex",
                                        flexDirection: "column",
                                        gap: "0.6rem",
                                    }}
                                >
                                    {item.highlights.map((point, i) => (
                                        <motion.li
                                            key={i}
                                            initial={{ opacity: 0, x: -10 }}
                                            animate={isInView ? { opacity: 1, x: 0 } : {}}
                                            transition={{
                                                duration: 0.4,
                                                delay: 0.4 + index * 0.12 + i * 0.07,
                                            }}
                                            style={{
                                                display: "flex",
                                                alignItems: "flex-start",
                                                gap: "0.5rem",
                                                fontSize: "0.84rem",
                                                color: "var(--text-muted)",
                                                lineHeight: 1.6,
                                            }}
                                        >
                                            <CheckCircle2
                                                size={13}
                                                color={colors.text}
                                                style={{ flexShrink: 0, marginTop: "3px" }}
                                            />
                                            {point}
                                        </motion.li>
                                    ))}
                                </ul>

                                {/* Links */}
                                {item.links && item.links.length > 0 && (
                                    <div
                                        style={{
                                            display: "flex",
                                            flexWrap: "wrap",
                                            gap: "0.75rem",
                                            marginTop: "1.5rem",
                                        }}
                                    >
                                        {item.links.map((link, i) => (
                                            <a
                                                key={i}
                                                href={link.url}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                style={{
                                                    display: "inline-flex",
                                                    alignItems: "center",
                                                    gap: "0.4rem",
                                                    fontSize: "0.78rem",
                                                    fontWeight: 600,
                                                    color: colors.text,
                                                    background: colors.bg,
                                                    border: `1px solid ${colors.border}`,
                                                    padding: "0.4rem 0.8rem",
                                                    borderRadius: "6px",
                                                    textDecoration: "none",
                                                    transition: "all 0.2s ease",
                                                    cursor: "pointer",
                                                }}
                                                onMouseEnter={(e) => {
                                                    e.currentTarget.style.filter = "brightness(1.2)";
                                                    e.currentTarget.style.transform = "translateY(-2px)";
                                                }}
                                                onMouseLeave={(e) => {
                                                    e.currentTarget.style.filter = "none";
                                                    e.currentTarget.style.transform = "none";
                                                }}
                                            >
                                                {link.label}
                                                <ExternalLink size={12} />
                                            </a>
                                        ))}
                                    </div>
                                )}
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
