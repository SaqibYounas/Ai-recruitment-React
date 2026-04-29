import { useAuth } from "@/context/AuthContext";
import { api } from "@/lib/mockApi";
import { useEffect, useMemo, useState } from "react";
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip, RadialBar, RadialBarChart, Legend } from "recharts";
import { Lock, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const COLORS = ["hsl(var(--primary))", "hsl(var(--secondary))", "hsl(var(--success))", "hsl(var(--warning))", "hsl(var(--destructive))"];

export default function Analytics() {
  const { company } = useAuth();
  const [apps, setApps] = useState<any[]>([]);
  useEffect(() => { if (company) setApps(api.listApplications(company.id)); }, [company]);

  const isEnterprise = company?.package === "enterprise";
  const isPremiumOrUp = company?.package === "premium" || isEnterprise;

  const byStatus = useMemo(() => {
    const m: Record<string, number> = {};
    apps.forEach((a) => (m[a.status] = (m[a.status] ?? 0) + 1));
    return Object.entries(m).map(([name, value]) => ({ name, value }));
  }, [apps]);

  const scoreBuckets = useMemo(() => {
    const b = [
      { name: "0-40", value: 0, fill: "hsl(var(--destructive))" },
      { name: "40-60", value: 0, fill: "hsl(var(--warning))" },
      { name: "60-80", value: 0, fill: "hsl(var(--secondary))" },
      { name: "80-100", value: 0, fill: "hsl(var(--success))" },
    ];
    apps.forEach((a) => {
      if (a.ai_score < 40) b[0].value++;
      else if (a.ai_score < 60) b[1].value++;
      else if (a.ai_score < 80) b[2].value++;
      else b[3].value++;
    });
    return b;
  }, [apps]);

  if (!isPremiumOrUp) {
    return (
      <div className="max-w-2xl mx-auto rounded-2xl border-2 border-dashed border-border bg-card p-12 text-center">
        <Lock className="h-12 w-12 mx-auto text-primary mb-4" />
        <h2 className="font-display text-2xl font-bold mb-2">Analytics is a Premium feature</h2>
        <p className="text-muted-foreground mb-6">Upgrade to unlock funnel analytics, score distributions, and source quality reports.</p>
        <Link to="/dashboard/billing"><Button variant="hero" size="lg"><Sparkles className="h-4 w-4" /> Upgrade plan</Button></Link>
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-[1400px] mx-auto">
      <div>
        <h1 className="font-display text-3xl font-bold">Analytics</h1>
        <p className="text-muted-foreground mt-1">Insights across your hiring funnel.</p>
      </div>

      <div className="grid lg:grid-cols-2 gap-4">
        <div className="rounded-2xl border border-border bg-card p-6">
          <div className="font-semibold mb-1">Application status</div>
          <div className="text-xs text-muted-foreground mb-4">Distribution across all jobs</div>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={byStatus} cx="50%" cy="50%" innerRadius={60} outerRadius={100} paddingAngle={4} dataKey="value">
                  {byStatus.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                </Pie>
                <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: 12 }} />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-card p-6">
          <div className="font-semibold mb-1">AI score distribution</div>
          <div className="text-xs text-muted-foreground mb-4">How your candidate pool stacks up</div>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <RadialBarChart innerRadius="20%" outerRadius="100%" data={scoreBuckets} startAngle={180} endAngle={0}>
                <RadialBar dataKey="value" background />
                <Legend iconSize={10} layout="horizontal" verticalAlign="bottom" align="center" />
                <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: 12 }} />
              </RadialBarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {isEnterprise && (
          <div className="lg:col-span-2 rounded-2xl border border-primary/30 bg-gradient-mesh p-6">
            <div className="flex items-start gap-3">
              <div className="h-10 w-10 rounded-xl bg-gradient-primary flex items-center justify-center"><Sparkles className="h-5 w-5 text-primary-foreground" /></div>
              <div>
                <div className="font-display text-lg font-bold">Enterprise insights</div>
                <p className="text-sm text-muted-foreground mt-1">
                  Your AI chatbot recruiter pre-screened {apps.length * 3 + 12} candidates this week, saving an estimated 28 hours of manual screening time.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
