import { WA_QA } from "@/lib/whatsapp";
import Link from "next/link";

export const metadata = {
  title: "Automation Testing — Rspace Infotech Pune",
  description:
    "Become an Automation Test Engineer with Selenium, API Testing, TestNG, JUnit and AI-powered testing practices.",
};

export default function AutomationPage() {
  return (
    <div>
      <section className="bg-navy text-white py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="eyebrow mb-4">Automation</div>
          <h1 className="font-display text-4xl md:text-5xl font-extrabold">
            Automation Test Engineer
            <span className="block text-brand-blue-light text-2xl md:text-3xl mt-2">
              with AI
            </span>
          </h1>
          <p className="text-white/70 mt-4 max-w-xl text-lg">
            Intelligent automation. Smarter testing. Master Selenium, API
            testing, TestNG & JUnit with modern AI-assisted workflows.
          </p>
        </div>
      </section>

      <section className="py-16 bg-paper">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <h2 className="font-display text-3xl font-extrabold mb-4">
                What you will learn
              </h2>
              <ul className="space-y-3">
                {[
                  "Selenium WebDriver & advanced frameworks",
                  "API Testing (Postman, RestAssured concepts)",
                  "TestNG & JUnit for robust test suites",
                  "CI integration of automated tests",
                  "AI tools for smarter test generation & analysis",
                  "Real-time project scenarios",
                  "Interview preparation & resume building",
                ].map((item) => (
                  <li key={item} className="flex gap-3 items-start">
                    <span className="mt-1 w-5 h-5 rounded-full bg-grad-brand flex items-center justify-center text-white text-xs font-bold shrink-0">
                      ✓
                    </span>
                    <span className="text-slate">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-navy rounded-3xl p-8 text-white">
              <h3 className="font-display text-xl font-bold mb-3">
                Why Automation + AI?
              </h3>
              <p className="text-white/70 text-sm mb-6">
                Companies need testers who can automate at scale and leverage AI
                for faster feedback cycles. Our program prepares you for exactly
                that.
              </p>
              <div className="space-y-4 mb-8">
                <div className="flex justify-between border-b border-white/10 pb-3">
                  <span className="text-white/60">Format</span>
                  <span className="font-semibold">Hands-on + Live projects</span>
                </div>
                <div className="flex justify-between border-b border-white/10 pb-3">
                  <span className="text-white/60">Placement</span>
                  <span className="font-semibold">100% Assistance*</span>
                </div>
                <div className="flex justify-between border-b border-white/10 pb-3">
                  <span className="text-white/60">Location</span>
                  <span className="font-semibold">Katraj, Pune</span>
                </div>
              </div>
              <a href={WA_QA} target="_blank" rel="noopener noreferrer" className="btn btn-grad w-full justify-center">
                Free Demo on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
