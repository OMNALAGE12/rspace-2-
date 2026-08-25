import Link from "next/link";
import Image from "next/image";
import { Phone, Mail, MapPin } from "lucide-react";
import { WA_GENERAL } from "@/lib/whatsapp";

export default function Footer() {
  return (
    <footer className="bg-navy text-white/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-6">
          {/* Brand + Logo */}
          <div>
            <Link href="/" className="inline-flex items-center gap-3 mb-3">
              {/* Logo on transparent / navy — only graphic shows */}
              <div className="w-11 h-11 rounded-full overflow-hidden bg-white flex items-center justify-center shrink-0">
                <Image
                  src="/images/logo-clean.png"
                  alt="Rspace Infotech"
                  width={44}
                  height={44}
                  className="object-contain w-full h-full"
                />
              </div>
              <div className="font-display font-extrabold text-white text-base leading-tight">
                Rspace Infotech
                <span className="block text-[10px] font-semibold tracking-widest text-brand-violet-light uppercase">
                  Pune · IT Training
                </span>
              </div>
            </Link>
            <p className="text-xs leading-relaxed text-white/45 max-w-xs">
              IT Training & Placement Institute. AI-integrated courses with 100% placement assistance.
            </p>
          </div>

          {/* Quick links — compact */}
          <div>
            <h4 className="text-white font-semibold mb-3 text-sm">Quick Links</h4>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-1.5 text-sm">
              {[
                { href: "/", label: "Home" },
                { href: "/about", label: "About Us" },
                { href: "/courses", label: "Courses" },
                { href: "/automation", label: "Automation" },
                { href: "/future-technology", label: "Future Tech" },
                { href: "/contact", label: "Contact" },
              ].map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="hover:text-white transition text-white/55">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact — compact */}
          <div>
            <h4 className="text-white font-semibold mb-3 text-sm">Contact</h4>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center gap-2">
                <MapPin size={14} className="text-brand-violet-light shrink-0" />
                <span className="text-white/55">Katraj, Pune – 411046</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone size={14} className="text-brand-violet-light shrink-0" />
                <a href="tel:+919405511476" className="hover:text-white text-white/55">
                  +91 9405511476
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={14} className="text-brand-violet-light shrink-0" />
                <a href="mailto:info@rspaceinfotech.com" className="hover:text-white text-white/55">
                  info@rspaceinfotech.com
                </a>
              </li>
            </ul>
            <a
              href={WA_GENERAL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 mt-3 text-xs font-semibold text-brand-violet-light hover:text-white transition"
            >
              💬 Free Demo on WhatsApp →
            </a>
          </div>
        </div>

        <div className="border-t border-white/10 pt-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-white/35">
          <span>© 2016 Rspace Infotech — All Rights Reserved</span>
          <span className="text-brand-gold/80 font-semibold tracking-wide">
            LEARN · PRACTICE · GET PLACED
          </span>
        </div>
      </div>
    </footer>
  );
}
