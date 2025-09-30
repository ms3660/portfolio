import React from "react";
import { Typewriter } from "react-simple-typewriter";
import { motion, useScroll, useTransform } from "framer-motion";

export default function Hero({ personal }) {
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

  return (
    <section
      id="top"
      className="relative flex flex-col items-center justify-center text-center py-28 px-6 bg-white overflow-hidden"
    >
      {/* Watermark in background */}
      <motion.h1
        style={{ opacity }}
        initial={{ scale: 1.2, opacity: 0 }}
        animate={{ scale: 1, opacity: 0.1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="absolute inset-0 flex items-center justify-center text-[20rem] md:text-[30rem] font-extrabold text-gray-100 pointer-events-none select-none leading-none"
      >
        MS
      </motion.h1>

      {/* 👇 Content wrapper (z-10 keeps it above watermark) */}
      <div className="relative z-10 flex flex-col items-center">
        {/* Main heading */}
        <h1 className="text-5xl md:text-7xl font-extrabold bg-gradient-to-r from-black via-gray-700 to-gray-400 bg-clip-text text-transparent">
          {personal.name}
        </h1>

        {/* Subtitle */}
        <p className="mt-6 max-w-2xl text-lg md:text-xl text-gray-600">
          {personal.title}
        </p>

        {/* Typing animation */}
        <div className="mt-8 text-lg text-gray-700 h-6">
          <Typewriter
            words={[
              "Building scalable software",
              "Designing clean user experiences",
              "Exploring AI & ML applications",
              "Bridging code and creativity"
            ]}
            loop={true}
            cursor
            cursorStyle="_"
            typeSpeed={60}
            deleteSpeed={40}
            delaySpeed={2000}
          />
        </div>

        {/* Action buttons */}
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <a
            href="#projects"
            className="rounded-xl bg-black px-6 py-3 text-white text-sm md:text-base shadow-md hover:bg-gray-800 transition"
          >
            View Projects
          </a>
          <a
            href="#contact"
            className="rounded-xl border border-gray-300 px-6 py-3 text-sm md:text-base text-gray-700 hover:bg-gray-50 transition"
          >
            Contact Me
          </a>
        </div>
      </div>
    </section>
  );
}
