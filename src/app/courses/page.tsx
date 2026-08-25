import Link from "next/link";
import { courses } from "@/lib/courses";
import {
  WA_AZURE,
  WA_AWS,
  WA_DEVOPS,
  WA_QA,
  WA_BACKEND,
  WA_SQL,
  WA_GENERAL,
} from "@/lib/whatsapp";

export const metadata = {
  title: "Courses — Rspace Infotech Pune",
  description:
    "AWS Data Engineer, Azure Data Engineer, DevOps, Automation Testing, Backend Developer, SQL — all with AI integration.",
};

const detailed = [
  {
    id: "azure",
    title: "Azure Data Engineer with AI",
    package: "7–10 LPA*",
    wa: WA_AZURE,
    points: [
      "Azure Data Factory",
      "Azure Databricks",
      "Azure Synapse Analytics",
      "Azure Data Lake Storage (ADLS)",
      "Real-time projects & hands-on practice",
      "100% Job Assistance",
      "Pay After Placement option",
    ],
  },
  {
    id: "aws",
    title: "AWS Data Engineer with AI",
    package: "7–10 LPA*",
    wa: WA_AWS,
    points: [
      "Cloud data pipelines",
      "ETL & Data Modeling",
      "Amazon Redshift",
      "AI-assisted workflows",
      "Build, analyze & optimize",
    ],
  },
  {
    id: "devops",
    title: "DevOps Engineer with AI",
    package: "7–10 LPA*",
    wa: WA_DEVOPS,
    points: [
      "AWS DevOps & Azure DevOps",
      "CI/CD pipelines",
      "Docker & Kubernetes",
      "Automate, deploy & monitor with AI",
    ],
  },
  {
    id: "qa",
    title: "Automation Test Engineer with AI",
    package: "7–10 LPA*",
    wa: WA_QA,
    points: [
      "Selenium",
      "API Testing",
      "TestNG & JUnit",
      "Intelligent automation & smarter testing",
    ],
  },
  {
    id: "backend",
    title: "Backend Developer with AI",
    package: "7–10 LPA*",
    wa: WA_BACKEND,
    points: [
      "Modern backend practices",
      "Smarter APIs & scalable systems",
      "AI-assisted development",
    ],
  },
  {
    id: "sql",
    title: "SQL Developer with AI",
    package: "7–10 LPA*",
    wa: WA_SQL,
    points: [
      "Advanced SQL",
      "PL/SQL & Functions",
      "Real-world data engineering focus",
    ],
  },
];

export default function CoursesPage() {
  return (
    <div>
      <section className="bg-grad-soft border-b border-border py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="eyebrow mb-4">Our Programs</div>
          <h1 className="font-display text-4xl md:text-5xl font-extrabold text-navy">
            Build your IT career in 2026
          </h1>
          <p className="text-muted mt-4 max-w-xl text-lg">
            Industry-oriented training powered with AI. Perfect for BCA, MCA, BE,
            B.Tech students & freshers (passing years 2021–2026).
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {detailed.map((c) => (
            <div
              key={c.id}
              id={c.id}
              className="card p-8 md:p-10 scroll-mt-24"
            >
              <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
                <div>
                  <span className="text-[11px] font-bold tracking-wide text-brand-violet bg-brand-violet/10 px-2.5 py-0.5 rounded-full">
                    WITH AI
                  </span>
                  <h2 className="font-display text-2xl md:text-3xl font-extrabold text-navy mt-2">
                    {c.title}
                  </h2>
                </div>
                <div className="text-right">
                  <div className="font-display font-extrabold text-xl bg-grad-brand bg-clip-text text-transparent">
                    {c.package}
                  </div>
                  <div className="text-xs text-muted">Min. package / market</div>
                </div>
              </div>
              <ul className="grid sm:grid-cols-2 gap-2 mb-6">
                {c.points.map((p) => (
                  <li key={p} className="flex items-center gap-2 text-sm text-navy">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-blue" />
                    {p}
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-3">
                <a
                  href={c.wa}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-grad"
                >
                  Free Demo on WhatsApp
                </a>
                <Link href="/contact" className="btn btn-outline">
                  Enquire Now
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="py-12 bg-surface border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="font-display text-xl font-bold mb-6 text-center text-navy">
            All Courses at a Glance
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {courses.map((c) => (
              <div key={c.id} className="card p-5">
                <div className="font-bold text-navy">{c.title}</div>
                <p className="text-muted text-sm mt-1">{c.desc}</p>
                <div className="mt-3 font-display font-extrabold text-sm bg-grad-brand bg-clip-text text-transparent">
                  7–10 LPA* <span className="text-muted font-medium text-xs">Min. package</span>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <a
              href={WA_GENERAL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-grad"
            >
              Free Demo on WhatsApp →
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
