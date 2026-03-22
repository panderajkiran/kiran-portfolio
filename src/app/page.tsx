"use client";

import dynamic from "next/dynamic";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import EducationTimeline from "@/components/EducationTimeline";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Achievements from "@/components/Achievements";
import Contact from "@/components/Contact";

const ThreeBackground = dynamic(() => import("@/components/ThreeBackground"), { ssr: false });

export default function Home() {
  return (
    <main>
      <div
          style={{
              position: "fixed",
              inset: 0,
              background:
                  "radial-gradient(ellipse 80% 70% at 60% 40%, rgba(142,110,225,0.08) 0%, transparent 60%), radial-gradient(ellipse 60% 60% at 20% 70%, rgba(225,110,181,0.06) 0%, transparent 55%), #fcfaff",
              zIndex: -2,
          }}
      />
      <ThreeBackground />
      <Navbar />
      <Hero />
      <About />
      <EducationTimeline />
      <Skills />
      <Projects />
      <Achievements />
      <Contact />
    </main>
  );
}
