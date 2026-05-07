import { Link, useLocation } from "@tanstack/react-router";
import { LayoutDashboard, Users, ShieldAlert, FileText, Bot, Settings, Brain, BarChart3, LogOut, Sparkles } from "lucide-react";

const nav = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/vendors", label: "Vendor Evaluation", icon: Users },
  { to: "/explainable", label: "Explainable AI", icon: Brain },
  { to: "/fraud", label: "Fraud Detection", icon: ShieldAlert },
  { to: "/analytics", label: "Analytics", icon: BarChart3 },
  { to: "/documents", label: "Tender Documents", icon: FileText },
  { to: "/assistant", label: "AI Assistant", icon: Bot },
  { to: "/admin", label: "Admin Panel", icon: Settings },
];

export function Sidebar() {
  const loc = useLocation();
  return (
    <aside className="hidden lg:flex w-64 shrink-0 flex-col glass-strong border-r border-border min-h-screen sticky top-0">
      <Link to="/" className="flex items-center gap-2 px-6 py-5 border-b border-border">
        <div className="size-9 rounded-xl bg-gradient-primary grid place-items-center shadow-glow-cyan">
          <Sparkles className="size-5 text-primary-foreground" />
        </div>
        <div>
          <div className="font-bold tracking-tight">TenderIQ <span className="text-gradient">AI</span></div>
          <div className="text-[10px] uppercase tracking-widest text-muted-foreground">Procurement Intel</div>
        </div>
      </Link>
      <nav className="flex-1 p-3 space-y-1">
        {nav.map(({ to, label, icon: Icon }) => {
          const active = loc.pathname === to;
          return (
            <Link
              key={to}
              to={to}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all ${
                active
                  ? "bg-gradient-primary text-primary-foreground shadow-glow-cyan"
                  : "text-muted-foreground hover:text-foreground hover:bg-accent/40"
              }`}
            >
              <Icon className="size-4" />
              {label}
            </Link>
          );
        })}
      </nav>
      <div className="p-3 border-t border-border">
        <Link to="/login" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-muted-foreground hover:text-foreground hover:bg-accent/40">
          <LogOut className="size-4" /> Sign out
        </Link>
      </div>
    </aside>
  );
}
