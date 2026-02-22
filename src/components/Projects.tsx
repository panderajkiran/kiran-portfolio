"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { projectsData, type Project } from "@/data/projects";
import {
    ExternalLink,
    Github,
    X,
    ChevronRight,
    Star,
    CheckCircle2,
    Lightbulb,
    User,
    Zap,
} from "lucide-react";

const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: (delay: number = 0) => ({
        opacity: 1,
        y: 0,
        transition: { duration: 0.6, delay, ease: "easeOut" },
    }),
};

export default function Projects() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-80px" });
    const [selectedProject, setSelectedProject] = useState<Project | null>(null);

    const featured = projectsData.find((p) => p.featured)!;
    const others = projectsData.filter((p) => !p.featured);

    return (
        <section id="projects" className="section" ref={ref}>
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
                    What I&apos;ve Built
                </motion.p>
                <motion.h2
                    variants={fadeUp}
                    initial="hidden"
                    animate={isInView ? "visible" : "hidden"}
                    custom={0.1}
                    className="section-title"
                >
                    Projects
                </motion.h2>
                <motion.p
                    variants={fadeUp}
                    initial="hidden"
                    animate={isInView ? "visible" : "hidden"}
                    custom={0.2}
                    className="section-subtitle"
                >
                    A collection of projects that demonstrate my growth as a developer — from
                    database design to full-stack applications.
                </motion.p>

                {/* Featured Project */}
                <motion.div
                    variants={fadeUp}
                    initial="hidden"
                    animate={isInView ? "visible" : "hidden"}
                    custom={0.3}
                    className="glass-card"
                    style={{
                        padding: "2.5rem",
                        marginBottom: "2rem",
                        position: "relative",
                        overflow: "hidden",
                    }}
                >
                    {/* Featured badge */}
                    <div
                        style={{
                            position: "absolute",
                            top: "1.5rem",
                            right: "1.5rem",
                            display: "flex",
                            alignItems: "center",
                            gap: "0.3rem",
                            padding: "0.3rem 0.85rem",
                            borderRadius: "9999px",
                            background: "rgba(251,191,36,0.12)",
                            border: "1px solid rgba(251,191,36,0.3)",
                            color: "#fbbf24",
                            fontSize: "0.75rem",
                            fontWeight: 600,
                        }}
                    >
                        <Star size={12} fill="#fbbf24" />
                        Featured
                    </div>

                    {/* Decorative glow */}
                    <div
                        style={{
                            position: "absolute",
                            bottom: "-60px",
                            right: "-60px",
                            width: "200px",
                            height: "200px",
                            borderRadius: "50%",
                            background:
                                "radial-gradient(circle, rgba(124,58,237,0.15), transparent)",
                            zIndex: 0,
                        }}
                    />

                    <div
                        style={{
                            display: "grid",
                            gridTemplateColumns: "1.6fr 1fr",
                            gap: "2.5rem",
                            alignItems: "start",
                            position: "relative",
                            zIndex: 1,
                        }}
                        className="featured-grid"
                    >
                        <div>
                            <h3
                                style={{
                                    fontFamily: "Sora, sans-serif",
                                    fontSize: "1.4rem",
                                    fontWeight: 700,
                                    color: "#f9fafb",
                                    marginBottom: "0.75rem",
                                    lineHeight: 1.3,
                                }}
                            >
                                {featured.title}
                            </h3>
                            <p
                                style={{
                                    color: "var(--text-muted)",
                                    lineHeight: 1.8,
                                    fontSize: "0.95rem",
                                    marginBottom: "1.25rem",
                                }}
                            >
                                {featured.description}
                            </p>

                            {/* Stack pills */}
                            <div
                                style={{
                                    display: "flex",
                                    flexWrap: "wrap",
                                    gap: "0.5rem",
                                    marginBottom: "1.5rem",
                                }}
                            >
                                {featured.stack.map((tech) => (
                                    <span key={tech} className="skill-pill">
                                        {tech}
                                    </span>
                                ))}
                            </div>

                            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
                                <button
                                    id={`project-details-${featured.id}`}
                                    onClick={() => setSelectedProject(featured)}
                                    className="btn-primary"
                                    style={{ fontSize: "0.88rem", padding: "0.7rem 1.5rem" }}
                                >
                                    View Details
                                    <ChevronRight size={16} />
                                </button>
                                {featured.github && (
                                    <a
                                        href={featured.github}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="btn-secondary"
                                        style={{ fontSize: "0.88rem", padding: "0.7rem 1.5rem" }}
                                    >
                                        <Github size={16} />
                                        GitHub
                                    </a>
                                )}
                            </div>
                        </div>

                        {/* Features list */}
                        <div>
                            <h4
                                style={{
                                    fontFamily: "Sora, sans-serif",
                                    fontSize: "0.88rem",
                                    fontWeight: 600,
                                    color: "var(--accent-violet-light)",
                                    textTransform: "uppercase",
                                    letterSpacing: "0.08em",
                                    marginBottom: "1rem",
                                }}
                            >
                                Key Features
                            </h4>
                            <ul
                                style={{
                                    listStyle: "none",
                                    display: "flex",
                                    flexDirection: "column",
                                    gap: "0.65rem",
                                }}
                            >
                                {featured.features.map((f) => (
                                    <li
                                        key={f}
                                        style={{
                                            display: "flex",
                                            alignItems: "flex-start",
                                            gap: "0.55rem",
                                            fontSize: "0.85rem",
                                            color: "var(--text-muted)",
                                            lineHeight: 1.6,
                                        }}
                                    >
                                        <CheckCircle2
                                            size={14}
                                            color="var(--accent-blue-light)"
                                            style={{ flexShrink: 0, marginTop: "2px" }}
                                        />
                                        {f}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </motion.div>

                {/* Other projects grid */}
                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
                        gap: "1.5rem",
                    }}
                >
                    {others.map((project, index) => (
                        <motion.div
                            key={project.id}
                            variants={fadeUp}
                            initial="hidden"
                            animate={isInView ? "visible" : "hidden"}
                            custom={0.5 + index * 0.12}
                            className="glass-card"
                            style={{
                                padding: "1.75rem",
                                display: "flex",
                                flexDirection: "column",
                                gap: "0",
                                cursor: "pointer",
                            }}
                            onClick={() => setSelectedProject(project)}
                            whileHover={{ scale: 1.01 }}
                        >
                            <h3
                                style={{
                                    fontFamily: "Sora, sans-serif",
                                    fontSize: "1rem",
                                    fontWeight: 700,
                                    color: "#f9fafb",
                                    marginBottom: "0.6rem",
                                    lineHeight: 1.4,
                                }}
                            >
                                {project.title}
                            </h3>
                            <p
                                style={{
                                    fontSize: "0.87rem",
                                    color: "var(--text-muted)",
                                    lineHeight: 1.7,
                                    marginBottom: "1.1rem",
                                    flexGrow: 1,
                                }}
                            >
                                {project.shortDescription}
                            </p>

                            <div
                                style={{
                                    display: "flex",
                                    flexWrap: "wrap",
                                    gap: "0.4rem",
                                    marginBottom: "1.25rem",
                                }}
                            >
                                {project.stack.slice(0, 4).map((tech) => (
                                    <span
                                        key={tech}
                                        className="skill-pill"
                                        style={{ fontSize: "0.74rem", padding: "0.3rem 0.7rem" }}
                                    >
                                        {tech}
                                    </span>
                                ))}
                                {project.stack.length > 4 && (
                                    <span
                                        className="skill-pill"
                                        style={{ fontSize: "0.74rem", padding: "0.3rem 0.7rem" }}
                                    >
                                        +{project.stack.length - 4}
                                    </span>
                                )}
                            </div>

                            <button
                                id={`project-learn-${project.id}`}
                                style={{
                                    display: "inline-flex",
                                    alignItems: "center",
                                    gap: "0.35rem",
                                    fontSize: "0.83rem",
                                    fontWeight: 600,
                                    color: "var(--accent-violet-light)",
                                    background: "none",
                                    border: "none",
                                    cursor: "pointer",
                                    padding: "0",
                                    fontFamily: "Inter, sans-serif",
                                    transition: "gap 0.2s",
                                }}
                            >
                                View Details
                                <ExternalLink size={14} />
                            </button>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Modal */}
            <AnimatePresence>
                {selectedProject && (
                    <>
                        <motion.div
                            className="overlay"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setSelectedProject(null)}
                        />
                        <div className="modal-container">
                            <motion.div
                                className="glass-card modal-content"
                                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                                animate={{ opacity: 1, scale: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                                transition={{ duration: 0.3, ease: "easeOut" }}
                                style={{ padding: "2.5rem", position: "relative" }}
                            >
                                {/* Close button */}
                                <button
                                    id="project-modal-close"
                                    onClick={() => setSelectedProject(null)}
                                    style={{
                                        position: "absolute",
                                        top: "1.25rem",
                                        right: "1.25rem",
                                        background: "rgba(148,163,184,0.12)",
                                        border: "none",
                                        borderRadius: "50%",
                                        width: "36px",
                                        height: "36px",
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        cursor: "pointer",
                                        color: "var(--text-muted)",
                                        transition: "all 0.2s",
                                    }}
                                >
                                    <X size={18} />
                                </button>

                                <h2
                                    style={{
                                        fontFamily: "Sora, sans-serif",
                                        fontSize: "1.4rem",
                                        fontWeight: 700,
                                        color: "#f9fafb",
                                        marginBottom: "0.75rem",
                                        paddingRight: "2.5rem",
                                        lineHeight: 1.3,
                                    }}
                                >
                                    {selectedProject.title}
                                </h2>

                                <div
                                    style={{
                                        display: "flex",
                                        flexWrap: "wrap",
                                        gap: "0.4rem",
                                        marginBottom: "1.5rem",
                                    }}
                                >
                                    {selectedProject.stack.map((tech) => (
                                        <span key={tech} className="skill-pill">
                                            {tech}
                                        </span>
                                    ))}
                                </div>

                                {/* Modal sections */}
                                <div
                                    style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}
                                >
                                    <ModalSection
                                        icon={<Lightbulb size={16} />}
                                        title="Problem Statement"
                                        content={selectedProject.problem}
                                    />
                                    <ModalSection
                                        icon={<User size={16} />}
                                        title="My Role"
                                        content={selectedProject.role}
                                    />
                                    <ModalSection
                                        icon={<Zap size={16} />}
                                        title="Key Features"
                                        list={selectedProject.features}
                                    />
                                    <ModalSection
                                        icon={<CheckCircle2 size={16} />}
                                        title="Learning Outcomes"
                                        list={selectedProject.learnings}
                                    />
                                </div>

                                {/* Links */}
                                {(selectedProject.github || selectedProject.demo) && (
                                    <div
                                        style={{
                                            display: "flex",
                                            gap: "0.75rem",
                                            marginTop: "1.75rem",
                                            paddingTop: "1.25rem",
                                            borderTop: "1px solid var(--glass-border)",
                                        }}
                                    >
                                        {selectedProject.github && (
                                            <a
                                                href={selectedProject.github}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="btn-secondary"
                                                style={{ fontSize: "0.88rem", padding: "0.65rem 1.4rem" }}
                                            >
                                                <Github size={16} />
                                                GitHub
                                            </a>
                                        )}
                                        {selectedProject.demo && (
                                            <a
                                                href={selectedProject.demo}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="btn-primary"
                                                style={{ fontSize: "0.88rem", padding: "0.65rem 1.4rem" }}
                                            >
                                                <ExternalLink size={16} />
                                                Live Demo
                                            </a>
                                        )}
                                    </div>
                                )}
                            </motion.div>
                        </div>
                    </>
                )}
            </AnimatePresence>

            <style jsx>{`
        @media (max-width: 768px) {
          .featured-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
        </section>
    );
}

function ModalSection({
    icon,
    title,
    content,
    list,
}: {
    icon: React.ReactNode;
    title: string;
    content?: string;
    list?: string[];
}) {
    return (
        <div>
            <h4
                style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.5rem",
                    fontFamily: "Sora, sans-serif",
                    fontSize: "0.9rem",
                    fontWeight: 600,
                    color: "var(--accent-violet-light)",
                    marginBottom: "0.65rem",
                }}
            >
                {icon}
                {title}
            </h4>
            {content && (
                <p
                    style={{
                        fontSize: "0.9rem",
                        color: "var(--text-muted)",
                        lineHeight: 1.75,
                    }}
                >
                    {content}
                </p>
            )}
            {list && (
                <ul
                    style={{
                        listStyle: "none",
                        display: "flex",
                        flexDirection: "column",
                        gap: "0.5rem",
                    }}
                >
                    {list.map((item) => (
                        <li
                            key={item}
                            style={{
                                display: "flex",
                                alignItems: "flex-start",
                                gap: "0.5rem",
                                fontSize: "0.88rem",
                                color: "var(--text-muted)",
                                lineHeight: 1.65,
                            }}
                        >
                            <span
                                style={{
                                    color: "var(--accent-blue-light)",
                                    flexShrink: 0,
                                    marginTop: "2px",
                                }}
                            >
                                ›
                            </span>
                            {item}
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}
