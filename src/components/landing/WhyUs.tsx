import { Check, Clock, Shield, TrendingUp } from "lucide-react";

const stats = [
  { icon: Clock, value: "70%", label: "Less time to hire" },
  { icon: TrendingUp, value: "10×", label: "More qualified candidates" },
  { icon: Shield, value: "0", label: "Manual screening hours" },
  { icon: Check, value: "98%", label: "HR teams renew" },
];

export function WhyUs() {
  return (
    <section className="py-24 bg-gradient-mesh">
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="text-sm font-semibold text-primary uppercase tracking-wider mb-3">Why Hirelytic</div>
            <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight mb-6">
              Built for recruiters who refuse to settle for slow.
            </h2>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Stop drowning in spreadsheets and email chains. Hirelytic ingests every CV,
              ranks every candidate, and tells your team exactly who to talk to next.
            </p>
            <ul className="space-y-4">
              {[
                "Reduce hiring time by 70% with AI shortlisting",
                "Smart ranking that explains every decision",
                "No manual screening — your team focuses on humans",
                "Scales from 1 role to 10,000+ candidates",
              ].map((p) => (
                <li key={p} className="flex items-start gap-3">
                  <div className="mt-0.5 h-5 w-5 rounded-full bg-gradient-primary flex items-center justify-center flex-shrink-0">
                    <Check className="h-3 w-3 text-primary-foreground" />
                  </div>
                  <span className="text-foreground">{p}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {stats.map((s, i) => (
              <div
                key={s.label}
                className="relative rounded-2xl border border-border bg-card p-8 hover:shadow-elegant transition-all"
                style={{ transform: i % 2 ? "translateY(2rem)" : "none" }}
              >
                <s.icon className="h-6 w-6 text-primary mb-4" />
                <div className="font-display text-4xl md:text-5xl font-bold text-gradient">{s.value}</div>
                <div className="text-sm text-muted-foreground mt-2">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
