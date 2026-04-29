import { useAuth } from "@/context/AuthContext";
import { api, Application, Job } from "@/lib/mockApi";
import { useEffect, useMemo, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Search, Mail } from "lucide-react";
import { toast } from "sonner";

export default function Applications() {
  const { company } = useAuth();
  const [jobs, setJobs] = useState<Job[]>([]);
  const [apps, setApps] = useState<Application[]>([]);
  const [job, setJob] = useState<string>("all");
  const [status, setStatus] = useState<string>("all");
  const [q, setQ] = useState("");

  const reload = () => {
    if (!company) return;
    setJobs(api.listJobs(company.id));
    setApps(api.listApplications(company.id));
  };
  useEffect(() => { reload(); }, [company]);

  const filtered = useMemo(() => {
    return apps
      .filter((a) => (job === "all" ? true : a.jobId === job))
      .filter((a) => (status === "all" ? true : a.status === status))
      .filter((a) => (q ? a.applicant_name.toLowerCase().includes(q.toLowerCase()) || a.applicant_email.toLowerCase().includes(q.toLowerCase()) : true));
  }, [apps, job, status, q]);

  const setAppStatus = (id: string, s: Application["status"]) => {
    api.updateAppStatus(id, s);
    reload();
    toast.success(`Marked as ${s}`);
  };

  return (
    <div className="space-y-6 max-w-[1400px] mx-auto">
      <div>
        <h1 className="font-display text-3xl font-bold">Applications</h1>
        <p className="text-muted-foreground mt-1">All candidates across all your roles.</p>
      </div>

      <div className="flex flex-wrap gap-3 items-center">
        <div className="relative flex-1 min-w-[240px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input className="pl-9" placeholder="Search by name or email..." value={q} onChange={(e) => setQ(e.target.value)} />
        </div>
        <Select value={job} onValueChange={setJob}>
          <SelectTrigger className="w-[200px]"><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All jobs</SelectItem>
            {jobs.map((j) => <SelectItem key={j.id} value={j.id}>{j.title}</SelectItem>)}
          </SelectContent>
        </Select>
        <Select value={status} onValueChange={setStatus}>
          <SelectTrigger className="w-[180px]"><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All statuses</SelectItem>
            <SelectItem value="pending">Pending</SelectItem>
            <SelectItem value="shortlisted">Shortlisted</SelectItem>
            <SelectItem value="rejected">Rejected</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="rounded-2xl border border-border bg-card overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Candidate</TableHead>
              <TableHead>Role</TableHead>
              <TableHead>AI Score</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>AI Summary</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.length === 0 && (
              <TableRow><TableCell colSpan={6} className="text-center py-12 text-muted-foreground">No applications match your filters.</TableCell></TableRow>
            )}
            {filtered.map((a) => {
              const j = jobs.find((x) => x.id === a.jobId);
              return (
                <TableRow key={a.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <div className="h-9 w-9 rounded-full bg-gradient-primary flex items-center justify-center text-primary-foreground text-xs font-bold">
                        {a.applicant_name.split(" ").map((p) => p[0]).join("").slice(0, 2)}
                      </div>
                      <div>
                        <div className="font-medium">{a.applicant_name}</div>
                        <div className="text-xs text-muted-foreground">{a.applicant_email}</div>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="text-sm">{j?.title ?? "—"}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2 w-32">
                      <div className="h-1.5 flex-1 rounded-full bg-muted overflow-hidden">
                        <div className="h-full bg-gradient-primary" style={{ width: `${a.ai_score}%` }} />
                      </div>
                      <span className="font-bold text-primary text-sm w-7 text-right">{a.ai_score}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant={a.status === "shortlisted" ? "default" : a.status === "rejected" ? "destructive" : "secondary"}>{a.status}</Badge>
                  </TableCell>
                  <TableCell className="max-w-xs"><span className="text-sm text-muted-foreground line-clamp-2">{a.ai_summary}</span></TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-1">
                      <Button size="sm" variant="ghost" onClick={() => setAppStatus(a.id, "shortlisted")}>Shortlist</Button>
                      <Button size="sm" variant="ghost" onClick={() => setAppStatus(a.id, "rejected")}>Reject</Button>
                    </div>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
