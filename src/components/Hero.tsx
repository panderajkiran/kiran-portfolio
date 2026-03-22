"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { motion, type Variants } from "framer-motion";
import { ArrowDown, BriefcaseIcon, MessageCircle } from "lucide-react";

const fadeUp: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: (delay: number) => ({
        opacity: 1,
        y: 0,
        transition: { duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] },
    }),
};

const imageFade: Variants = {
    hidden: { opacity: 0, scale: 0.9, x: 20 },
    visible: {
        opacity: 1,
        scale: 1,
        x: 0,
        transition: { duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] },
    },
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
                overflow: "hidden",
            }}
        >
            <div className="container" style={{ position: "relative", zIndex: 1 }}>
                <div 
                    style={{ 
                        display: "grid", 
                        gridTemplateColumns: "1fr 1fr", 
                        gap: "4rem", 
                        alignItems: "center",
                        paddingTop: "4rem"
                    }}
                    className="hero-grid"
                >
                    {/* Left Content */}
                    <div style={{ textAlign: "left" }}>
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
                                background: "rgba(142,110,225,0.08)",
                                border: "1px solid rgba(142,110,225,0.2)",
                                fontSize: "0.82rem",
                                fontWeight: 500,
                                color: "var(--accent-violet-light)",
                                letterSpacing: "0.03em",
                                marginBottom: "1.5rem"
                            }}
                        >
                            <span
                                style={{
                                    width: 8,
                                    height: 8,
                                    borderRadius: "50%",
                                    background: "#e16eb5",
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
                                fontSize: "clamp(2.5rem, 6vw, 4.5rem)",
                                fontWeight: 800,
                                lineHeight: 1.1,
                                letterSpacing: "-0.02em",
                                color: "#2d2438",
                                marginBottom: "1rem"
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
                                fontSize: "clamp(1rem, 2vw, 1.25rem)",
                                fontWeight: 500,
                                background: "linear-gradient(135deg, #8e6ee1, #e16eb5)",
                                WebkitBackgroundClip: "text",
                                WebkitTextFillColor: "transparent",
                                backgroundClip: "text",
                                marginBottom: "1.5rem"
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
                                maxWidth: "550px",
                                fontSize: "1.02rem",
                                lineHeight: 1.8,
                                color: "var(--text-muted)",
                                marginBottom: "2rem"
                            }}
                        >
                            I build purposeful digital experiences — blending strong fundamentals 
                            in data science with full-stack engineering skills.
                        </motion.p>

                        {/* CTA Buttons */}
                        <motion.div
                            variants={fadeUp}
                            initial="hidden"
                            animate="visible"
                            custom={0.7}
                            style={{ display: "flex", gap: "1rem", flexWrap: "wrap", marginBottom: "3rem" }}
                        >
                            <button
                                onClick={() => handleScroll("projects")}
                                className="btn-primary"
                            >
                                <BriefcaseIcon size={18} />
                                View Work
                            </button>
                            <button
                                onClick={() => handleScroll("contact")}
                                className="btn-secondary"
                            >
                                <MessageCircle size={18} />
                                Connect
                            </button>
                        </motion.div>

                        {/* StatsRow */}
                        <motion.div
                            variants={fadeUp}
                            initial="hidden"
                            animate="visible"
                            custom={0.85}
                            style={{ display: "flex", gap: "2.5rem" }}
                        >
                            {[
                                { value: "5+", label: "Projects" },
                                { value: "8.2", label: "CGPA" },
                                { value: "3+", label: "Years" },
                            ].map((stat) => (
                                <div key={stat.label}>
                                    <div
                                        style={{
                                            fontFamily: "Sora, sans-serif",
                                            fontSize: "1.5rem",
                                            fontWeight: 700,
                                            background: "linear-gradient(135deg, #8e6ee1, #e16eb5)",
                                            WebkitBackgroundClip: "text",
                                            WebkitTextFillColor: "transparent",
                                            backgroundClip: "text",
                                        }}
                                    >
                                        {stat.value}
                                    </div>
                                    <div style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>
                                        {stat.label}
                                    </div>
                                </div>
                            ))}
                        </motion.div>
                    </div>

                    {/* Right Image */}
                    <div style={{ position: "relative", display: "flex", justifyContent: "center" }}>
                        <motion.div
                            variants={imageFade}
                            initial="hidden"
                            animate="visible"
                            style={{ position: "relative" }}
                        >
                            {/* Decorative Blobs */}
                            <div
                                style={{
                                    position: "absolute",
                                    top: "5%",
                                    right: "-10%",
                                    width: "120%",
                                    height: "120%",
                                    background: "radial-gradient(circle, rgba(142,110,225,0.15), transparent 70%)",
                                    zIndex: 0,
                                    filter: "blur(40px)"
                                }}
                            />
                            
                            <div
                                className="float-animation"
                                style={{
                                    width: "clamp(280px, 35vw, 420px)",
                                    height: "clamp(280px, 35vw, 420px)",
                                    borderRadius: "40px",
                                    overflow: "hidden",
                                    border: "8px solid white",
                                    boxShadow: "0 25px 50px -12px rgba(142, 110, 225, 0.25)",
                                    position: "relative",
                                    zIndex: 1,
                                    transform: "rotate(2deg)"
                                }}
                            >
                                <Image
                                    src="/avatar.png"
                                    alt="Raj Kiran Pandey"
                                    fill
                                    style={{ objectFit: "cover" }}
                                    priority
                                />
                            </div>
                            
                            {/* Accent Card */}
                            <motion.div
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 1, duration: 0.8 }}
                                style={{
                                    position: "absolute",
                                    bottom: "10%",
                                    right: "-5%",
                                    padding: "1rem 1.5rem",
                                    background: "rgba(255, 255, 255, 0.9)",
                                    backdropFilter: "blur(10px)",
                                    borderRadius: "16px",
                                    boxShadow: "0 10px 25px rgba(0,0,0,0.05)",
                                    zIndex: 2,
                                    border: "1px solid rgba(142, 110, 225, 0.1)"
                                }}
                            >
                                <div style={{ fontSize: "0.85rem", fontWeight: 700, color: "#2d2438" }}>
                                    Internship Ready
                                </div>
                                <div style={{ fontSize: "0.7rem", color: "var(--text-muted)" }}>
                                    Next.js & Data Science
                                </div>
                            </motion.div>
                        </motion.div>
                    </div>
                </div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5, duration: 0.6 }}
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
                <ArrowDown
                    size={20}
                    color="var(--text-muted)"
                    className="bounce-animation"
                />
            </motion.div>
        </section>
    );
}
