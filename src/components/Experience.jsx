import React from "react";
import { motion } from "framer-motion";

export default function Experience({ experience }) {
  return (
    <section id="experience" className="relative min-h-screen bg-white py-24">
      <div className="max-w-5xl mx-auto px-6 md:px-8">
        <h2 className="text-4xl font-bold text-center mb-20 bg-gradient-to-r from-black via-gray-700 to-gray-400 bg-clip-text text-transparent">
          My Story
        </h2>

        <div className="space-y-32">
          {experience.map((job, i) => (
            <motion.div
              key={i}
              className="glass p-10 rounded-3xl shadow-lg"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: i * 0.2 }}
            >
              <h3 className="text-2xl font-semibold">{job.role}</h3>
              <p className="text-gray-500 mb-4">{job.company} — {job.date}</p>
              <p className="text-gray-700 leading-relaxed">
                {job.bullets.join(" ")} {/* merged into a flowing paragraph */}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
