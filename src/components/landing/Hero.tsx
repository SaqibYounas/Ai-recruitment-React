import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles, Star } from "lucide-react";
import { Link } from "react-router-dom";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-hero">
      <div className="absolute inset-0 -z-10 opacity-40 [background-image:radial-gradient(hsl(var(--primary)/0.18)_1px,transparent_1px)] [background-size:32px_32px]" />
      <div className="container relative pt-20 pb-32 md:pt-32 md:pb-40">
        <div className="mx-auto max-w-4xl text-center space-y-8 animate-fade-up">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-sm font-medium text-primary">
            <Sparkles className="h-3.5 w-3.5" />
            AI-Powered Recruitment, reimagined
          </div>

          <h1 className="font-display text-5xl md:text-7xl font-bold tracking-tight leading-[1.05]">
            Hire smarter with{" "}
            <span className="text-gradient">AI that thinks</span>{" "}
            like your best recruiter.
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Score CVs in seconds, auto-shortlist top candidates, and automate the entire hiring funnel — from first touch to offer letter.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center pt-4">
            <Link to="/signup">
              <Button variant="hero" size="xl" className="group">
                Get Started Free
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <Link to="/login">
              <Button variant="glass" size="xl">
                Login
              </Button>
            </Link>
          </div>

          <div className="flex items-center justify-center gap-6 pt-6 text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-warning text-warning" />
              ))}
              <span className="ml-2 font-medium text-foreground">4.9/5</span>
              <span>from 2,400+ HR teams</span>
            </div>
          </div>
        </div>

        {/* Floating dashboard preview */}
        <div className="relative mx-auto mt-20 max-w-5xl animate-fade-up" style={{ animationDelay: "0.2s" }}>
          <div className="absolute -inset-4 bg-gradient-primary opacity-20 blur-3xl rounded-[2rem]" />
          <div className="relative glass-strong rounded-2xl p-2 shadow-elegant">
            <div className="rounded-xl bg-card overflow-hidden border border-border">
              <div className="flex items-center gap-1.5 px-4 py-3 border-b border-border bg-muted/30">
                <div className="h-2.5 w-2.5 rounded-full bg-destructive/60" />
                <div className="h-2.5 w-2.5 rounded-full bg-warning/60" />
                <div className="h-2.5 w-2.5 rounded-full bg-success/60" />
                <span className="ml-3 text-xs text-muted-foreground font-mono">app.hirelytic.io/dashboard</span>
              </div>
              <div className="p-6 grid grid-cols-3 gap-4">
                {[
                  { label: "CVs Scored", value: "12,847", trend: "+24%" },
                  { label: "Open Roles", value: "38", trend: "+8%" },
                  { label: "Avg AI Match", value: "87.3%", trend: "+12%" },
                ].map((s) => (
                  <div key={s.label} className="rounded-xl border border-border bg-gradient-mesh p-4">
                    <div className="text-xs text-muted-foreground">{s.label}</div>
                    <div className="text-2xl font-bold mt-1">{s.value}</div>
                    <div className="text-xs text-success mt-1">{s.trend} this week</div>
                  </div>
                ))}
                <div className="col-span-3 rounded-xl border border-border bg-card p-4">
                  <div className="flex items-center justify-between mb-4">
                    <div className="text-sm font-semibold">Top AI-Scored Candidates</div>
                    <div className="text-xs text-muted-foreground">Live</div>
                  </div>
                  <div className="space-y-2">
                    {[
                      { n: "Alex Morgan", r: "Senior Frontend", s: 96 },
                      { n: "Priya Patel", r: "ML Engineer", s: 92 },
                      { n: "Diego Souza", r: "Product Designer", s: 88 },
                    ].map((c) => (
                      <div key={c.n} className="flex items-center gap-3 p-2 rounded-lg hover:bg-muted/40">
                        <div className="h-8 w-8 rounded-full bg-gradient-primary flex items-center justify-center text-primary-foreground text-xs font-bold">
                          {c.n.split(" ").map((p) => p[0]).join("")}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="text-sm font-medium truncate">{c.n}</div>
                          <div className="text-xs text-muted-foreground truncate">{c.r}</div>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="h-1.5 w-24 rounded-full bg-muted overflow-hidden">
                            <div className="h-full bg-gradient-primary" style={{ width: `${c.s}%` }} />
                          </div>
                          <div className="text-sm font-bold text-primary w-10 text-right">{c.s}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
