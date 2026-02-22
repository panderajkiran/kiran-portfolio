"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { educationData } from "@/data/education";
import { GraduationCap, MapPin, Calendar, CheckCircle2 } from "lucide-react";

const fadeLeft = {
    hidden: { opacity: 0, x: -50 },
    visible: (delay: number = 0) => ({
        opacity: 1,
        x: 0,
        transition: { duration: 0.6, delay, ease: "easeOut" },
    }),
};

const fadeRight = {
    hidden: { opacity: 0, x: 50 },
    visible: (delay: number = 0) => ({
        opacity: 1,
        x: 0,
        transition: { duration: 0.6, delay, ease: "easeOut" },
    }),
};

const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: (delay: number = 0) => ({
        opacity: 1,
        y: 0,
        transition: { duration: 0.6, delay, ease: "easeOut" },
    }),
};

export default function EducationTimeline() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-80px" });

    return (
        <section id="education" className="section" ref={ref}>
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
                    Academic Journey
                </motion.p>
                <motion.h2
                    variants={fadeUp}
                    initial="hidden"
                    animate={isInView ? "visible" : "hidden"}
                    custom={0.1}
                    className="section-title"
                >
                    Education
                </motion.h2>
                <motion.p
                    variants={fadeUp}
                    initial="hidden"
                    animate={isInView ? "visible" : "hidden"}
                    custom={0.2}
                    className="section-subtitle"
                >
                    A consistent academic path from school to engineering college — built on discipline,
                    curiosity, and a drive to excel.
                </motion.p>

                {/* Timeline container */}
                <div
                    style={{
                        position: "relative",
                        paddingBottom: "2rem",
                    }}
                >
                    {/* Vertical line */}
                    <motion.div
                        initial={{ scaleY: 0 }}
                        animate={isInView ? { scaleY: 1 } : { scaleY: 0 }}
                        transition={{ duration: 1.2, delay: 0.4, ease: "easeOut" }}
                        style={{
                            position: "absolute",
                            left: "50%",
                            top: 0,
                            bottom: 0,
                            width: "2px",
                            background: "linear-gradient(to bottom, #7c3aed, #38bdf8, transparent)",
                            transform: "translateX(-50%)",
                            transformOrigin: "top",
                        }}
                        className="timeline-vertical-line"
                    />

                    {educationData.map((entry, index) => {
                        const isLeft = index % 2 === 0;
                        const delay = 0.3 + index * 0.2;

                        return (
                            <div
                                key={entry.id}
                                style={{
                                    display: "grid",
                                    gridTemplateColumns: "1fr 40px 1fr",
                                    gap: "0",
                                    marginBottom: "3rem",
                                    alignItems: "start",
                                }}
                                className="timeline-row"
                            >
                                {/* Left content */}
                                <div style={{ padding: "0 2rem 0 0" }}>
                                    {isLeft ? (
                                        <motion.div
                                            variants={fadeLeft}
                                            initial="hidden"
                                            animate={isInView ? "visible" : "hidden"}
                                            custom={delay}
                                            className="glass-card"
                                            style={{ padding: "1.75rem" }}
                                        >
                                            <EducationCard entry={entry} isInView={isInView} />
                                        </motion.div>
                                    ) : (
                                        <div />
                                    )}
                                </div>

                                {/* Center dot */}
                                <div
                                    style={{
                                        display: "flex",
                                        justifyContent: "center",
                                        paddingTop: "1.5rem",
                                        position: "relative",
                                        zIndex: 1,
                                    }}
                                >
                                    <motion.div
                                        initial={{ scale: 0 }}
                                        animate={isInView ? { scale: 1 } : { scale: 0 }}
                                        transition={{ duration: 0.4, delay: delay + 0.1 }}
                                        style={{
                                            width: "20px",
                                            height: "20px",
                                            borderRadius: "50%",
                                            background: "linear-gradient(135deg, #7c3aed, #38bdf8)",
                                            border: "3px solid #050816",
                                            boxShadow: "0 0 0 4px rgba(124,58,237,0.25), 0 0 20px rgba(124,58,237,0.3)",
                                            flexShrink: 0,
                                        }}
                                    />
                                </div>

                                {/* Right content */}
                                <div style={{ padding: "0 0 0 2rem" }}>
                                    {!isLeft ? (
                                        <motion.div
                                            variants={fadeRight}
                                            initial="hidden"
                                            animate={isInView ? "visible" : "hidden"}
                                            custom={delay}
                                            className="glass-card"
                                            style={{ padding: "1.75rem" }}
                                        >
                                            <EducationCard entry={entry} isInView={isInView} />
                                        </motion.div>
                                    ) : (
                                        <div />
                                    )}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>

            <style jsx>{`
        @media (max-width: 768px) {
          .timeline-vertical-line {
            left: 20px !important;
          }
          .timeline-row {
            grid-template-columns: 40px 1fr !important;
          }
        }
      `}</style>
        </section>
    );
}

function EducationCard({
    entry,
    isInView,
}: {
    entry: (typeof educationData)[0];
    isInView: boolean;
}) {
    return (
        <div>
            {/* Badge */}
            {entry.current && (
                <span
                    style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "0.3rem",
                        padding: "0.25rem 0.75rem",
                        borderRadius: "9999px",
                        background: "rgba(74,222,128,0.12)",
                        border: "1px solid rgba(74,222,128,0.3)",
                        color: "#4ade80",
                        fontSize: "0.72rem",
                        fontWeight: 600,
                        letterSpacing: "0.05em",
                        marginBottom: "0.75rem",
                    }}
                >
                    <span
                        style={{
                            width: 6,
                            height: 6,
                            borderRadius: "50%",
                            background: "#4ade80",
                            display: "inline-block",
                        }}
                    />
                    Currently Pursuing
                </span>
            )}

            {/* Title */}
            <h3
                style={{
                    fontFamily: "Sora, sans-serif",
                    fontSize: "1.05rem",
                    fontWeight: 700,
                    color: "#f9fafb",
                    marginBottom: "0.4rem",
                    lineHeight: 1.4,
                }}
            >
                {entry.degree}
            </h3>

            {/* Institution */}
            <p
                style={{
                    fontSize: "0.9rem",
                    fontWeight: 600,
                    color: "var(--accent-violet-light)",
                    marginBottom: "0.6rem",
                    display: "flex",
                    alignItems: "center",
                    gap: "0.35rem",
                }}
            >
                <GraduationCap size={15} />
                {entry.institution}
            </p>

            {/* Meta */}
            <div
                style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: "1rem",
                    marginBottom: "0.75rem",
                    fontSize: "0.8rem",
                    color: "var(--text-muted)",
                }}
            >
                <span style={{ display: "flex", alignItems: "center", gap: "0.3rem" }}>
                    <Calendar size={13} />
                    {entry.duration}
                </span>
                <span style={{ display: "flex", alignItems: "center", gap: "0.3rem" }}>
                    <MapPin size={13} />
                    {entry.location}
                </span>
            </div>

            {/* Grade */}
            {entry.grade && (
                <div
                    style={{
                        display: "inline-flex",
                        alignItems: "center",
                        padding: "0.3rem 0.85rem",
                        borderRadius: "9999px",
                        background: "rgba(56,189,248,0.1)",
                        border: "1px solid rgba(56,189,248,0.25)",
                        color: "var(--accent-blue-light)",
                        fontSize: "0.8rem",
                        fontWeight: 600,
                        marginBottom: "1rem",
                    }}
                >
                    {entry.grade}
                </div>
            )}

            {/* Description */}
            <p
                style={{
                    fontSize: "0.88rem",
                    color: "var(--text-muted)",
                    lineHeight: 1.7,
                    marginBottom: "1rem",
                }}
            >
                {entry.description}
            </p>

            {/* Highlights */}
            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.55rem" }}>
                {entry.highlights.map((point, i) => (
                    <li
                        key={i}
                        style={{
                            display: "flex",
                            alignItems: "flex-start",
                            gap: "0.55rem",
                            fontSize: "0.83rem",
                            color: "var(--text-muted)",
                            lineHeight: 1.6,
                        }}
                    >
                        <CheckCircle2
                            size={14}
                            color="var(--accent-violet-light)"
                            style={{ flexShrink: 0, marginTop: "2px" }}
                        />
                        {point}
                    </li>
                ))}
            </ul>
        </div>
    );
}
