"use client";

import { useState, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { WA_GENERAL, WA_AZURE } from "@/lib/whatsapp";

const slides = [
  {
    title: "Looking for a Job?",
    subtitle: "Think in IT Career",
    desc: "Industry-oriented training with AI tools & 100% placement assistance.",
    cta: "Explore Courses",
    href: "/courses",
    cta2: "Free Demo on WhatsApp",
    wa: WA_GENERAL,
    image: "/images/slide-job.jpeg",
  },
  {
    title: "Build Your IT Career in 2026",
    subtitle: "New Batch Admission Open",
    desc: "AWS · Azure · DevOps · QA · Backend — every course powered with AI.",
    cta: "Join Free Demo",
    href: WA_GENERAL,
    cta2: "Call 9405511476",
    wa: "tel:+919405511476",
    image: "/images/career-2026.jpeg",
  },
  {
    title: "Azure Data Engineer",
    subtitle: "High-Paying Cloud Career",
    desc: "Azure Data Factory · Databricks · Synapse · ADLS — 7–10 LPA package*.",
    cta: "Free Demo Session",
    href: WA_AZURE,
    cta2: "View Course",
    wa: "/courses#azure",
    image: "/images/consultation.jpeg",
  },
  {
    title: "Learn Smart. Build Future.",
    subtitle: "With AI",
    desc: "AI-integrated curriculum, real-time projects & industry expert trainers.",
    cta: "Schedule Consultation",
    href: WA_GENERAL,
    cta2: "Explore Courses",
    wa: "/courses",
    image: "/images/ai-future.jpeg",
  },
];

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);

  const next = useCallback(() => {
    setCurrent((c) => (c + 1) % slides.length);
  }, []);

  const prev = () => setCurrent((c) => (c - 1 + slides.length) % slides.length);

  useEffect(() => {
    const t = setInterval(next, 6000);
    return () => clearInterval(t);
  }, [next]);

  return (
    <section className="relative overflow-hidden bg-navy h-[min(560px,calc(100svh-112px))] min-h-[360px]">
      {slides.map((s, i) => (
        <div
          key={i}
          className={`absolute inset-0 transition-opacity duration-700 ${
            i === current ? "opacity-100 z-10" : "opacity-0 z-0"
          }`}
        >
          <div className="absolute inset-y-0 right-0 w-full md:w-[68%] bg-navy">
            <Image
              src={s.image}
              alt={s.title}
              fill
              className="object-contain object-right opacity-45 md:opacity-100"
              priority={i === 0}
              sizes="100vw"
              quality={85}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/25 to-transparent" />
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
              <div className="flex flex-wrap gap-3">
                <a
                  href={s.href}
                  target={s.href.startsWith("http") ? "_blank" : undefined}
                  rel={s.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="btn btn-grad px-7"
                >
                  {s.cta}
                </a>
                <a
                  href={s.wa}
                  target={s.wa.startsWith("http") ? "_blank" : undefined}
                  rel={s.wa.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="btn btn-outline-light"
                >
                  {s.cta2}
                </a>
              </div>
            </div>
          </div>
        </div>
      ))}

      <button
        onClick={prev}
        className="absolute left-3 md:left-6 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white/15 text-white flex items-center justify-center hover:bg-white/25 backdrop-blur-sm transition border border-white/20"
        aria-label="Previous"
      >
        <ChevronLeft size={20} />
      </button>
      <button
        onClick={next}
        className="absolute right-3 md:right-6 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white/15 text-white flex items-center justify-center hover:bg-white/25 backdrop-blur-sm transition border border-white/20"
        aria-label="Next"
      >
        <ChevronRight size={20} />
      </button>

      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-20 flex gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`h-2 rounded-full transition-all ${
              i === current ? "bg-white w-6" : "bg-white/40 w-2"
            }`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
