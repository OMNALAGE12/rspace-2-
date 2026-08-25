"use client";

import { useState, useEffect, useCallback } from "react";

const slides = [
  {
    title: "Looking for a Job?",
    subtitle: "Think in IT Career",
    desc: "Industry-oriented training with AI tools & 100% placement assistance.",
  },
  {
    title: "Build Your IT Career in 2026",
    subtitle: "New Batch Admission Open",
    desc: "AWS · Azure · DevOps · QA · Backend — every course powered with AI.",
  },
  {
    title: "Azure Data Engineer",
    subtitle: "High-Paying Cloud Career",
    desc: "Azure Data Factory · Databricks · Synapse · ADLS — 7–10 LPA package*.",
  },
  {
    title: "Learn Smart. Build Future.",
    subtitle: "With AI",
    desc: "AI-integrated curriculum, real-time projects & industry expert trainers.",
  },
];

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);

  const next = useCallback(() => {
    setCurrent((c) => (c + 1) % slides.length);
  }, []);

  useEffect(() => {
    const t = setInterval(next, 6000);
    return () => clearInterval(t);
  }, [next]);

  return (
    <section className="relative overflow-hidden bg-navy h-[min(500px,calc(100svh-112px))] min-h-[320px]">
      {slides.map((s, i) => (
        <div
          key={i}
          className={`absolute inset-0 transition-opacity duration-700 ${
            i === current ? "opacity-100 z-10" : "opacity-0 z-0"
          }`}
        >
          <div className="absolute inset-0 bg-grad-hero">
            <div className="absolute inset-y-0 right-0 w-1/2 bg-[linear-gradient(135deg,transparent_0%,rgba(37,99,235,0.22)_50%,rgba(124,58,237,0.3)_100%)] [clip-path:polygon(28%_0,100%_0,100%_100%,0_100%)]" />
            <div className="absolute inset-y-0 right-0 w-2/5 opacity-25 [background-image:linear-gradient(rgba(255,255,255,0.28)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.28)_1px,transparent_1px)] [background-size:42px_42px]" />
          </div>

          <div className="relative z-10 h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center">
            <div className="max-w-2xl md:max-w-[46%] text-white py-10">
              <p className="inline-flex items-center gap-2 text-brand-gold font-bold tracking-widest text-xs uppercase mb-4 bg-white/10 backdrop-blur-sm px-3 py-1.5 rounded-full">
                {s.subtitle}
              </p>
              <h1 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-[3.2rem] font-extrabold leading-[1.15] mb-4">
                {s.title}
              </h1>
              <p className="text-base md:text-lg text-white/80 mb-7 max-w-lg leading-relaxed">
                {s.desc}
              </p>
            </div>
          </div>
        </div>
      ))}

    </section>
  );
}
