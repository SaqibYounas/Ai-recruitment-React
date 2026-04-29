import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { api } from "@/lib/mockApi";
import { useAuth } from "@/context/AuthContext";
import { toast } from "sonner";
import { Brain } from "lucide-react";

export default function Signup() {
  const navigate = useNavigate();
  const { refresh } = useAuth();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [loading, setLoading] = useState(false);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      api.signup({ ...form, role: "company" });
      refresh();
      toast.success("Account created! Let's set up your company.");
      setTimeout(() => navigate("/onboarding"), 100);
    } catch (err: any) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      <div className="flex items-center justify-center p-8 bg-background order-2 lg:order-1">
        <div className="w-full max-w-md space-y-6">
          <div>
            <h1 className="font-display text-3xl font-bold">Create your account</h1>
            <p className="text-muted-foreground mt-1">Start hiring smarter in 60 seconds.</p>
          </div>

          <form onSubmit={onSubmit} className="space-y-4">
            <div>
              <Label htmlFor="name">Full name</Label>
              <Input id="name" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Sarah Chen" />
            </div>
            <div>
              <Label htmlFor="email">Work email</Label>
              <Input id="email" type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@company.com" />
            </div>
            <div>
              <Label htmlFor="password">Password</Label>
              <Input id="password" type="password" required minLength={6} value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} placeholder="Min. 6 characters" />
            </div>
            <Button type="submit" variant="hero" size="lg" className="w-full" disabled={loading}>
              {loading ? "Creating account..." : "Create account"}
            </Button>
          </form>

          <div className="text-sm text-center text-muted-foreground">
            Already have an account?{" "}
            <Link to="/login" className="text-primary font-medium hover:underline">
              Sign in
            </Link>
          </div>
        </div>
      </div>

      <div className="hidden lg:flex relative bg-gradient-primary p-12 flex-col justify-between text-primary-foreground overflow-hidden order-1 lg:order-2">
        <div className="absolute inset-0 opacity-20 [background-image:radial-gradient(white_1px,transparent_1px)] [background-size:24px_24px]" />
        <Link to="/" className="flex items-center gap-2 relative">
          <div className="h-9 w-9 rounded-xl bg-white/15 backdrop-blur flex items-center justify-center">
            <Brain className="h-5 w-5" />
          </div>
          <span className="font-display text-xl font-bold">Hirelytic</span>
        </Link>
        <div className="relative space-y-4">
          <div className="font-display text-4xl font-bold leading-tight">
            Join 2,000+ teams already hiring smarter.
          </div>
          <ul className="space-y-2 text-primary-foreground/85">
            <li>✓ Free forever plan</li>
            <li>✓ No credit card required</li>
            <li>✓ AI scoring out of the box</li>
          </ul>
        </div>
        <div className="text-sm text-primary-foreground/70 relative">© Hirelytic Inc.</div>
      </div>
    </div>
  );
}
