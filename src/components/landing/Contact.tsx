import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useState } from "react";
import { toast } from "sonner";
import { Mail, MessageSquare, Send } from "lucide-react";

export function Contact() {
  const [loading, setLoading] = useState(false);
  return (
    <section id="contact" className="py-24 md:py-32">
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-12 items-start max-w-6xl mx-auto">
          <div>
            <div className="text-sm font-semibold text-primary uppercase tracking-wider mb-3">Contact</div>
            <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight mb-6">
              Talk to our team
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Curious how Hirelytic fits your hiring stack? Drop us a note and we'll respond within one business day.
            </p>

            <div className="space-y-4">
              {[
                { icon: Mail, label: "Email us", value: "hello@hirelytic.io" },
                { icon: MessageSquare, label: "Live chat", value: "Available Mon–Fri, 9am–6pm" },
              ].map((c) => (
                <div key={c.label} className="flex items-center gap-4 rounded-xl border border-border bg-card p-4">
                  <div className="h-10 w-10 rounded-lg bg-gradient-primary flex items-center justify-center">
                    <c.icon className="h-5 w-5 text-primary-foreground" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold">{c.label}</div>
                    <div className="text-sm text-muted-foreground">{c.value}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              setLoading(true);
              setTimeout(() => {
                setLoading(false);
                toast.success("Thanks! We'll be in touch soon.");
                (e.target as HTMLFormElement).reset();
              }, 800);
            }}
            className="rounded-2xl border border-border bg-card p-8 shadow-soft space-y-4"
          >
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="name">Name</Label>
                <Input id="name" required placeholder="Your name" />
              </div>
              <div>
                <Label htmlFor="company">Company</Label>
                <Input id="company" required placeholder="Acme Inc." />
              </div>
            </div>
            <div>
              <Label htmlFor="email">Work email</Label>
              <Input id="email" type="email" required placeholder="you@company.com" />
            </div>
            <div>
              <Label htmlFor="message">Message</Label>
              <Textarea id="message" required placeholder="Tell us about your hiring goals..." rows={5} />
            </div>
            <Button type="submit" variant="hero" size="lg" className="w-full" disabled={loading}>
              {loading ? "Sending..." : <>Send message <Send className="h-4 w-4" /></>}
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
}
