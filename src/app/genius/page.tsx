import Link from "next/link";

export const metadata = {
  title: "Genius — Rspace Infotech Pune",
  description: "Learn • Practice • Get Placed — the Genius path at Rspace Infotech.",
};

export default function GeniusPage() {
  return (
    <div>
      <section className="bg-navy text-white py-16 md:py-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-10 right-20 w-80 h-80 bg-brand-violet rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-10 w-96 h-96 bg-brand-blue rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="eyebrow justify-center mb-4">Genius Program</div>
          <h1 className="font-display text-4xl md:text-6xl font-extrabold">
            LEARN · PRACTICE · GET PLACED
          </h1>
          <p className="text-white/70 mt-4 max-w-2xl mx-auto text-lg">
            Our complete career transformation journey — from zero to
            industry-ready professional with AI-powered skills.
          </p>
        </div>
      </section>

      <section className="py-16 bg-paper">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                step: "01",
                title: "Learn",
                desc: "Structured curriculum with AI integration, expert trainers and hands-on labs across AWS, Azure, DevOps, QA and more.",
              },
              {
                step: "02",
                title: "Practice",
                desc: "Real-time projects, live scenarios, continuous coding practice and industry tools used in actual production environments.",
              },
              {
                step: "03",
                title: "Get Placed",
                desc: "100% placement assistance, interview preparation, resume building and dedicated support until you land the role.",
              },
            ].map((s) => (
              <div
                key={s.step}
                className="bg-white border border-black/5 rounded-3xl p-8 card-hover"
              >
                <div className="font-display font-extrabold text-4xl bg-grad-brand bg-clip-text text-transparent mb-3">
                  {s.step}
                </div>
                <h3 className="font-display text-xl font-bold mb-2">{s.title}</h3>
                <p className="text-slate text-sm leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-14 text-center">
            <h2 className="font-display text-2xl font-extrabold mb-4">
              Ready to start your Genius journey?
            </h2>
            <div className="flex flex-wrap justify-center gap-4">
              <a href="tel:+919405511476" className="btn btn-grad">
                Call 9405511476
              </a>
              <Link href="/contact" className="btn border border-navy/15 text-navy hover:border-brand-blue hover:text-brand-blue">
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
