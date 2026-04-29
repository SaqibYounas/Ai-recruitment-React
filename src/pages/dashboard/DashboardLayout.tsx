import { ReactNode } from "react";
import { Navigate, NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { BarChart3, Brain, Briefcase, CreditCard, FileText, LayoutDashboard, LogOut, Mail, Settings, Trophy, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const items = [
  { url: "/dashboard", icon: LayoutDashboard, label: "Dashboard" },
  { url: "/dashboard/jobs", icon: Briefcase, label: "Jobs" },
  { url: "/dashboard/jobs/new", icon: FileText, label: "Create Job" },
  { url: "/dashboard/applications", icon: Users, label: "Applications" },
  { url: "/dashboard/top-candidates", icon: Trophy, label: "Top Candidates" },
  { url: "/dashboard/analytics", icon: BarChart3, label: "Analytics" },
  { url: "/dashboard/billing", icon: CreditCard, label: "Subscription" },
  { url: "/dashboard/settings", icon: Settings, label: "Settings" },
];

function AppSidebar({ planBadge }: { planBadge: ReactNode }) {
  const location = useLocation();
  return (
    <Sidebar collapsible="icon">
      <SidebarHeader className="border-b border-sidebar-border">
        <NavLink to="/" className="flex items-center gap-2 px-2 py-3">
          <div className="h-8 w-8 rounded-lg bg-gradient-primary flex items-center justify-center flex-shrink-0">
            <Brain className="h-4 w-4 text-primary-foreground" />
          </div>
          <span className="font-display text-lg font-bold group-data-[collapsible=icon]:hidden">Hirelytic</span>
        </NavLink>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((it) => {
                const active = location.pathname === it.url;
                return (
                  <SidebarMenuItem key={it.url}>
                    <SidebarMenuButton
                      asChild
                      isActive={active}
                      className={active ? "bg-gradient-primary text-primary-foreground hover:bg-gradient-primary hover:text-primary-foreground" : ""}
                    >
                      <NavLink to={it.url} end>
                        <it.icon />
                        <span>{it.label}</span>
                      </NavLink>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className="border-t border-sidebar-border p-3">
        <div className="flex items-center justify-between gap-2 group-data-[collapsible=icon]:hidden">
          <span className="text-xs text-muted-foreground">Plan</span>
          {planBadge}
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}

export default function DashboardLayout() {
  const { user, company, logout } = useAuth();
  const navigate = useNavigate();

  if (!user) return <Navigate to="/login" replace />;
  if (!user.companyId) return <Navigate to="/onboarding" replace />;

  const planColor =
    company?.package === "enterprise" ? "default" : company?.package === "premium" ? "secondary" : "outline";

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full bg-muted/20">
        <AppSidebar
          planBadge={
            <Badge variant={planColor as any} className="capitalize">
              {company?.package}
            </Badge>
          }
        />

        <div className="flex-1 flex flex-col min-w-0">
          <header className="h-16 border-b border-border bg-background/80 backdrop-blur-xl sticky top-0 z-30 flex items-center justify-between px-4 gap-4">
            <div className="flex items-center gap-3 min-w-0">
              <SidebarTrigger />
              <div className="min-w-0">
                <div className="text-sm font-semibold truncate">{company?.company_name}</div>
                <div className="text-xs text-muted-foreground truncate">{user.name} · {user.email}</div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              {company?.package === "enterprise" && (
                <Button variant="hero" size="sm" className="hidden md:inline-flex">
                  <Mail className="h-4 w-4" /> Send Offer Email
                </Button>
              )}
              <Button variant="ghost" size="icon" onClick={() => { logout(); navigate("/"); }} aria-label="Logout">
                <LogOut className="h-4 w-4" />
              </Button>
            </div>
          </header>

          <main className="flex-1 p-6 md:p-8 overflow-auto">
            <Outlet />
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
