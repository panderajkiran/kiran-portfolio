"use client";

import { useEffect, useRef, useState } from "react";
import { motion, type Variants } from "framer-motion";
import { ArrowDown, BriefcaseIcon, MessageCircle } from "lucide-react";
import dynamic from "next/dynamic";

const ThreeBackground = dynamic(() => import("./ThreeBackground"), { ssr: false });

const fadeUp: Variants = {
    hidden: { opacity: 0, y: 40 },
    visible: (delay: number) => ({
        opacity: 1,
        y: 0,
        transition: { duration: 0.7, delay, ease: "easeOut" as const },
    }),
};

export default function Hero() {
    const handleScroll = (id: string) => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: "smooth" });
    };

    return (
        <section
            id="hero"
            style={{
                minHeight: "100vh",
                position: "relative",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                overflow: "hidden",
            }}
        >
            {/* Gradient background */}
            <div
                style={{
                    position: "absolute",
                    inset: 0,
                    background:
                        "radial-gradient(ellipse 80% 70% at 60% 40%, rgba(124,58,237,0.18) 0%, transparent 60%), radial-gradient(ellipse 60% 60% at 20% 70%, rgba(56,189,248,0.12) 0%, transparent 55%), #050816",
                    zIndex: 0,
                }}
            />

            {/* Three.js Canvas */}
            <ThreeBackground />

            {/* Content */}
            <div
                className="container"
                style={{
                    position: "relative",
                    zIndex: 1,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    textAlign: "center",
                    gap: "1.5rem",
                    paddingTop: "6rem",
                    paddingBottom: "4rem",
                }}
            >
                {/* Badge */}
                <motion.div
                    variants={fadeUp}
                    initial="hidden"
                    animate="visible"
                    custom={0.1}
                    style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "0.5rem",
                        padding: "0.4rem 1.1rem",
                        borderRadius: "9999px",
                        background: "rgba(124,58,237,0.12)",
                        border: "1px solid rgba(124,58,237,0.35)",
                        fontSize: "0.82rem",
                        fontWeight: 500,
                        color: "var(--accent-violet-light)",
                        letterSpacing: "0.03em",
                    }}
                >
                    <span
                        style={{
                            width: 8,
                            height: 8,
                            borderRadius: "50%",
                            background: "#4ade80",
                            display: "inline-block",
                            animation: "pulse-glow 2s ease-in-out infinite",
                        }}
                    />
                    Open to opportunities
                </motion.div>

                {/* Name */}
                <motion.h1
                    variants={fadeUp}
                    initial="hidden"
                    animate="visible"
                    custom={0.25}
                    style={{
                        fontFamily: "Sora, sans-serif",
                        fontSize: "clamp(2.8rem, 8vw, 5.5rem)",
                        fontWeight: 800,
                        lineHeight: 1.05,
                        letterSpacing: "-0.02em",
                        color: "#f9fafb",
                    }}
                >
                    Raj Kiran Pandey
                </motion.h1>

                {/* Subheading */}
                <motion.p
                    variants={fadeUp}
                    initial="hidden"
                    animate="visible"
                    custom={0.4}
                    style={{
                        fontFamily: "Sora, sans-serif",
                        fontSize: "clamp(1rem, 2.5vw, 1.35rem)",
                        fontWeight: 500,
                        background: "linear-gradient(135deg, #a78bfa, #38bdf8)",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                        backgroundClip: "text",
                        maxWidth: "600px",
                    }}
                >
                    B.Tech Data Science Student &nbsp;|&nbsp; Aspiring Full Stack Developer
                </motion.p>

                {/* Statement */}
                <motion.p
                    variants={fadeUp}
                    initial="hidden"
                    animate="visible"
                    custom={0.55}
                    style={{
                        maxWidth: "650px",
                        fontSize: "1.05rem",
                        lineHeight: 1.8,
                        color: "var(--text-muted)",
                    }}
                >
                    I build purposeful digital experiences — blending strong fundamentals in data science
                    with full-stack engineering skills. Driven by curiosity, consistency, and a passion
                    for turning complex problems into elegant solutions.
                </motion.p>

                {/* CTA Buttons */}
                <motion.div
                    variants={fadeUp}
                    initial="hidden"
                    animate="visible"
                    custom={0.7}
                    style={{ display: "flex", gap: "1rem", flexWrap: "wrap", justifyContent: "center" }}
                >
                    <button
                        id="hero-view-work-btn"
                        onClick={() => handleScroll("projects")}
                        className="btn-primary"
                    >
                        <BriefcaseIcon size={18} />
                        View My Work
                    </button>
                    <button
                        id="hero-connect-btn"
                        onClick={() => handleScroll("contact")}
                        className="btn-secondary"
                    >
                        <MessageCircle size={18} />
                        Connect With Me
                    </button>
                </motion.div>

                {/* Stats row */}
                <motion.div
                    variants={fadeUp}
                    initial="hidden"
                    animate="visible"
                    custom={0.85}
                    style={{
                        display: "flex",
                        gap: "3rem",
                        marginTop: "1rem",
                        flexWrap: "wrap",
                        justifyContent: "center",
                    }}
                >
                    {[
                        { value: "5+", label: "Projects Built" },
                        { value: "8.2", label: "CGPA" },
                        { value: "3+", label: "Years Coding" },
                    ].map((stat) => (
                        <div key={stat.label} style={{ textAlign: "center" }}>
                            <div
                                style={{
                                    fontFamily: "Sora, sans-serif",
                                    fontSize: "1.8rem",
                                    fontWeight: 700,
                                    background: "linear-gradient(135deg, #a78bfa, #38bdf8)",
                                    WebkitBackgroundClip: "text",
                                    WebkitTextFillColor: "transparent",
                                    backgroundClip: "text",
                                }}
                            >
                                {stat.value}
                            </div>
                            <div style={{ fontSize: "0.8rem", color: "var(--text-muted)", marginTop: "0.2rem" }}>
                                {stat.label}
                            </div>
                        </div>
                    ))}
                </motion.div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.2, duration: 0.6 }}
                style={{
                    position: "absolute",
                    bottom: "2.5rem",
                    left: "50%",
                    transform: "translateX(-50%)",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: "0.4rem",
                    cursor: "pointer",
                    zIndex: 1,
                }}
                onClick={() => handleScroll("about")}
            >
                <span style={{ fontSize: "0.72rem", color: "var(--text-muted)", letterSpacing: "0.1em" }}>
                    SCROLL
                </span>
                <ArrowDown
                    size={18}
                    color="var(--text-muted)"
                    className="bounce-animation"
                />
            </motion.div>
        </section>
    );
}
