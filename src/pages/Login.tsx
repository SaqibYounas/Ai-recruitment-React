import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { api } from "@/lib/mockApi";
import { useAuth } from "@/context/AuthContext";
import { toast } from "sonner";
import { Brain } from "lucide-react";

export default function Login() {
  const navigate = useNavigate();
  const { refresh } = useAuth();
  const [email, setEmail] = useState("demo@hirelytic.io");
  const [password, setPassword] = useState("demo1234");
  const [loading, setLoading] = useState(false);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const u = api.login(email, password);
      refresh();
      toast.success(`Welcome back, ${u.name.split(" ")[0]}!`);
      setTimeout(() => navigate(u.companyId ? "/dashboard" : "/onboarding"), 100);
    } catch (err: any) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      <div className="hidden lg:flex relative bg-gradient-primary p-12 flex-col justify-between text-primary-foreground overflow-hidden">
        <div className="absolute inset-0 opacity-20 [background-image:radial-gradient(white_1px,transparent_1px)] [background-size:24px_24px]" />
        <Link to="/" className="flex items-center gap-2 relative">
          <div className="h-9 w-9 rounded-xl bg-white/15 backdrop-blur flex items-center justify-center">
            <Brain className="h-5 w-5" />
          </div>
          <span className="font-display text-xl font-bold">Hirelytic</span>
        </Link>
        <div className="relative space-y-4">
          <div className="font-display text-4xl font-bold leading-tight">
            Hire 10× faster with AI that actually understands your roles.
          </div>
          <p className="text-primary-foreground/80">Sign in and pick up where you left off.</p>
        </div>
        <div className="text-sm text-primary-foreground/70 relative">© Hirelytic Inc.</div>
      </div>

      <div className="flex items-center justify-center p-8 bg-background">
        <div className="w-full max-w-md space-y-6">
          <div>
            <h1 className="font-display text-3xl font-bold">Welcome back</h1>
            <p className="text-muted-foreground mt-1">Sign in to your recruiter dashboard.</p>
          </div>

          <form onSubmit={onSubmit} className="space-y-4">
            <div>
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
            </div>
            <div>
              <Label htmlFor="password">Password</Label>
              <Input id="password" type="password" required value={password} onChange={(e) => setPassword(e.target.value)} />
            </div>
            <Button type="submit" variant="hero" size="lg" className="w-full" disabled={loading}>
              {loading ? "Signing in..." : "Sign in"}
            </Button>
          </form>

          <div className="text-xs text-muted-foreground text-center rounded-lg bg-muted p-3">
            Demo account prefilled — just click Sign in to explore.
          </div>

          <div className="text-sm text-center text-muted-foreground">
            Don't have an account?{" "}
            <Link to="/signup" className="text-primary font-medium hover:underline">
              Create one
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
