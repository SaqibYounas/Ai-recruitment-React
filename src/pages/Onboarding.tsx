import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { api } from "@/lib/mockApi";
import { useAuth } from "@/context/AuthContext";
import { toast } from "sonner";
import { Building2 } from "lucide-react";

export default function Onboarding() {
  const navigate = useNavigate();
  const { user, refresh } = useAuth();
  const [form, setForm] = useState({
    company_name: "",
    position: "",
    company_size: "small" as "small" | "medium" | "large",
    industry_type: "Technology",
    location: "",
  });
  const [loading, setLoading] = useState(false);

  if (!user) return <Navigate to="/login" replace />;
  if (user.companyId) return <Navigate to="/dashboard" replace />;

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    api.createCompany(user.id, { ...form, package: "free" });
    refresh();
    toast.success("Company created! Welcome to Hirelytic.");
    setTimeout(() => navigate("/dashboard"), 200);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-gradient-mesh">
      <div className="w-full max-w-2xl rounded-2xl border border-border bg-card p-8 shadow-elegant">
        <div className="flex items-center gap-3 mb-6">
          <div className="h-12 w-12 rounded-xl bg-gradient-primary flex items-center justify-center shadow-soft">
            <Building2 className="h-6 w-6 text-primary-foreground" />
          </div>
          <div>
            <h1 className="font-display text-2xl font-bold">Set up your company</h1>
            <p className="text-sm text-muted-foreground">Tell us a bit about your organization.</p>
          </div>
        </div>

        <form onSubmit={onSubmit} className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="company_name">Company name</Label>
              <Input id="company_name" required value={form.company_name} onChange={(e) => setForm({ ...form, company_name: e.target.value })} placeholder="Acme AI Labs" />
            </div>
            <div>
              <Label htmlFor="position">Your position</Label>
              <Input id="position" required value={form.position} onChange={(e) => setForm({ ...form, position: e.target.value })} placeholder="Head of Talent" />
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <Label>Company size</Label>
              <Select value={form.company_size} onValueChange={(v: any) => setForm({ ...form, company_size: v })}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="small">Small (1–50)</SelectItem>
                  <SelectItem value="medium">Medium (51–500)</SelectItem>
                  <SelectItem value="large">Large (500+)</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Industry</Label>
              <Select value={form.industry_type} onValueChange={(v) => setForm({ ...form, industry_type: v })}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {["Technology", "Finance", "Healthcare", "Retail", "Manufacturing", "Education", "Other"].map((i) => (
                    <SelectItem key={i} value={i}>{i}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div>
            <Label htmlFor="location">Location</Label>
            <Input id="location" required value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} placeholder="San Francisco, CA" />
          </div>

          <Button type="submit" variant="hero" size="lg" className="w-full" disabled={loading}>
            {loading ? "Creating..." : "Continue to dashboard"}
          </Button>
        </form>
      </div>
    </div>
  );
}
