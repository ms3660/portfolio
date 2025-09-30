import React from "react";

export default function Navbar({ personal }) {
  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200">
      <div className="mx-auto max-w-7xl flex items-center justify-between px-6 py-3">
        <a href="#top" className="font-semibold text-lg">{personal.name}</a>
        <nav className="hidden md:flex gap-6">
          <a href="#projects" className="hover:text-black">Projects</a>
          <a href="#story" className="hover:text-black">Story</a>
          <a href="#skills" className="hover:text-black">Skills</a>
          <a href="#contact" className="hover:text-black">Contact</a>
        </nav>
      </div>
    </header>
  );
}
