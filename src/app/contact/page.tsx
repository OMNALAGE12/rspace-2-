import { Phone, Mail, MapPin, Clock, MessageCircle } from "lucide-react";
import { WA_GENERAL } from "@/lib/whatsapp";

export const metadata = {
  title: "Contact Us — Rspace Infotech Pune",
  description:
    "Contact Rspace Infotech, Katraj Pune. Call +91 9405511476 or email info@rspaceinfotech.com",
};

const hours = [
  { day: "Mon", time: "09:00 am – 05:00 pm" },
  { day: "Tue", time: "09:00 am – 05:00 pm" },
  { day: "Wed", time: "09:00 am – 05:00 pm" },
  { day: "Thu", time: "09:00 am – 05:00 pm" },
  { day: "Fri", time: "09:00 am – 05:00 pm" },
  { day: "Sat", time: "09:00 am – 05:00 pm" },
  { day: "Sun", time: "Closed" },
];

export default function ContactPage() {
  return (
    <div>
      <section className="bg-grad-soft border-b border-border py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="eyebrow mb-4">Contact Us</div>
          <h1 className="font-display text-4xl md:text-5xl font-extrabold text-navy">
            Get in touch
          </h1>
          <p className="text-muted mt-4 max-w-xl text-lg">
            Visit us in Katraj, call, WhatsApp or email — we are here to help you
            choose the right course and roadmap.
          </p>
        </div>
      </section>

      <section className="section bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-10">
            <div className="card p-8">
              <h2 className="font-display text-2xl font-extrabold text-navy mb-6">
                Rspace Infotech Pune
              </h2>
              <div className="space-y-5 text-sm">
                <div className="flex gap-3">
                  <div className="w-10 h-10 rounded-xl bg-grad-soft flex items-center justify-center shrink-0">
                    <MapPin size={18} className="text-brand-blue" />
                  </div>
                  <div>
                    <div className="text-brand-violet font-bold text-xs uppercase mb-0.5">Address</div>
                    <div className="text-navy">Katraj, Pune – 411046</div>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="w-10 h-10 rounded-xl bg-grad-soft flex items-center justify-center shrink-0">
                    <Phone size={18} className="text-brand-blue" />
                  </div>
                  <div>
                    <div className="text-brand-violet font-bold text-xs uppercase mb-0.5">Phone</div>
                    <a href="tel:+919405511476" className="text-navy hover:text-brand-blue font-medium">
                      +91 9405511476
                    </a>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="w-10 h-10 rounded-xl bg-grad-soft flex items-center justify-center shrink-0">
                    <Mail size={18} className="text-brand-blue" />
                  </div>
                  <div>
                    <div className="text-brand-violet font-bold text-xs uppercase mb-0.5">Email</div>
                    <a href="mailto:info@rspaceinfotech.com" className="text-navy hover:text-brand-blue font-medium">
                      info@rspaceinfotech.com
                    </a>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="w-10 h-10 rounded-xl bg-grad-soft flex items-center justify-center shrink-0">
                    <MessageCircle size={18} className="text-brand-blue" />
                  </div>
                  <div>
                    <div className="text-brand-violet font-bold text-xs uppercase mb-0.5">WhatsApp</div>
                    <a
                      href={WA_GENERAL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-navy hover:text-brand-blue font-medium"
                    >
                      Message us on WhatsApp
                    </a>
                  </div>
                </div>
              </div>

              <a
                href={WA_GENERAL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-grad mt-8 inline-flex"
              >
                Message on WhatsApp
              </a>
            </div>

            <div className="card p-8">
              <div className="flex items-center gap-2 mb-5">
                <Clock size={18} className="text-brand-violet" />
                <h3 className="font-display font-bold text-lg text-navy">Hours</h3>
              </div>
              <div className="space-y-0">
                {hours.map((h) => (
                  <div
                    key={h.day}
                    className="flex justify-between py-3 border-b border-border last:border-0 text-sm"
                  >
                    <span className="text-muted font-medium">{h.day}</span>
                    <span className={h.time === "Closed" ? "text-muted/60" : "text-navy font-medium"}>
                      {h.time}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 bg-surface border-t border-border">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h3 className="font-display text-2xl font-extrabold text-navy mb-3">
            Prefer a quick call?
          </h3>
          <p className="text-muted mb-6">
            Our team is available Mon–Sat, 9am–5pm. Call now for course guidance
            and free demo session booking.
          </p>
          <a href="tel:+919405511476" className="btn btn-grad text-base px-8 py-3.5">
            📞 Call +91 9405511476
          </a>
        </div>
      </section>
    </div>
  );
}
