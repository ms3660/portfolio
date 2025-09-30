import React from "react";
import { motion } from "framer-motion";

const skills = [
  "Java", "Python", "C", "JavaScript", "React.js", "Node.js", "SQL",
  "Angular", "HTML", "CSS", "Git", "TensorFlow", "PyTorch",
  "Database Management", "Data Architechture", "Agile", "Scrum",
  "Problem-Solving", "Data Analysis", "Team Collaboration"
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="relative h-screen bg-gradient-to-b from-gray-50 to-white flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Heading */}
      <div className="z-20 text-center mb-12">
        <h2 className="text-4xl font-bold bg-gradient-to-r from-black via-gray-700 to-gray-400 bg-clip-text text-transparent">
          Skills & Tools
        </h2>
      </div>

      {/* Grid-based constellation */}
      <div className="grid grid-cols-4 gap-6 w-full h-full px-20 py-10 place-items-center">
        {skills.map((s, i) => {
          const duration = 6 + (i % 5);

          return (
            <motion.div
              key={s}
              initial={{ opacity: 0.4 }}
              animate={{
                opacity: [0.4, 1, 0.4],
                y: [0, -12, 0],
              }}
              transition={{
                duration,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              whileHover={{
                scale: 1.2,
                backgroundColor: "#0A84FF",
                color: "#fff",
                boxShadow: "0 8px 20px rgba(10,132,255,0.4)",
              }}
              className="px-4 py-2 bg-white/80 backdrop-blur-md border border-gray-200 rounded-full shadow-md text-sm cursor-pointer select-none"
            >
              {s}
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
