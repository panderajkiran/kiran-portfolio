"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { GraduationCap, Code2, Target, Lightbulb } from "lucide-react";

const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: (delay: number = 0) => ({
        opacity: 1,
        y: 0,
        transition: { duration: 0.6, delay, ease: "easeOut" },
    }),
};

const highlights = [
    {
        icon: <GraduationCap size={18} />,
        text: "B.Tech Data Science, Gokaraji Rangaraju Institute of Engineering and Technology ",
    },
    {
        icon: <Code2 size={18} />,
        text: "Full-stack developer proficient in Next.js, Node.js, Java, Python & SQL",
    },
    {
        icon: <Lightbulb size={18} />,
        text: "3+ years of consistent coding journey — from Diploma to B.Tech",
    },
    {
        icon: <Target size={18} />,
        text: "Delivered 5+ projects spanning web, data analysis, and database systems",
    },
];

export default function About() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-80px" });

    return (
        <section id="about" className="section gradient-bg" ref={ref}>
            <div className="container">
                {/* Section Header */}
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
                    Who I Am
                </motion.p>
                <motion.h2
                    variants={fadeUp}
                    initial="hidden"
                    animate={isInView ? "visible" : "hidden"}
                    custom={0.1}
                    className="section-title"
                >
                    About Me
                </motion.h2>
                <motion.p
                    variants={fadeUp}
                    initial="hidden"
                    animate={isInView ? "visible" : "hidden"}
                    custom={0.2}
                    className="section-subtitle"
                >
                    A disciplined engineering student who believes great software is built on strong fundamentals,
                    a growth mindset, and genuine curiosity.
                </motion.p>

                {/* Two-column grid */}
                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "1fr 1.6fr",
                        gap: "2.5rem",
                        alignItems: "start",
                    }}
                    className="about-grid"
                >
                    {/* Left – Profile Image Card */}
                    <motion.div
                        variants={fadeUp}
                        initial="hidden"
                        animate={isInView ? "visible" : "hidden"}
                        custom={0.3}
                        className="glass-card"
                        style={{
                            padding: "2rem",
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center",
                            gap: "1.2rem",
                            position: "relative",
                            overflow: "hidden",
                        }}
                    >
                        {/* Decorative glow */}
                        <div
                            style={{
                                position: "absolute",
                                top: "-40px",
                                right: "-40px",
                                width: "150px",
                                height: "150px",
                                borderRadius: "50%",
                                background: "radial-gradient(circle, rgba(124,58,237,0.2), transparent)",
                                zIndex: 0,
                            }}
                        />

                        {/* Avatar placeholder with initials */}
                        <div
                            style={{
                                width: "160px",
                                height: "160px",
                                borderRadius: "50%",
                                background: "linear-gradient(135deg, rgba(124,58,237,0.3), rgba(56,189,248,0.2))",
                                border: "3px solid rgba(124,58,237,0.4)",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                fontFamily: "Sora, sans-serif",
                                fontSize: "3rem",
                                fontWeight: 700,
                                color: "#a78bfa",
                                position: "relative",
                                zIndex: 1,
                                boxShadow: "0 0 40px rgba(124,58,237,0.2)",
                            }}
                            className="float-animation"
                        >
                            KP
                        </div>

                        {/* Name & Title */}
                        <div style={{ textAlign: "center", position: "relative", zIndex: 1 }}>
                            <h3
                                style={{
                                    fontFamily: "Sora, sans-serif",
                                    fontSize: "1.3rem",
                                    fontWeight: 700,
                                    color: "#f9fafb",
                                    marginBottom: "0.3rem",
                                }}
                            >
                                Raj Kiran Pandey
                            </h3>
                            <p style={{ fontSize: "0.85rem", color: "var(--text-muted)" }}>
                                B.Tech Data Science &bull; Aspiring Full Stack Dev
                            </p>
                        </div>

                        {/* Quick info pills */}
                        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem", justifyContent: "center", position: "relative", zIndex: 1 }}>
                            {["Hyderabad", "2028 Grad", "Open to Work"].map((tag) => (
                                <span key={tag} className="skill-pill">{tag}</span>
                            ))}
                        </div>

                        {/* Social links */}
                        <div style={{ display: "flex", gap: "0.75rem", position: "relative", zIndex: 1 }}>
                            <a
                                href="https://github.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                id="about-github-link"
                                style={{
                                    padding: "0.5rem 1rem",
                                    borderRadius: "9999px",
                                    background: "rgba(124,58,237,0.15)",
                                    border: "1px solid rgba(124,58,237,0.3)",
                                    color: "var(--accent-violet-light)",
                                    fontSize: "0.8rem",
                                    fontWeight: 500,
                                    transition: "all 0.2s",
                                }}
                            >
                                GitHub
                            </a>
                            <a
                                href="https://linkedin.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                id="about-linkedin-link"
                                style={{
                                    padding: "0.5rem 1rem",
                                    borderRadius: "9999px",
                                    background: "rgba(56,189,248,0.12)",
                                    border: "1px solid rgba(56,189,248,0.3)",
                                    color: "var(--accent-blue-light)",
                                    fontSize: "0.8rem",
                                    fontWeight: 500,
                                    transition: "all 0.2s",
                                }}
                            >
                                LinkedIn
                            </a>
                        </div>
                    </motion.div>

                    {/* Right – Text Content */}
                    <div style={{ display: "flex", flexDirection: "column", gap: "1.8rem" }}>
                        {/* Intro */}
                        <motion.div
                            variants={fadeUp}
                            initial="hidden"
                            animate={isInView ? "visible" : "hidden"}
                            custom={0.4}
                            className="glass-card"
                            style={{ padding: "2rem" }}
                        >
                            <h3
                                style={{
                                    fontFamily: "Sora, sans-serif",
                                    fontSize: "1.15rem",
                                    fontWeight: 600,
                                    marginBottom: "1rem",
                                    color: "#f9fafb",
                                }}
                            >
                                My Story
                            </h3>
                            <p
                                style={{
                                    lineHeight: 1.9,
                                    color: "var(--text-muted)",
                                    fontSize: "0.97rem",
                                    marginBottom: "1rem",
                                }}
                            >
                                I&apos;m a B.Tech Data Science student at Gokaraji Rangaraju Institute of Engineering and Technology, Hyderabad —
                                with a background in Computer Science Engineering (Diploma) and strong academic
                                roots. My journey in technology started with a genuine curiosity about how software
                                systems work and how data can drive better decisions.
                            </p>
                            <p
                                style={{ lineHeight: 1.9, color: "var(--text-muted)", fontSize: "0.97rem" }}
                            >
                                Over the years, I&apos;ve evolved from building simple logic programs to engineering
                                complete full-stack applications. I believe in coding with intent — every project
                                I build solves a real problem, is well-structured, and reflects a commitment to
                                quality craftsmanship.
                            </p>
                        </motion.div>

                        {/* Highlights */}
                        <motion.div
                            variants={fadeUp}
                            initial="hidden"
                            animate={isInView ? "visible" : "hidden"}
                            custom={0.5}
                            className="glass-card"
                            style={{ padding: "2rem" }}
                        >
                            <h3
                                style={{
                                    fontFamily: "Sora, sans-serif",
                                    fontSize: "1.15rem",
                                    fontWeight: 600,
                                    marginBottom: "1.25rem",
                                    color: "#f9fafb",
                                }}
                            >
                                Key Highlights
                            </h3>
                            <ul style={{ display: "flex", flexDirection: "column", gap: "0.9rem", listStyle: "none" }}>
                                {highlights.map((item, i) => (
                                    <motion.li
                                        key={i}
                                        variants={fadeUp}
                                        initial="hidden"
                                        animate={isInView ? "visible" : "hidden"}
                                        custom={0.55 + i * 0.08}
                                        style={{
                                            display: "flex",
                                            alignItems: "flex-start",
                                            gap: "0.75rem",
                                            fontSize: "0.93rem",
                                            color: "var(--text-muted)",
                                            lineHeight: 1.6,
                                        }}
                                    >
                                        <span
                                            style={{
                                                color: "var(--accent-violet-light)",
                                                flexShrink: 0,
                                                marginTop: "2px",
                                            }}
                                        >
                                            {item.icon}
                                        </span>
                                        {item.text}
                                    </motion.li>
                                ))}
                            </ul>
                        </motion.div>

                        {/* Career Vision */}
                        <motion.div
                            variants={fadeUp}
                            initial="hidden"
                            animate={isInView ? "visible" : "hidden"}
                            custom={0.75}
                            style={{
                                padding: "1.5rem 2rem",
                                borderRadius: "var(--radius-card)",
                                background:
                                    "linear-gradient(135deg, rgba(124,58,237,0.12), rgba(56,189,248,0.08))",
                                border: "1px solid rgba(124,58,237,0.25)",
                            }}
                        >
                            <h3
                                style={{
                                    fontFamily: "Sora, sans-serif",
                                    fontSize: "0.9rem",
                                    fontWeight: 600,
                                    color: "var(--accent-violet-light)",
                                    textTransform: "uppercase",
                                    letterSpacing: "0.1em",
                                    marginBottom: "0.75rem",
                                }}
                            >
                                Career Vision
                            </h3>
                            <p style={{ fontSize: "0.95rem", lineHeight: 1.8, color: "var(--text-muted)" }}>
                                To become a full-stack engineer at a forward-thinking organization where I can
                                combine my data science background with software engineering skills — building
                                systems that are not just functional, but truly impactful. I aim to contribute
                                to products that improve lives while continuously growing as an engineer.
                            </p>
                        </motion.div>
                    </div>
                </div>
            </div>

            <style jsx>{`
        @media (max-width: 768px) {
          .about-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
        </section>
    );
}
