import React from "react";

export default function Journey() {
  const milestones = [
    { year: "2017", title: "First DSLR", text: "Composition, timing, and focus translated into UI thinking." },
    { year: "2023", title: "Software Focus", text: "From tinkering to architecture, shipping modular products." },
    { year: "2024", title: "UX Discipline", text: "Readability, accessibility, and motion etiquette." },
    { year: "2025", title: "Systems Thinking", text: "Designing patterns for teams to ship faster with craft." }
  ];
  return (
    <section id="journey" className="section py-16">
      <div className="container">
        <h2 className="text-3xl font-semibold mb-8">Journey</h2>
        <div className="flex gap-6 overflow-x-auto snap-x pb-4">
          {milestones.map((m, i) => (
            <div key={i} className="snap-center min-w-[80%] md:min-w-[40%] glass p-6">
              <div className="text-xs text-gray-500 mb-2">{m.year}</div>
              <h3 className="font-semibold">{m.title}</h3>
              <p className="mt-2 text-gray-700">{m.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
