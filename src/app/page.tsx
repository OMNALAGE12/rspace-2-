import HeroSlider from "@/components/HeroSlider";
import QuickStrip from "@/components/QuickStrip";
import Link from "next/link";
import {
  Cloud,
  CloudCog,
  Code2,
  Database,
  Infinity,
  TestTube2,
} from "lucide-react";
import { courses, whyUs } from "@/lib/courses";
import { WA_GENERAL, WA_AZURE } from "@/lib/whatsapp";

const courseIcons = {
  "aws-data": Cloud,
  backend: Code2,
  qa: TestTube2,
  azure: CloudCog,
  devops: Infinity,
  sql: Database,
};

export default function HomePage() {
  return (
    <>
      <HeroSlider />
      <QuickStrip />

      {/* Why Train With Us — soft surface section */}
      <section className="section bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-12">
            <div className="eyebrow justify-center mb-3">Why Train With Us</div>
            <h2 className="font-display text-3xl md:text-4xl font-extrabold text-navy">
              An AI-integrated learning experience
            </h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {whyUs.map((w, i) => (
              <div key={i} className="card p-5 text-center">
                <div className="w-12 h-12 rounded-2xl bg-grad-soft mx-auto mb-3 flex items-center justify-center text-xl">
                  {w.icon}
                </div>
                <div className="font-semibold text-sm text-navy">{w.title}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Courses — white background, soft cards */}
      <section className="section bg-white" id="courses">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-12">
            <div className="eyebrow justify-center mb-3">Our Top Courses</div>
            <h2 className="font-display text-3xl md:text-4xl font-extrabold text-navy">
              Build your IT career in 2026
            </h2>
            <p className="text-muted mt-3 text-[15.5px]">
              Industry-oriented training for a successful future — every course
              powered with AI.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {courses.map((c) => (
              <Link
                key={c.id}
                href={c.href}
                className="card p-6 group block"
              >
                <div
                  className="w-12 h-12 rounded-2xl bg-grad-brand flex items-center justify-center font-extrabold text-white text-sm mb-4 shadow-soft"
                  aria-label={`${c.title} icon`}
                >
                  {(() => {
                    const CourseIcon = courseIcons[c.id as keyof typeof courseIcons];
                    return <CourseIcon size={24} strokeWidth={2.25} aria-hidden="true" />;
                  })()}
                </div>
                <span className="inline-block text-[11px] font-bold tracking-wide text-brand-violet bg-brand-violet/10 px-2.5 py-0.5 rounded-full mb-2">
                  {c.tag}
                </span>
                <h3 className="font-display text-lg font-bold mb-2 text-navy group-hover:text-brand-blue transition">
                  {c.title}
                </h3>
                <p className="text-sm text-muted leading-relaxed">
                  {c.desc}
                </p>
              </Link>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link href="/courses" className="btn btn-grad">
              View All Courses →
            </Link>
          </div>
        </div>
      </section>

      {/* Azure Spotlight */}
      <section className="section bg-surface" id="azure">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div className="bg-grad-hero rounded-4xl p-8 md:p-10 text-white relative overflow-hidden shadow-glow">
              <div className="absolute top-0 right-0 w-48 h-48 bg-white/10 rounded-full blur-3xl" />
              <div className="relative">
                <div className="text-brand-gold font-bold text-xs tracking-widest uppercase mb-2">
                  Featured Course
                </div>
                <h2 className="font-display text-3xl font-extrabold mb-4">
                  Azure Data Engineer
                </h2>
                <p className="text-white/70 mb-6 text-sm leading-relaxed">
                  Master Azure Data Factory, Azure Databricks, Azure Synapse
                  Analytics, and Azure Data Lake Storage (ADLS) — with real-time
                  projects and hands-on practice.
                </p>
                <div className="flex flex-wrap gap-6 mb-6">
                  <div>
                    <div className="font-display font-extrabold text-2xl text-white">
                      7–10 LPA
                    </div>
                    <div className="text-xs text-white/50">Minimum package*</div>
                  </div>
                  <div>
                    <div className="font-display font-extrabold text-2xl text-white">
                      100%
                    </div>
                    <div className="text-xs text-white/50">Job assistance</div>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2 mb-8">
                  {[
                    "Azure Data Factory",
                    "Azure Databricks",
                    "Synapse Analytics",
                    "ADLS",
                  ].map((p) => (
                    <span
                      key={p}
                      className="bg-white/10 border border-white/15 px-3 py-1.5 rounded-full text-xs font-semibold"
                    >
                      {p}
                    </span>
                  ))}
                </div>
                <div className="flex flex-wrap gap-3">
                  <a href={WA_AZURE} target="_blank" rel="noopener noreferrer" className="btn bg-white text-navy font-bold hover:bg-white/90">
                    Free Demo on WhatsApp
                  </a>
                  <Link
                    href="/contact"
                    className="btn btn-outline-light"
                  >
                    Pay After Placement →
                  </Link>
                </div>
              </div>
            </div>

            <div>
              <div className="eyebrow mb-4">Data Engineering With AI</div>
              <h2 className="font-display text-3xl font-extrabold text-navy mb-4">
                The tools you&apos;ll actually learn
              </h2>
              <p className="text-muted mb-6">
                Programming languages, big data processing, orchestration, cloud
                platforms, and monitoring — the full stack for modern data
                engineers.
              </p>
              <ul className="space-y-3 text-sm font-medium text-navy">
                {[
                  "Python, Scala, Java, SQL",
                  "Apache Spark, Hadoop, Kafka, Flink",
                  "Azure, AWS, Databricks, Snowflake",
                  "Airflow, dbt, Docker, Kubernetes",
                  "Prometheus, Grafana, Great Expectations",
                ].map((t) => (
                  <li key={t} className="flex items-center gap-3">
                    <span className="w-2 h-2 rounded-full bg-grad-brand shrink-0" />
                    {t}
                  </li>
                ))}
              </ul>
              <Link href="/future-technology" className="btn btn-grad mt-8 inline-flex">
                Explore Tech Stack →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Banner — soft Hostinger style */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-grad-soft border border-border rounded-4xl p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="font-display text-2xl md:text-[26px] font-extrabold text-navy max-w-md">
                Not sure which course suits you?
              </h3>
              <p className="text-muted mt-2 text-[14.5px] max-w-md">
                Speak with our experts at Rspace and get a clear roadmap tailored
                just for you.
              </p>
            </div>
            <a href={WA_GENERAL} target="_blank" rel="noopener noreferrer" className="btn btn-grad shrink-0">
              Free Demo on WhatsApp →
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
