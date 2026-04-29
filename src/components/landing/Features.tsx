import { BarChart3, Bot, FileSearch, Mail, Sparkles, Workflow, Database, Gauge } from "lucide-react";

const features = [
  { icon: Bot, title: "AI CV Screening", desc: "Parse & evaluate hundreds of CVs in seconds with role-aware models." },
  { icon: BarChart3, title: "Candidate Scoring", desc: "Get an explainable 0–100 match score for every applicant." },
  { icon: Workflow, title: "Hiring Workflows", desc: "Drag-and-drop pipelines that move candidates from inbox to offer." },
  { icon: Mail, title: "Email Automation", desc: "Personalized outreach, status updates, and offer letters on autopilot." },
  { icon: Database, title: "Talent CRM", desc: "Centralized CV storage, tagging, and full applicant history." },
  { icon: Gauge, title: "Analytics Dashboard", desc: "Track funnel velocity, source quality, and team performance." },
  { icon: FileSearch, title: "Smart Search", desc: "Natural-language search across every candidate profile." },
  { icon: Sparkles, title: "AI Chat Recruiter", desc: "24/7 conversational agent that pre-screens & schedules." },
];

export function Features() {
  return (
    <section id="features" className="py-24 md:py-32">
      <div className="container">
        <div className="max-w-2xl mx-auto text-center mb-16">
          <div className="text-sm font-semibold text-primary uppercase tracking-wider mb-3">Features</div>
          <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight">
            Everything you need to hire with confidence
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            A modern recruiting stack powered by AI — built for speed, fairness, and scale.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {features.map((f, i) => (
            <div
              key={f.title}
              className="group relative rounded-2xl border border-border bg-card p-6 hover:shadow-elegant hover:-translate-y-1 transition-all duration-300"
              style={{ animationDelay: `${i * 50}ms` }}
            >
              <div className="absolute inset-0 rounded-2xl bg-gradient-primary opacity-0 group-hover:opacity-5 transition-opacity" />
              <div className="relative">
                <div className="h-11 w-11 rounded-xl bg-gradient-primary flex items-center justify-center shadow-soft mb-4 group-hover:scale-110 transition-transform">
                  <f.icon className="h-5 w-5 text-primary-foreground" />
                </div>
                <h3 className="font-semibold mb-1.5">{f.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
