import React from "react";
import { motion } from "framer-motion";

const experiences = [
  {
    date: "July 2025 – Present",
    title: "Computer Program Intern",
    desc: "Fermworx — Supported ERP system maintenance and report query development in SAP Business One (HANA). Assisted with SharePoint/OneDrive migration ensuring secure file access."
  },
  {
    date: "Feb 2025 – July 2025",
    title: "Computer Program Intern",
    desc: "Crysalis Biosciences — Consolidated finance and commercial data across trading, inventory, and cashflows. Developed automated R&D procurement system in Google Sheets with Drive integration."
  },
  {
    date: "2024",
    title: "Software Engineering Fellow",
    desc: "Completed an intensive fellowship program focused on scalable systems, full-stack product design, and cloud-native architectures."
  },
  {
    date: "Jan 2023 – May 2023",
    title: "Software Engineering Intern",
    desc: "CNS TECHS — Engineered Python automation scripts using multithreading. Built integration pipelines for tracking devices with Python, AWS, and APIs."
  }
];

export default function Story() {
  return (
    <section id="story" className="py-32 bg-gradient-to-b from-white to-gray-50">
      <h2 className="text-5xl font-bold text-center bg-gradient-to-r from-black via-gray-700 to-gray-400 bg-clip-text text-transparent mb-6">
        My Story
      </h2>
      <p className="text-center text-gray-500 mb-16">
        Scroll through my journey
      </p>

      <div className="relative max-w-4xl mx-auto">
        {/* Vertical line */}
        <div className="absolute left-1/2 transform -translate-x-1/2 h-full border-l-2 border-gray-200"></div>

        <div className="space-y-24">
          {experiences.map((exp, i) => (
            <motion.div
              key={i}
              initial={{ rotateY: -90, opacity: 0 }}
              whileInView={{ rotateY: 0, opacity: 1 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              viewport={{ once: true, amount: 0.6 }}
              className={`relative flex items-center w-full ${
                i % 2 === 0 ? "justify-start" : "justify-end"
              }`}
            >
              {/* Timeline Dot */}
              <motion.div
                className="absolute left-1/2 transform -translate-x-1/2 w-6 h-6 bg-black rounded-full border-4 border-white shadow-md"
                initial={{ scale: 0.5, opacity: 0.3 }}
                whileInView={{ scale: 1.2, opacity: 1 }}
                transition={{ duration: 0.4 }}
              ></motion.div>

              {/* Experience Card */}
              <div
                className={`w-1/2 p-6 bg-white rounded-2xl shadow-xl border border-gray-100 ${
                  i % 2 === 0 ? "text-left" : "text-right"
                }`}
              >
                <p className="text-sm text-gray-500 mb-1">{exp.date}</p>
                <h3 className="text-xl font-semibold mb-2">{exp.title}</h3>
                <p className="text-gray-600">{exp.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
