"use client";

import { useRef, useEffect } from "react";

export default function ThreeBackground() {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        let animationId: number;
        let particles: Particle[] = [];

        class Particle {
            x: number;
            y: number;
            radius: number;
            vx: number;
            vy: number;
            alpha: number;
            color: string;
            sinOffset: number;
            sinSpeed: number;

            constructor() {
                this.x = Math.random() * window.innerWidth;
                this.y = Math.random() * window.innerHeight;
                // Random size between 3 and 10
                this.radius = Math.random() * 7 + 3;
                
                // Slow drifting speeds
                this.vx = (Math.random() - 0.5) * 0.3;
                this.vy = Math.random() * -0.5 - 0.2; // Always floating upwards
                
                this.alpha = Math.random() * 0.4 + 0.1;
                
                // Pick between Rust Orange and Muted Olive Green for the particles
                const isOrange = Math.random() > 0.4;
                // Lavender: 142, 110, 225
                // Rose: 225, 110, 181
                this.color = isOrange 
                    ? `rgba(142, 110, 225, ${this.alpha * 0.4})`
                    : `rgba(225, 110, 181, ${this.alpha * 0.4})`;
                
                this.sinOffset = Math.random() * Math.PI * 2;
                this.sinSpeed = Math.random() * 0.02 + 0.01;
            }

            update() {
                // Add a little sinusoidal wave to the horizontal movement for natural floating
                this.x += this.vx + Math.sin(this.sinOffset) * 0.2;
                this.y += this.vy;
                this.sinOffset += this.sinSpeed;

                // Wrap around screen beautifully
                if (this.x < -20) this.x = window.innerWidth + 20;
                if (this.x > window.innerWidth + 20) this.x = -20;
                
                if (this.y < -20) {
                    this.y = window.innerHeight + 20;
                    this.x = Math.random() * window.innerWidth;
                }
            }

            draw() {
                if (!ctx) return;
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
                ctx.fillStyle = this.color;
                ctx.fill();
            }
        }

        const resize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            
            // Adjust particle count based on screen width (mobile = fewer particles)
            const particleCount = window.innerWidth < 768 ? 20 : 45;
            
            particles = [];
            for (let i = 0; i < particleCount; i++) {
                particles.push(new Particle());
            }
        };

        window.addEventListener("resize", resize);
        resize();

        const animate = () => {
            // Very soft clear to leave subtle trails
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            
            particles.forEach(p => {
                p.update();
                p.draw();
            });
            animationId = requestAnimationFrame(animate);
        };

        animate();

        return () => {
            window.removeEventListener("resize", resize);
            cancelAnimationFrame(animationId);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            style={{
                position: "fixed",
                inset: 0,
                width: "100%",
                height: "100%",
                zIndex: -1,
                pointerEvents: "none",
            }}
        />
    );
}
