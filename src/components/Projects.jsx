import React, { useRef, useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";

export default function Projects() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const swiperRef = useRef(null);
  const intervalRef = useRef(null);

  const delay = 4000; // 4s per project

  // Your real projects with working Unsplash images
  const projects = [
    {
      name: "Nutrition Tracker",
      desc: "Integrated ChatGPT API for personalized diet plans, providing a comprehensive tracker for caloric intake and nutritional goals.",
      tech: ["React.js", "Python", "MongoDB"],
      image:
        "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=80", // fresh food bowl
    },
    {
      name: "Paper Reviewing System",
      desc: "Designed paper submission workflow with intelligent reviewer assignment and validation checks to ensure high-quality feedback.",
      tech: ["JavaScript", "CSS", "HTML", "Node.js", "MongoDB"],
      image:
        "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80", // laptop + notes
    },
    {
      name: "Nightclub",
      desc: "Spearheaded full-stack development of a dynamic web application with CRUD for club card management and real-time data visualization.",
      tech: ["React.js", "Flask", "Python", "PostgreSQL"],
      image:
        "https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&w=1200&q=80", // nightclub crowd & lights
    },
  ];

  // Track autoplay progress
  useEffect(() => {
    clearInterval(intervalRef.current);
    setProgress(0);
    let start = Date.now();

    intervalRef.current = setInterval(() => {
      let elapsed = Date.now() - start;
      setProgress(Math.min(elapsed / delay, 1));
      if (elapsed >= delay) {
        setProgress(1);
        clearInterval(intervalRef.current);
      }
    }, 50);

    return () => clearInterval(intervalRef.current);
  }, [activeIndex]);

  return (
    <section id="projects" className="relative py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <h2 className="text-4xl font-bold text-center mb-16 bg-gradient-to-r from-black via-gray-700 to-gray-400 bg-clip-text text-transparent">
          Projects
        </h2>

        <Swiper
          modules={[Autoplay]}
          spaceBetween={50}
          slidesPerView={1}
          autoplay={{
            delay: delay,
            disableOnInteraction: false,
          }}
          onSwiper={(swiper) => (swiperRef.current = swiper)}
          onSlideChange={(swiper) => setActiveIndex(swiper.activeIndex)}
          className="rounded-3xl"
        >
          {projects.map((p, i) => (
            <SwiperSlide key={i}>
              <div className="grid md:grid-cols-2 gap-12 items-center">
                {/* Project visual */}
                <div className="relative rounded-3xl overflow-hidden h-[320px] md:h-[420px] flex items-center justify-center shadow-2xl">
                  {/* Apple-style gradient glow */}
                  <div className="absolute inset-0 bg-gradient-to-br from-gray-100 via-gray-200 to-gray-300" />
                  <div className="absolute inset-0 backdrop-blur-xl bg-white/30" />
                  {p.image ? (
                    <img
                      src={p.image}
                      alt={p.name}
                      className="relative z-10 object-cover w-full h-full"
                    />
                  ) : (
                    <span className="relative z-10 text-gray-400">
                      {p.name} Image
                    </span>
                  )}
                </div>

                {/* Text block */}
                <div>
                  <h3 className="text-3xl font-semibold">{p.name}</h3>
                  <p className="mt-4 text-lg text-gray-600">{p.desc}</p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {p.tech.map((t) => (
                      <span
                        key={t}
                        className="px-3 py-1 text-sm rounded-full bg-gray-100 text-gray-700 shadow-sm"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Navigation Dots with Progress Rings */}
        <div className="flex justify-center mt-12 gap-4">
          {projects.map((_, i) => {
            const isActive = activeIndex === i;
            return (
              <div
                key={i}
                onClick={() => swiperRef.current?.slideTo(i)}
                className="relative w-6 h-6 cursor-pointer"
              >
                {/* Background dot */}
                <div
                  className={`absolute inset-0 m-auto rounded-full transition-all duration-500 ${
                    isActive ? "bg-black w-3 h-3" : "bg-gray-400 w-2.5 h-2.5"
                  }`}
                />

                {/* Progress ring (only active dot) */}
                {isActive && (
                  <svg
                    className="absolute inset-0 w-6 h-6"
                    viewBox="0 0 36 36"
                  >
                    <circle
                      cx="18"
                      cy="18"
                      r="16"
                      stroke="rgba(0,0,0,0.2)"
                      strokeWidth="2"
                      fill="none"
                    />
                    <circle
                      cx="18"
                      cy="18"
                      r="16"
                      stroke="black"
                      strokeWidth="2"
                      fill="none"
                      strokeDasharray={2 * Math.PI * 16}
                      strokeDashoffset={2 * Math.PI * 16 * (1 - progress)}
                      style={{
                        transition: "stroke-dashoffset 0.1s linear",
                      }}
                    />
                  </svg>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
