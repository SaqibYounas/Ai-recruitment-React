import { useAuth } from "@/context/AuthContext";
import { api, Plan } from "@/lib/mockApi";
import { Button } from "@/components/ui/button";
import { Check, Sparkles } from "lucide-react";
import { toast } from "sonner";

const plans: { id: Plan; name: string; price: string; features: string[] }[] = [
  { id: "free", name: "Free", price: "$0", features: ["3 active jobs", "Basic CV upload", "Manual screening", "Community support"] },
  { id: "premium", name: "Premium", price: "$79/mo", features: ["25 active jobs", "AI CV scoring", "Candidate dashboard", "Analytics", "Email support"] },
  { id: "enterprise", name: "Enterprise", price: "Custom", features: ["Unlimited jobs", "AI auto-emails", "AI chatbot recruiter", "Advanced analytics", "Team access", "Dedicated CSM"] },
];

export default function Billing() {
  const { company, refresh } = useAuth();

  const switchPlan = (p: Plan) => {
    if (!company) return;
    api.updateCompanyPlan(company.id, p);
    refresh();
    toast.success(`Switched to ${p} plan`);
  };

  return (
    <div className="space-y-6 max-w-[1400px] mx-auto">
      <div>
        <h1 className="font-display text-3xl font-bold">Subscription</h1>
        <p className="text-muted-foreground mt-1">You're currently on the <span className="font-semibold text-primary capitalize">{company?.package}</span> plan.</p>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        {plans.map((p) => {
          const active = company?.package === p.id;
          return (
            <div key={p.id} className={`rounded-2xl border p-6 transition-all ${active ? "border-primary bg-card shadow-elegant" : "border-border bg-card hover:shadow-soft"}`}>
              <div className="flex items-center justify-between">
                <div className="font-display text-xl font-bold capitalize">{p.name}</div>
                {active && <span className="text-xs font-bold text-primary inline-flex items-center gap-1"><Sparkles className="h-3 w-3" /> Active</span>}
              </div>
              <div className="font-display text-3xl font-bold mt-3">{p.price}</div>
              <ul className="mt-4 space-y-2">
                {p.features.map((f) => (
                  <li key={f} className="flex gap-2 text-sm"><Check className="h-4 w-4 text-primary mt-0.5" /> {f}</li>
                ))}
              </ul>
              <Button
                className="w-full mt-6"
                variant={active ? "outline" : "hero"}
                disabled={active}
                onClick={() => switchPlan(p.id)}
              >
                {active ? "Current plan" : `Switch to ${p.name}`}
              </Button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
