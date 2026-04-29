import { useAuth } from "@/context/AuthContext";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

export default function Settings() {
  const { user, company } = useAuth();
  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      <div>
        <h1 className="font-display text-3xl font-bold">Settings</h1>
        <p className="text-muted-foreground mt-1">Manage your profile and company info.</p>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          toast.success("Settings saved (demo)");
        }}
        className="rounded-2xl border border-border bg-card p-8 space-y-5"
      >
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <Label>Your name</Label>
            <Input defaultValue={user?.name} />
          </div>
          <div>
            <Label>Email</Label>
            <Input defaultValue={user?.email} type="email" />
          </div>
        </div>
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <Label>Company</Label>
            <Input defaultValue={company?.company_name} />
          </div>
          <div>
            <Label>Position</Label>
            <Input defaultValue={company?.position} />
          </div>
        </div>
        <div className="flex justify-end">
          <Button type="submit" variant="hero">Save changes</Button>
        </div>
      </form>
    </div>
  );
}
