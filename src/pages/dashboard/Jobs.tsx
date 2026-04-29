import { useAuth } from "@/context/AuthContext";
import { api, Job } from "@/lib/mockApi";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import { Briefcase, Plus, Trash2, Users } from "lucide-react";
import { toast } from "sonner";

export default function Jobs() {
  const { company } = useAuth();
  const [jobs, setJobs] = useState<Job[]>([]);

  const reload = () => company && setJobs(api.listJobs(company.id));
  useEffect(() => { reload(); }, [company]);

  return (
    <div className="space-y-6 max-w-[1400px] mx-auto">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold">Jobs</h1>
          <p className="text-muted-foreground mt-1">Manage your open positions.</p>
        </div>
        <Link to="/dashboard/jobs/new">
          <Button variant="hero"><Plus className="h-4 w-4" /> Create job</Button>
        </Link>
      </div>

      {jobs.length === 0 ? (
        <div className="rounded-2xl border-2 border-dashed border-border bg-card p-16 text-center">
          <Briefcase className="h-12 w-12 mx-auto text-muted-foreground mb-3" />
          <div className="font-semibold mb-1">No jobs yet</div>
          <p className="text-sm text-muted-foreground mb-4">Create your first job to start receiving applications.</p>
          <Link to="/dashboard/jobs/new"><Button variant="hero">Create your first job</Button></Link>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 gap-4">
          {jobs.map((j) => {
            const apps = company ? api.listApplications(company.id, j.id) : [];
            return (
              <div key={j.id} className="rounded-2xl border border-border bg-card p-6 hover:shadow-soft transition-all">
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <div className="font-display text-lg font-semibold">{j.title}</div>
                    <div className="text-xs text-muted-foreground mt-1 capitalize">{j.experience_level} · ${j.salary_min/1000}k–${j.salary_max/1000}k</div>
                  </div>
                  <Badge variant="outline">Open</Badge>
                </div>
                <p className="text-sm text-muted-foreground mt-3 line-clamp-2">{j.description}</p>
                <div className="flex items-center justify-between mt-4 pt-4 border-t border-border">
                  <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                    <Users className="h-4 w-4" /> {apps.length} applicants
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" onClick={() => { api.deleteJob(j.id); reload(); toast.success("Job deleted"); }}>
                      <Trash2 className="h-3.5 w-3.5" />
                    </Button>
                    <Link to="/dashboard/applications">
                      <Button variant="ghost" size="sm">View applicants →</Button>
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
