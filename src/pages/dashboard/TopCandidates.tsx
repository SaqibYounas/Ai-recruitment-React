import { useAuth } from "@/context/AuthContext";
import { api, Application, Job } from "@/lib/mockApi";
import { useEffect, useMemo, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Mail, Trophy } from "lucide-react";
import { toast } from "sonner";

export default function TopCandidates() {
  const { company } = useAuth();
  const [apps, setApps] = useState<Application[]>([]);
  const [jobs, setJobs] = useState<Job[]>([]);
  const [min, setMin] = useState(80);

  useEffect(() => {
    if (!company) return;
    setApps(api.listApplications(company.id));
    setJobs(api.listJobs(company.id));
  }, [company]);

  const top = useMemo(
    () => apps.filter((a) => a.ai_score >= min).sort((a, b) => b.ai_score - a.ai_score),
    [apps, min],
  );
  const isEnterprise = company?.package === "enterprise";

  return (
    <div className="space-y-6 max-w-[1400px] mx-auto">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold flex items-center gap-2">
            <Trophy className="h-7 w-7 text-warning" /> Top candidates
          </h1>
          <p className="text-muted-foreground mt-1">AI-scored above {min}/100.</p>
        </div>
        <div className="w-[280px]">
          <div className="text-xs text-muted-foreground mb-2">Min AI score: <span className="font-bold text-foreground">{min}</span></div>
          <Slider value={[min]} onValueChange={(v) => setMin(v[0])} min={0} max={100} step={5} />
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {top.length === 0 && (
          <div className="md:col-span-2 rounded-2xl border-2 border-dashed border-border bg-card p-16 text-center text-muted-foreground">
            No candidates above this score yet — try lowering the threshold.
          </div>
        )}
        {top.map((a, i) => {
          const j = jobs.find((x) => x.id === a.jobId);
          return (
            <div key={a.id} className="rounded-2xl border border-border bg-card p-6 hover:shadow-elegant transition-all relative overflow-hidden">
              {i < 3 && (
                <div className="absolute top-4 right-4 text-2xl">
                  {i === 0 ? "🥇" : i === 1 ? "🥈" : "🥉"}
                </div>
              )}
              <div className="flex items-start gap-4">
                <div className="h-14 w-14 rounded-2xl bg-gradient-primary flex items-center justify-center text-primary-foreground font-bold flex-shrink-0">
                  {a.applicant_name.split(" ").map((p) => p[0]).join("").slice(0, 2)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-display text-lg font-semibold">{a.applicant_name}</div>
                  <div className="text-sm text-muted-foreground truncate">{j?.title ?? "—"} · {a.applicant_email}</div>
                  <p className="text-sm mt-2 text-muted-foreground line-clamp-2">{a.ai_summary}</p>
                </div>
              </div>
              <div className="mt-4 pt-4 border-t border-border flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="font-display text-2xl font-bold text-gradient">{a.ai_score}</div>
                  <Badge variant={a.status === "shortlisted" ? "default" : "secondary"}>{a.status}</Badge>
                </div>
                <div className="flex gap-2">
                  <Button
                    size="sm"
                    variant="hero"
                    disabled={!isEnterprise}
                    onClick={() => toast.success(`Offer email queued for ${a.applicant_name}`)}
                  >
                    <Mail className="h-3.5 w-3.5" /> {isEnterprise ? "Send offer email" : "Enterprise only"}
                  </Button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
