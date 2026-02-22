"use client";

import { useRef, useEffect } from "react";

export default function ThreeBackground() {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        let animationId: number;
        let isActive = true;

        // Dynamic import of Three.js to avoid SSR issues
        const initThree = async () => {
            const THREE = await import("three");

            const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
            renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
            renderer.setSize(canvas.clientWidth, canvas.clientHeight);

            const scene = new THREE.Scene();
            const camera = new THREE.PerspectiveCamera(
                60,
                canvas.clientWidth / canvas.clientHeight,
                0.1,
                1000
            );
            camera.position.z = 5;

            // Abstract torus knot mesh
            const geometry = new THREE.TorusKnotGeometry(1.2, 0.38, 120, 18);
            const material = new THREE.MeshPhongMaterial({
                color: 0x7c3aed,
                emissive: 0x3b0f8c,
                specular: 0x38bdf8,
                shininess: 80,
                transparent: true,
                opacity: 0.22,
                wireframe: false,
            });
            const mesh = new THREE.Mesh(geometry, material);
            scene.add(mesh);

            // Wireframe layer on top
            const wireMat = new THREE.MeshBasicMaterial({
                color: 0xa78bfa,
                wireframe: true,
                transparent: true,
                opacity: 0.08,
            });
            const wireMesh = new THREE.Mesh(geometry, wireMat);
            scene.add(wireMesh);

            // Ambient + point lights
            const ambient = new THREE.AmbientLight(0x7c3aed, 0.6);
            scene.add(ambient);

            const pointLight1 = new THREE.PointLight(0x38bdf8, 2, 20);
            pointLight1.position.set(4, 4, 4);
            scene.add(pointLight1);

            const pointLight2 = new THREE.PointLight(0x7c3aed, 1.5, 20);
            pointLight2.position.set(-4, -2, 2);
            scene.add(pointLight2);

            // Floating particles
            const particleGeo = new THREE.BufferGeometry();
            const particleCount = 80;
            const positions = new Float32Array(particleCount * 3);
            for (let i = 0; i < particleCount * 3; i++) {
                positions[i] = (Math.random() - 0.5) * 12;
            }
            particleGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
            const particleMat = new THREE.PointsMaterial({
                color: 0xa78bfa,
                size: 0.04,
                transparent: true,
                opacity: 0.5,
            });
            const particles = new THREE.Points(particleGeo, particleMat);
            scene.add(particles);

            const clock = new THREE.Clock();
            let mouseX = 0;
            let mouseY = 0;

            const onMouseMove = (e: MouseEvent) => {
                mouseX = (e.clientX / window.innerWidth - 0.5) * 0.5;
                mouseY = (e.clientY / window.innerHeight - 0.5) * 0.5;
            };
            window.addEventListener("mousemove", onMouseMove);

            const onResize = () => {
                if (!canvas) return;
                camera.aspect = canvas.clientWidth / canvas.clientHeight;
                camera.updateProjectionMatrix();
                renderer.setSize(canvas.clientWidth, canvas.clientHeight);
            };
            window.addEventListener("resize", onResize);

            const animate = () => {
                if (!isActive) return;
                animationId = requestAnimationFrame(animate);

                const t = clock.getElapsedTime();

                mesh.rotation.x = t * 0.12 + mouseY * 0.3;
                mesh.rotation.y = t * 0.18 + mouseX * 0.3;
                wireMesh.rotation.x = mesh.rotation.x;
                wireMesh.rotation.y = mesh.rotation.y;

                // Sinusoidal float
                mesh.position.y = Math.sin(t * 0.5) * 0.18;
                wireMesh.position.y = mesh.position.y;

                particles.rotation.y = t * 0.04;

                renderer.render(scene, camera);
            };

            animate();

            return () => {
                isActive = false;
                cancelAnimationFrame(animationId);
                window.removeEventListener("mousemove", onMouseMove);
                window.removeEventListener("resize", onResize);
                renderer.dispose();
                geometry.dispose();
                material.dispose();
                particleGeo.dispose();
                particleMat.dispose();
            };
        };

        let cleanup: (() => void) | undefined;
        initThree().then((fn) => { cleanup = fn; });

        const handleVisibility = () => {
            isActive = !document.hidden;
        };
        document.addEventListener("visibilitychange", handleVisibility);

        return () => {
            isActive = false;
            cancelAnimationFrame(animationId);
            document.removeEventListener("visibilitychange", handleVisibility);
            cleanup?.();
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            style={{
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
                zIndex: 0,
                pointerEvents: "none",
            }}
        />
    );
}
