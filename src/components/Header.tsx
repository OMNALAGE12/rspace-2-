"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { Menu, X, Phone } from "lucide-react";
import { WA_GENERAL } from "@/lib/whatsapp";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/courses", label: "Courses" },
  { href: "/automation", label: "Automation" },
  { href: "/future-technology", label: "Future Technology" },
  { href: "/genius", label: "Genius" },
  { href: "/contact", label: "Contact Us" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="bg-grad-brand text-white text-center text-xs sm:text-sm font-semibold py-2.5 px-3">
        🏆 Learn • Build • Get Hired &nbsp;·&nbsp; 100% Placement Assistance &nbsp;·&nbsp; New Batch 2026 Open
      </div>

      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-lg border-b border-border shadow-soft">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16 md:h-[72px]">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-full overflow-hidden bg-white border border-border shadow-soft group-hover:scale-105 transition shrink-0">
              <Image
                src="/images/logo-clean.png"
                alt="Rspace Infotech"
                width={40}
                height={40}
                className="object-contain w-full h-full"
              />
            </div>
            <div className="leading-tight">
              <div className="font-display font-extrabold text-navy text-lg">
                Rspace Infotech
              </div>
              <div className="text-[10px] font-semibold tracking-widest text-brand-violet uppercase">
                Pune · IT Training
              </div>
            </div>
          </Link>

          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="px-3.5 py-2 rounded-full text-[14px] font-medium text-navy-soft hover:text-brand-blue hover:bg-surface transition-colors"
              >
                {l.label}
              </Link>
            ))}
          </div>

          <div className="hidden lg:flex items-center gap-3">
            <a
              href="tel:+919405511476"
              className="text-navy-soft hover:text-brand-blue text-sm font-semibold flex items-center gap-1.5"
            >
              <Phone size={15} /> 9405511476
            </a>
            <a
              href={WA_GENERAL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-grad text-[13px] px-5 py-2.5"
            >
              Free Demo
            </a>
          </div>

          <button
            className="lg:hidden text-navy p-2 rounded-xl hover:bg-surface"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </nav>

        {open && (
          <div className="lg:hidden bg-white border-t border-border px-4 py-4 space-y-1 shadow-card">
            {navLinks.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="block py-2.5 px-4 rounded-xl text-navy font-medium hover:bg-surface"
              >
                {l.label}
              </Link>
            ))}
            <a
              href="tel:+919405511476"
              className="block py-2.5 px-4 text-brand-blue font-semibold"
            >
              📞 Call 9405511476
            </a>
            <a
              href={WA_GENERAL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="btn btn-grad w-full mt-2"
            >
              Free Demo on WhatsApp
            </a>
          </div>
        )}
      </header>
    </>
  );
}
