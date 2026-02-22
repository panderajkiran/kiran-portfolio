"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Send, Linkedin, Github, Mail, CheckCircle2, AlertCircle } from "lucide-react";

const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: (delay: number = 0) => ({
        opacity: 1,
        y: 0,
        transition: { duration: 0.6, delay, ease: "easeOut" },
    }),
};

export default function Contact() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-80px" });
    const [formData, setFormData] = useState({ name: "", email: "", message: "" });
    const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
    const [errors, setErrors] = useState<Record<string, string>>({});

    const validate = () => {
        const newErrors: Record<string, string> = {};
        if (!formData.name.trim()) newErrors.name = "Name is required";
        if (!formData.email.trim()) newErrors.email = "Email is required";
        else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))
            newErrors.email = "Please enter a valid email";
        if (!formData.message.trim()) newErrors.message = "Message is required";
        else if (formData.message.trim().length < 20)
            newErrors.message = "Message should be at least 20 characters";
        return newErrors;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const validationErrors = validate();
        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            return;
        }
        setErrors({});
        setStatus("sending");

        // Simulate send (integrate EmailJS/Formspree here)
        await new Promise((r) => setTimeout(r, 1500));
        setStatus("success");
        setFormData({ name: "", email: "", message: "" });
        setTimeout(() => setStatus("idle"), 5000);
    };

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
        if (errors[name]) {
            setErrors((prev) => ({ ...prev, [name]: "" }));
        }
    };

    return (
        <section id="contact" className="section" ref={ref}>
            {/* Gradient hero background for contact */}
            <div style={{ position: "relative" }}>
                <div
                    style={{
                        position: "absolute",
                        inset: 0,
                        background:
                            "radial-gradient(ellipse 70% 60% at 50% 50%, rgba(124,58,237,0.12) 0%, transparent 65%)",
                        pointerEvents: "none",
                    }}
                />

                <div className="container" style={{ position: "relative" }}>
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
                        Get In Touch
                    </motion.p>
                    <motion.h2
                        variants={fadeUp}
                        initial="hidden"
                        animate={isInView ? "visible" : "hidden"}
                        custom={0.1}
                        className="section-title"
                    >
                        Let&apos;s Connect
                    </motion.h2>
                    <motion.p
                        variants={fadeUp}
                        initial="hidden"
                        animate={isInView ? "visible" : "hidden"}
                        custom={0.2}
                        className="section-subtitle"
                    >
                        Whether you have an opportunity, a collaboration idea, or just want to say hi —
                        I&apos;m always happy to connect. Let&apos;s build something great together.
                    </motion.p>

                    {/* Two-column layout */}
                    <div
                        style={{
                            display: "grid",
                            gridTemplateColumns: "1fr 1.4fr",
                            gap: "2.5rem",
                            alignItems: "start",
                        }}
                        className="contact-grid"
                    >
                        {/* Left: CTAs & info */}
                        <div style={{ display: "flex", flexDirection: "column", gap: "1.75rem" }}>
                            <motion.div
                                variants={fadeUp}
                                initial="hidden"
                                animate={isInView ? "visible" : "hidden"}
                                custom={0.3}
                                className="glass-card"
                                style={{ padding: "2rem" }}
                            >
                                <h3
                                    style={{
                                        fontFamily: "Sora, sans-serif",
                                        fontSize: "1.1rem",
                                        fontWeight: 700,
                                        color: "#f9fafb",
                                        marginBottom: "0.6rem",
                                    }}
                                >
                                    Open to Opportunities
                                </h3>
                                <p
                                    style={{
                                        fontSize: "0.9rem",
                                        color: "var(--text-muted)",
                                        lineHeight: 1.8,
                                        marginBottom: "1.5rem",
                                    }}
                                >
                                    I&apos;m currently looking for internships, collaborations, and entry-level roles
                                    in full-stack development or data engineering. If my profile resonates with
                                    what you&apos;re building, I&apos;d love to hear from you.
                                </p>

                                {/* Social links */}
                                <div style={{ display: "flex", flexDirection: "column", gap: "0.85rem" }}>
                                    <ContactLink
                                        href="mailto:kiran@example.com"
                                        icon={<Mail size={18} />}
                                        label="kiran@example.com"
                                        color="var(--accent-violet-light)"
                                        id="contact-email-link"
                                    />
                                    <ContactLink
                                        href="https://linkedin.com"
                                        icon={<Linkedin size={18} />}
                                        label="linkedin.com/in/kiranpandey"
                                        color="var(--accent-blue-light)"
                                        id="contact-linkedin-link"
                                        external
                                    />
                                    <ContactLink
                                        href="https://github.com"
                                        icon={<Github size={18} />}
                                        label="github.com/kiranpandey"
                                        color="#9ca3af"
                                        id="contact-github-link"
                                        external
                                    />
                                </div>
                            </motion.div>

                            {/* Quick CTA */}
                            <motion.div
                                variants={fadeUp}
                                initial="hidden"
                                animate={isInView ? "visible" : "hidden"}
                                custom={0.45}
                                style={{
                                    padding: "1.75rem",
                                    borderRadius: "var(--radius-card)",
                                    background:
                                        "linear-gradient(135deg, rgba(124,58,237,0.18), rgba(56,189,248,0.1))",
                                    border: "1px solid rgba(124,58,237,0.3)",
                                    display: "flex",
                                    flexDirection: "column",
                                    gap: "1rem",
                                }}
                            >
                                <h3
                                    style={{
                                        fontFamily: "Sora, sans-serif",
                                        fontSize: "1rem",
                                        fontWeight: 700,
                                        color: "#f9fafb",
                                    }}
                                >
                                    Quick Links
                                </h3>
                                <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
                                    <a
                                        href="https://linkedin.com"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        id="contact-linkedin-cta"
                                        className="btn-primary"
                                        style={{ fontSize: "0.85rem", padding: "0.65rem 1.4rem" }}
                                    >
                                        <Linkedin size={16} />
                                        View LinkedIn
                                    </a>
                                    <a
                                        href="https://github.com"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        id="contact-github-cta"
                                        className="btn-secondary"
                                        style={{ fontSize: "0.85rem", padding: "0.65rem 1.4rem" }}
                                    >
                                        <Github size={16} />
                                        GitHub
                                    </a>
                                </div>
                            </motion.div>
                        </div>

                        {/* Right: Contact form */}
                        <motion.div
                            variants={fadeUp}
                            initial="hidden"
                            animate={isInView ? "visible" : "hidden"}
                            custom={0.4}
                            className="glass-card"
                            style={{ padding: "2.25rem" }}
                        >
                            <h3
                                style={{
                                    fontFamily: "Sora, sans-serif",
                                    fontSize: "1.15rem",
                                    fontWeight: 700,
                                    color: "#f9fafb",
                                    marginBottom: "1.5rem",
                                }}
                            >
                                Send a Message
                            </h3>

                            {status === "success" ? (
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    style={{
                                        display: "flex",
                                        flexDirection: "column",
                                        alignItems: "center",
                                        gap: "1rem",
                                        padding: "3rem 1rem",
                                        textAlign: "center",
                                    }}
                                >
                                    <CheckCircle2 size={48} color="#4ade80" />
                                    <h4
                                        style={{
                                            fontFamily: "Sora, sans-serif",
                                            fontSize: "1.1rem",
                                            fontWeight: 700,
                                            color: "#f9fafb",
                                        }}
                                    >
                                        Message Sent!
                                    </h4>
                                    <p style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>
                                        Thank you for reaching out. I&apos;ll get back to you soon.
                                    </p>
                                </motion.div>
                            ) : (
                                <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
                                    {/* Name */}
                                    <FormField
                                        id="contact-name"
                                        label="Your Name"
                                        name="name"
                                        type="text"
                                        placeholder="Kiran Pandey"
                                        value={formData.name}
                                        onChange={handleChange}
                                        error={errors.name}
                                    />

                                    {/* Email */}
                                    <FormField
                                        id="contact-email"
                                        label="Email Address"
                                        name="email"
                                        type="email"
                                        placeholder="you@example.com"
                                        value={formData.email}
                                        onChange={handleChange}
                                        error={errors.email}
                                    />

                                    {/* Message */}
                                    <div>
                                        <label
                                            htmlFor="contact-message"
                                            style={{
                                                display: "block",
                                                fontSize: "0.85rem",
                                                fontWeight: 500,
                                                color: "var(--text-muted)",
                                                marginBottom: "0.4rem",
                                            }}
                                        >
                                            Message
                                        </label>
                                        <textarea
                                            id="contact-message"
                                            name="message"
                                            rows={5}
                                            placeholder="Tell me about your project or opportunity..."
                                            value={formData.message}
                                            onChange={handleChange}
                                            style={{
                                                width: "100%",
                                                padding: "0.85rem 1rem",
                                                borderRadius: "12px",
                                                background: "rgba(15,23,42,0.6)",
                                                border: errors.message
                                                    ? "1px solid rgba(248,113,113,0.5)"
                                                    : "1px solid var(--glass-border)",
                                                color: "var(--text-primary)",
                                                fontSize: "0.9rem",
                                                outline: "none",
                                                resize: "vertical",
                                                fontFamily: "Inter, sans-serif",
                                                transition: "border-color 0.2s",
                                                lineHeight: 1.6,
                                            }}
                                        />
                                        {errors.message && (
                                            <p
                                                style={{
                                                    fontSize: "0.78rem",
                                                    color: "#f87171",
                                                    marginTop: "0.3rem",
                                                    display: "flex",
                                                    alignItems: "center",
                                                    gap: "0.3rem",
                                                }}
                                            >
                                                <AlertCircle size={12} />
                                                {errors.message}
                                            </p>
                                        )}
                                    </div>

                                    <button
                                        id="contact-submit-btn"
                                        type="submit"
                                        className="btn-primary"
                                        disabled={status === "sending"}
                                        style={{
                                            width: "100%",
                                            justifyContent: "center",
                                            opacity: status === "sending" ? 0.7 : 1,
                                        }}
                                    >
                                        {status === "sending" ? (
                                            "Sending..."
                                        ) : (
                                            <>
                                                Send Message
                                                <Send size={16} />
                                            </>
                                        )}
                                    </button>
                                </form>
                            )}
                        </motion.div>
                    </div>
                </div>
            </div>

            {/* Footer */}
            <div
                style={{
                    textAlign: "center",
                    marginTop: "5rem",
                    paddingTop: "2rem",
                    borderTop: "1px solid var(--glass-border)",
                    color: "var(--text-muted)",
                    fontSize: "0.85rem",
                }}
            >
                <p>
                    Designed & Built by{" "}
                    <span className="gradient-text" style={{ fontWeight: 600 }}>
                        Raj Kiran Pandey
                    </span>{" "}
                    &bull; B.Tech Data Science 2028
                </p>
            </div>

            <style jsx>{`
        @media (max-width: 768px) {
          .contact-grid {
            grid-template-columns: 1fr !important;
          }
        }
        textarea:focus,
        input:focus {
          border-color: rgba(124, 58, 237, 0.5) !important;
          box-shadow: 0 0 0 3px rgba(124, 58, 237, 0.1);
        }
      `}</style>
        </section>
    );
}

