import { Button } from "@/components/ui/button";
import { Check, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

const plans = [
  {
    name: "Free",
    price: "$0",
    cadence: "forever",
    description: "Perfect for trying things out and small teams.",
    features: ["Up to 3 active jobs", "Basic CV upload & storage", "Manual screening", "Community support"],
    cta: "Start free",
    variant: "outline" as const,
  },
  {
    name: "Premium",
    price: "$79",
    cadence: "/month",
    description: "Everything growing teams need to hire faster.",
    features: ["25 active jobs", "AI CV scoring (0–100)", "Candidate dashboard", "Smart filters & search", "Email support"],
    cta: "Start Premium",
    variant: "hero" as const,
    popular: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    cadence: "talk to sales",
    description: "Unlimited scale, automation, and dedicated support.",
    features: ["Unlimited jobs & CVs", "AI auto-email sending", "AI chatbot recruiter", "Advanced analytics", "Team access control", "Dedicated CSM"],
    cta: "Contact sales",
    variant: "outline" as const,
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="py-24 md:py-32 bg-gradient-mesh">
      <div className="container">
        <div className="max-w-2xl mx-auto text-center mb-16">
          <div className="text-sm font-semibold text-primary uppercase tracking-wider mb-3">Pricing</div>
          <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight">
            Plans that scale with your team
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">Start free. Upgrade when you're ready.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {plans.map((p) => (
            <div
              key={p.name}
              className={`relative rounded-2xl border p-8 transition-all hover:-translate-y-1 ${
                p.popular
                  ? "border-primary bg-card shadow-elegant scale-[1.02]"
                  : "border-border bg-card hover:shadow-soft"
              }`}
            >
              {p.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <div className="inline-flex items-center gap-1 rounded-full bg-gradient-primary px-3 py-1 text-xs font-semibold text-primary-foreground shadow-soft">
                    <Sparkles className="h-3 w-3" /> Most popular
                  </div>
                </div>
              )}
              <h3 className="font-display text-2xl font-bold">{p.name}</h3>
              <p className="text-sm text-muted-foreground mt-2 min-h-[40px]">{p.description}</p>
              <div className="mt-6 flex items-baseline gap-1">
                <span className="font-display text-5xl font-bold">{p.price}</span>
                <span className="text-sm text-muted-foreground">{p.cadence}</span>
              </div>

              <Link to="/signup" className="block mt-6">
                <Button variant={p.variant} className="w-full" size="lg">
                  {p.cta}
                </Button>
              </Link>

              <ul className="mt-8 space-y-3">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-sm">
                    <div className="mt-0.5 h-5 w-5 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Check className="h-3 w-3 text-primary" />
                    </div>
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
