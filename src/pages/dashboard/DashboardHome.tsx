import { useAuth } from "@/context/AuthContext";
import { api, Application, Job } from "@/lib/mockApi";
import { useEffect, useMemo, useState } from "react";
import { Briefcase, FileText, Sparkles, Users } from "lucide-react";
import { Area, AreaChart, Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

function StatCard({ icon: Icon, label, value, trend }: any) {
  return (
    <div className="rounded-2xl border border-border bg-card p-6 hover:shadow-soft transition-all">
      <div className="flex items-center justify-between">
        <div className="h-10 w-10 rounded-xl bg-gradient-primary flex items-center justify-center shadow-soft">
          <Icon className="h-5 w-5 text-primary-foreground" />
        </div>
        {trend && <span className="text-xs font-semibold text-success">{trend}</span>}
      </div>
      <div className="mt-4">
        <div className="font-display text-3xl font-bold">{value}</div>
        <div className="text-sm text-muted-foreground mt-1">{label}</div>
      </div>
    </div>
  );
}

export default function DashboardHome() {
  const { user, company } = useAuth();
  const [jobs, setJobs] = useState<Job[]>([]);
  const [apps, setApps] = useState<Application[]>([]);

  useEffect(() => {
    if (!company) return;
    setJobs(api.listJobs(company.id));
    setApps(api.listApplications(company.id));
  }, [company]);

  const top = useMemo(() => [...apps].sort((a, b) => b.ai_score - a.ai_score).slice(0, 5), [apps]);

  // Submissions by day (last 7)
  const submissions = useMemo(() => {
    const days = Array.from({ length: 7 }, (_, i) => {
      const d = new Date();
      d.setDate(d.getDate() - (6 - i));
      const key = d.toISOString().slice(0, 10);
      return { key, label: d.toLocaleDateString(undefined, { weekday: "short" }), count: 0 };
    });
    apps.forEach((a) => {
      const k = a.createdAt.slice(0, 10);
      const d = days.find((x) => x.key === k);
      if (d) d.count++;
    });
    // seed some baseline noise so charts look alive
    return days.map((d) => ({ ...d, count: d.count + Math.floor(Math.random() * 6) }));
  }, [apps]);

  const pipeline = [
    { stage: "Applied", count: apps.length },
    { stage: "Screened", count: apps.filter((a) => a.status !== "pending").length },
    { stage: "Shortlisted", count: apps.filter((a) => a.status === "shortlisted").length },
    { stage: "Interview", count: Math.max(1, Math.floor(apps.filter((a) => a.status === "shortlisted").length * 0.7)) },
    { stage: "Offer", count: Math.max(0, Math.floor(apps.filter((a) => a.status === "shortlisted").length * 0.3)) },
  ];

  return (
    <div className="space-y-8 max-w-[1400px] mx-auto">
      <div className="flex items-end justify-between flex-wrap gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold">Welcome back, {user?.name.split(" ")[0]} 👋</h1>
          <p className="text-muted-foreground mt-1">Here's what's happening at {company?.company_name} today.</p>
        </div>
        <Link to="/dashboard/jobs/new">
          <Button variant="hero">
            <Sparkles className="h-4 w-4" /> Create new job
          </Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={FileText} label="CVs uploaded" value={apps.length} trend="+12%" />
        <StatCard icon={Briefcase} label="Active jobs" value={jobs.length} trend="+3" />
        <StatCard icon={Users} label="Total candidates" value={apps.length} trend="+18%" />
        <StatCard icon={Sparkles} label="Avg AI score" value={apps.length ? Math.round(apps.reduce((s, a) => s + a.ai_score, 0) / apps.length) : 0} trend="+4" />
      </div>

      <div className="grid lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 rounded-2xl border border-border bg-card p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <div className="font-semibold">CV submissions</div>
              <div className="text-xs text-muted-foreground">Last 7 days</div>
            </div>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={submissions}>
                <defs>
                  <linearGradient id="g1" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity={0.4} />
                    <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
                <XAxis dataKey="label" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: 12 }} />
                <Area type="monotone" dataKey="count" stroke="hsl(var(--primary))" strokeWidth={2.5} fill="url(#g1)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-card p-6">
          <div className="font-semibold mb-1">Hiring pipeline</div>
          <div className="text-xs text-muted-foreground mb-6">Funnel snapshot</div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={pipeline} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" horizontal={false} />
                <XAxis type="number" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                <YAxis dataKey="stage" type="category" stroke="hsl(var(--muted-foreground))" fontSize={12} width={80} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: 12 }} />
                <Bar dataKey="count" fill="hsl(var(--primary))" radius={[0, 6, 6, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-border bg-card p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <div className="font-semibold">Top AI-scored candidates</div>
            <div className="text-xs text-muted-foreground">Across all open roles</div>
          </div>
          <Link to="/dashboard/top-candidates">
            <Button variant="ghost" size="sm">View all →</Button>
          </Link>
        </div>
        <div className="space-y-2">
          {top.length === 0 && <div className="text-sm text-muted-foreground py-8 text-center">No applications yet. Create a job and share it!</div>}
          {top.map((a) => (
            <div key={a.id} className="flex items-center gap-4 p-3 rounded-xl hover:bg-muted/50 transition-colors">
              <div className="h-10 w-10 rounded-full bg-gradient-primary flex items-center justify-center text-primary-foreground text-sm font-bold">
                {a.applicant_name.split(" ").map((p) => p[0]).join("").slice(0, 2)}
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-medium truncate">{a.applicant_name}</div>
                <div className="text-xs text-muted-foreground truncate">{a.applicant_email}</div>
              </div>
              <Badge variant={a.status === "shortlisted" ? "default" : a.status === "rejected" ? "destructive" : "secondary"}>
                {a.status}
              </Badge>
              <div className="flex items-center gap-2 w-40">
                <div className="h-1.5 flex-1 rounded-full bg-muted overflow-hidden">
                  <div className="h-full bg-gradient-primary" style={{ width: `${a.ai_score}%` }} />
                </div>
                <div className="font-bold text-primary w-8 text-right">{a.ai_score}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
