import Link from "next/link";
import { BookOpen, Phone, MapPin, CheckCircle } from "lucide-react";

const items = [
  {
    icon: BookOpen,
    title: "Explore Courses",
    sub: "AWS · Azure · DevOps · QA",
    href: "/courses",
  },
  {
    icon: Phone,
    title: "Call 9405511476",
    sub: "Mon–Sat, 9am–5pm",
    href: "tel:+919405511476",
  },
  {
    icon: MapPin,
    title: "Katraj, Pune",
    sub: "411046",
    href: "/contact",
  },
  {
    icon: CheckCircle,
    title: "100% Placement",
    sub: "Assistance guaranteed*",
    href: "/courses",
  },
];

export default function QuickStrip() {
  return (
    <div className="bg-white border-b border-border">
      <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4">
        {items.map((item, i) => (
          <Link
            key={i}
            href={item.href}
            className="flex items-center gap-3.5 px-5 py-5 text-navy border-r border-border last:border-r-0 hover:bg-surface transition group"
          >
            <div className="w-10 h-10 rounded-xl bg-grad-soft flex items-center justify-center text-brand-blue group-hover:scale-105 transition shrink-0">
              <item.icon size={18} />
            </div>
            <span>
              <span className="block font-semibold text-sm">{item.title}</span>
              <span className="block text-xs text-muted mt-0.5">{item.sub}</span>
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
