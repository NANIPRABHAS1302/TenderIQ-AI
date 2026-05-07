import { ReactNode } from "react";
import { Sidebar } from "./Sidebar";
import { Bell, Search } from "lucide-react";

export function DashboardLayout({ children, title, subtitle }: { children: ReactNode; title: string; subtitle?: string }) {
  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <main className="flex-1 min-w-0">
        <header className="sticky top-0 z-20 glass-strong border-b border-border px-6 py-4 flex items-center gap-4">
          <div className="flex-1 min-w-0">
            <h1 className="text-xl font-semibold tracking-tight truncate">{title}</h1>
            {subtitle && <p className="text-xs text-muted-foreground truncate">{subtitle}</p>}
          </div>
          <div className="hidden md:flex items-center gap-2 glass rounded-lg px-3 py-2 w-72">
            <Search className="size-4 text-muted-foreground" />
            <input className="bg-transparent outline-none text-sm flex-1" placeholder="Search tenders, vendors…" />
          </div>
          <button className="relative size-10 rounded-lg glass grid place-items-center hover:shadow-glow-cyan transition">
            <Bell className="size-4" />
            <span className="absolute top-2 right-2 size-2 rounded-full bg-secondary animate-pulse-glow" />
          </button>
          <div className="size-10 rounded-full bg-gradient-primary grid place-items-center font-semibold text-primary-foreground">A</div>
        </header>
        <div className="p-6 space-y-6">{children}</div>
      </main>
    </div>
  );
}
