import { Quote } from "lucide-react";

const reviews = [
  {
    quote: "Hirelytic cut our time-to-hire from 6 weeks to under 10 days. The AI scoring is shockingly accurate.",
    name: "Maya Rodríguez",
    role: "Head of Talent, Northwind Labs",
    avatar: "MR",
  },
  {
    quote: "Best AI recruiter for startups. We went from drowning in CVs to actually enjoying the hiring process again.",
    name: "James O'Connor",
    role: "Founder, Stratos.io",
    avatar: "JO",
  },
  {
    quote: "The enterprise automation is next level — auto-emails, chatbot screening, analytics. It's like having 5 extra recruiters.",
    name: "Aisha Bello",
    role: "VP People, Helix Health",
    avatar: "AB",
  },
  {
    quote: "I trust the AI summary more than my own first read. It catches signal I would have missed.",
    name: "Tom Nakamura",
    role: "Recruiting Lead, Quanta",
    avatar: "TN",
  },
  {
    quote: "We hired 47 engineers last quarter using Hirelytic — with a team of 2 recruiters. Wild.",
    name: "Elena Voss",
    role: "Director of TA, Brightwave",
    avatar: "EV",
  },
  {
    quote: "Onboarded the platform in a single afternoon. The ROI was visible within the first week.",
    name: "Rohit Mehta",
    role: "CHRO, Nexora",
    avatar: "RM",
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="py-24 md:py-32">
      <div className="container">
        <div className="max-w-2xl mx-auto text-center mb-16">
          <div className="text-sm font-semibold text-primary uppercase tracking-wider mb-3">Loved by HR teams</div>
          <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight">
            Trusted by recruiters at 2,000+ companies
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((r) => (
            <div key={r.name} className="rounded-2xl border border-border bg-card p-6 hover:shadow-elegant transition-all relative">
              <Quote className="absolute top-4 right-4 h-8 w-8 text-primary/10" />
              <p className="text-foreground leading-relaxed mb-6">"{r.quote}"</p>
              <div className="flex items-center gap-3 pt-4 border-t border-border">
                <div className="h-10 w-10 rounded-full bg-gradient-primary flex items-center justify-center text-primary-foreground text-sm font-bold">
                  {r.avatar}
                </div>
                <div>
                  <div className="font-semibold text-sm">{r.name}</div>
                  <div className="text-xs text-muted-foreground">{r.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