function ContactLink({
    href,
    icon,
    label,
    color,
    id,
    external,
}: {
    href: string;
    icon: React.ReactNode;
    label: string;
    color: string;
    id: string;
    external?: boolean;
}) {
    return (
        <a
            id={id}
            href={href}
            target={external ? "_blank" : undefined}
            rel={external ? "noopener noreferrer" : undefined}
            style={{
                display: "flex",
                alignItems: "center",
                gap: "0.75rem",
                fontSize: "0.88rem",
                color: "var(--text-muted)",
                transition: "color 0.2s",
                padding: "0.5rem 0",
            }}
        >
            <span
                style={{
                    width: "36px",
                    height: "36px",
                    borderRadius: "10px",
                    background: `rgba(124,58,237,0.1)`,
                    border: `1px solid rgba(124,58,237,0.2)`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color,
                    flexShrink: 0,
                }}
            >
                {icon}
            </span>
            {label}
        </a>
    );
}

function FormField({
    id,
    label,
    name,
    type,
    placeholder,
    value,
    onChange,
    error,
}: {
    id: string;
    label: string;
    name: string;
    type: string;
    placeholder: string;
    value: string;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    error?: string;
}) {
    return (
        <div>
            <label
                htmlFor={id}
                style={{
                    display: "block",
                    fontSize: "0.85rem",
                    fontWeight: 500,
                    color: "var(--text-muted)",
                    marginBottom: "0.4rem",
                }}
            >
                {label}
            </label>
            <input
                id={id}
                name={name}
                type={type}
                placeholder={placeholder}
                value={value}
                onChange={onChange}
                style={{
                    width: "100%",
                    padding: "0.85rem 1rem",
                    borderRadius: "12px",
                    background: "rgba(15,23,42,0.6)",
                    border: error
                        ? "1px solid rgba(248,113,113,0.5)"
                        : "1px solid var(--glass-border)",
                    color: "var(--text-primary)",
                    fontSize: "0.9rem",
                    outline: "none",
                    fontFamily: "Inter, sans-serif",
                    transition: "border-color 0.2s",
                }}
            />
            {error && (
                <p
                    style={{
                        fontSize: "0.78rem",
                        color: "#f87171",
                        marginTop: "0.3rem",
                        display: "flex",
                        alignItems: "center",
                        gap: "0.3rem",
                    }}
                >
                    <AlertCircle size={12} />
                    {error}
                </p>
            )}
        </div>
    );
}
