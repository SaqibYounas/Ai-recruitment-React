import { useAuth } from "@/context/AuthContext";
import { api } from "@/lib/mockApi";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import { Sparkles } from "lucide-react";

export default function CreateJob() {
  const { company } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    title: "",
    description: "",
    requirements: "",
    salary_min: 60000,
    salary_max: 120000,
    experience_level: "mid" as const,
  });
  const [submitting, setSubmitting] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!company) return;
    setSubmitting(true);
    api.createJob({ ...form, companyId: company.id });
    // Simulate AI processing seed: add a couple of mock applications
    const seedNames = ["Riley Park", "Noor Ahmed", "Sam O'Brien"];
    seedNames.forEach((n) => {
      api.submitApplication({
        jobId: api.listJobs(company.id)[0].id,
        companyId: company.id,
        applicant_name: n,
        applicant_email: n.toLowerCase().replace(/[^a-z]/g, "") + "@mail.com",
        applicant_phone: "+1 555 0100",
        cv_name: `${n.replace(" ", "_")}_CV.pdf`,
        resume_url: "#",
      });
    });
    toast.success("Job created — AI is scoring incoming candidates.");
    setTimeout(() => navigate("/dashboard/jobs"), 300);
  };

  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-8">
        <h1 className="font-display text-3xl font-bold">Create a new job</h1>
        <p className="text-muted-foreground mt-1">Fill in the details — our AI will start scoring candidates the moment they apply.</p>
      </div>

      <form onSubmit={submit} className="rounded-2xl border border-border bg-card p-8 space-y-5 shadow-soft">
        <div>
          <Label htmlFor="title">Job title</Label>
          <Input id="title" required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="Senior Frontend Engineer" />
        </div>

        <div>
          <Label htmlFor="desc">Description</Label>
          <Textarea id="desc" required rows={4} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="What will this person do? What's the team like?" />
        </div>

        <div>
          <Label htmlFor="req">Requirements</Label>
          <Textarea id="req" required rows={3} value={form.requirements} onChange={(e) => setForm({ ...form, requirements: e.target.value })} placeholder="Required skills, years of experience, must-haves..." />
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          <div>
            <Label>Experience level</Label>
            <Select value={form.experience_level} onValueChange={(v: any) => setForm({ ...form, experience_level: v })}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="junior">Junior</SelectItem>
                <SelectItem value="mid">Mid</SelectItem>
                <SelectItem value="senior">Senior</SelectItem>
                <SelectItem value="lead">Lead / Staff</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="min">Salary min ($)</Label>
            <Input id="min" type="number" required value={form.salary_min} onChange={(e) => setForm({ ...form, salary_min: +e.target.value })} />
          </div>
          <div>
            <Label htmlFor="max">Salary max ($)</Label>
            <Input id="max" type="number" required value={form.salary_max} onChange={(e) => setForm({ ...form, salary_max: +e.target.value })} />
          </div>
        </div>

        <div className="flex justify-end gap-2 pt-2">
          <Button type="button" variant="outline" onClick={() => navigate("/dashboard/jobs")}>Cancel</Button>
          <Button type="submit" variant="hero" size="lg" disabled={submitting}>
            <Sparkles className="h-4 w-4" /> {submitting ? "Creating..." : "Create job"}
          </Button>
        </div>
      </form>
    </div>
  );
}
