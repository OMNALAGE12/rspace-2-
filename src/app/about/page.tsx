import Link from "next/link";

export const metadata = {
  title: "About Us — Rspace Infotech Pune",
  description:
    "Rspace Infotech is a leading IT Training & Placement Institute in Katraj, Pune offering AI-powered courses with 100% placement assistance.",
};

export default function AboutPage() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-navy text-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="eyebrow mb-4">About Us</div>
          <h1 className="font-display text-4xl md:text-5xl font-extrabold max-w-2xl leading-tight">
            Your Growth, Our Mission
          </h1>
          <p className="text-white/70 mt-4 max-w-xl text-lg">
            Rspace Infotech Pune is an IT Training & Placement Institute dedicated
            to building industry-ready professionals with AI-integrated curriculum
            and real-world expertise.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-paper">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div>
              <h2 className="font-display text-3xl font-extrabold mb-4">
                Who We Are
              </h2>
              <p className="text-slate leading-relaxed mb-4">
                Located in Katraj, Pune, Rspace Infotech has been empowering
                students and freshers since 2016. We specialize in high-demand
                domains including Cloud Data Engineering (AWS & Azure), DevOps,
                Automation Testing, Backend Development and SQL — every course
                enhanced with modern AI tools and practices.
              </p>
              <p className="text-slate leading-relaxed mb-6">
                Our philosophy is simple:{" "}
                <strong className="text-navy">
                  Learn Today · Practice Daily · Get Placed Tomorrow
                </strong>
                . We combine expert trainers, live projects, interview preparation
                and resume building to deliver complete career transformation.
              </p>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { n: "100%", l: "Placement Assistance" },
                  { n: "2016", l: "Established" },
                  { n: "AI+", l: "Integrated Curriculum" },
                  { n: "7–10 LPA", l: "Min. Package*" },
                ].map((s) => (
                  <div
                    key={s.l}
                    className="bg-white border border-black/5 rounded-2xl p-5"
                  >
                    <div className="font-display font-extrabold text-2xl bg-grad-brand bg-clip-text text-transparent">
                      {s.n}
                    </div>
                    <div className="text-sm text-slate mt-1">{s.l}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-navy rounded-3xl p-8 text-white">
              <h3 className="font-display text-xl font-bold mb-4">
                Why Students Choose Us
              </h3>
              <ul className="space-y-4">
                {[
                  "Industry expert trainers with real project experience",
                  "Hands-on labs and real-time scenarios",
                  "AI tools training for future-ready skills",
                  "Dedicated interview preparation & resume building",
                  "Flexible batches for working professionals & freshers",
                  "Pay-after-placement options on select programs",
                  "Perfect for BCA | MCA | BE | B.Tech students & freshers",
                ].map((item) => (
                  <li key={item} className="flex gap-3 text-sm">
                    <span className="text-brand-gold font-bold">✓</span>
                    <span className="text-white/85">{item}</span>
                  </li>
                ))}
              </ul>
              <Link href="/contact" className="btn btn-grad mt-8 inline-flex">
                Talk to Our Team →
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
