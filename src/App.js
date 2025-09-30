import React from "react";
import { motion, useScroll, useSpring } from "framer-motion";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import Story from "./components/Story"; 
import Skills from "./components/Skills";
import Contact from "./components/Contact";

import { personal, projects, experience, skills, journey } from "./data";

export default function App() {
  // global scroll progress bar at the top
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  // merge journey + experience into one story array
  const story = [
    ...journey.map((j) => ({
      year: j.year,
      title: j.title,
      text: j.text,
    })),
    ...experience.map((e) => ({
      year: e.date,
      title: e.role,
      text: `${e.company} — ${Array.isArray(e.bullets) ? e.bullets.join(" ") : ""}`,
    })),
  ];

  return (
    <div className="relative">
      {/* Scroll progress bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-black origin-left z-[100]"
        style={{ scaleX }}
      />

      {/* Navbar */}
      <Navbar personal={personal} />

      {/* Page flow */}
      <main className="snap-y snap-mandatory h-screen w-full overflow-y-scroll scroll-smooth">
        {/* HERO */}
        <section className="snap-start min-h-screen flex items-center justify-center">
          <Hero personal={personal} />
        </section>

        {/* PROJECTS */}
        <section className="snap-start min-h-screen flex items-center justify-center bg-gradient-to-b from-white to-gray-50">
          <Projects projects={projects} />
        </section>

        {/* STORY (Ferris wheel) */}
        <section className="snap-start min-h-screen flex items-center justify-center">
          <Story story={story} />
        </section>

        {/* SKILLS */}
        <section className="snap-start min-h-screen flex items-center justify-center bg-gradient-to-b from-gray-50 to-white">
          <Skills skills={skills} />
        </section>

        {/* CONTACT */}
        <section className="snap-start min-h-screen flex items-center justify-center">
          <Contact personal={personal} />
        </section>
      </main>
    </div>
  );
}
