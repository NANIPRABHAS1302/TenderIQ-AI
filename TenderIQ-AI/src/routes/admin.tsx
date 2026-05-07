import { createFileRoute } from "@tanstack/react-router";
import { DashboardLayout } from "@/components/DashboardLayout";
import { StatCard } from "@/components/StatCard";
import { Users, FileText, ShieldAlert, BarChart3, Settings as SettingsIcon } from "lucide-react";

export const Route = createFileRoute("/admin")({
  head: () => ({ meta: [{ title: "Admin Panel — TenderIQ AI" }] }),
  component: Admin,
});

const tenders = [
  { id: "G-4421", title: "Smart Healthcare Facility", value: "₹820Cr", status: "Open" },
  { id: "G-4420", title: "Highway Expansion Phase II", value: "₹1,250Cr", status: "Evaluation" },
  { id: "G-4418", title: "School Digitization", value: "₹140Cr", status: "Closed" },
];
const users = [
  { name: "Anita Sharma", role: "Admin", agency: "Ministry of Health" },
  { name: "Rohit Verma", role: "Reviewer", agency: "PWD" },
  { name: "Meera Iyer", role: "Auditor", agency: "CAG" },
];

function Admin() {
  return (
    <DashboardLayout title="Admin Panel" subtitle="Tender management · Vendor approvals · Procurement reports">
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard icon={FileText} label="Tenders" value="1,284" accent="cyan" index={0} />
        <StatCard icon={Users} label="Users" value="312" accent="purple" index={1} />
        <StatCard icon={ShieldAlert} label="Open Alerts" value="47" accent="warning" index={2} />
        <StatCard icon={BarChart3} label="Reports" value="86" accent="success" index={3} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="glass rounded-2xl p-5">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold">Tender Management</h3>
            <button className="text-xs px-3 py-1.5 rounded-lg bg-gradient-primary text-primary-foreground shadow-glow-cyan">+ New Tender</button>
          </div>
          <table className="w-full text-sm">
            <thead className="text-xs uppercase tracking-widest text-muted-foreground"><tr className="text-left"><th className="py-2">ID</th><th>Title</th><th>Value</th><th>Status</th></tr></thead>
            <tbody className="divide-y divide-border">
              {tenders.map(t => (
                <tr key={t.id} className="hover:bg-accent/30">
                  <td className="py-3 font-mono text-xs text-primary">{t.id}</td>
                  <td>{t.title}</td>
                  <td>{t.value}</td>
                  <td><span className="text-xs px-2 py-1 rounded-full glass">{t.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="glass rounded-2xl p-5">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold">User Management</h3>
            <button className="text-xs px-3 py-1.5 rounded-lg glass-strong">Invite</button>
          </div>
          <table className="w-full text-sm">
            <thead className="text-xs uppercase tracking-widest text-muted-foreground"><tr className="text-left"><th className="py-2">User</th><th>Role</th><th>Agency</th></tr></thead>
            <tbody className="divide-y divide-border">
              {users.map(u => (
                <tr key={u.name} className="hover:bg-accent/30">
                  <td className="py-3">{u.name}</td>
                  <td><span className={`text-xs px-2 py-1 rounded-full ${u.role === "Admin" ? "bg-primary/20 text-primary" : "bg-secondary/20 text-secondary"}`}>{u.role}</span></td>
                  <td className="text-muted-foreground">{u.agency}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="glass rounded-2xl p-5">
        <h3 className="font-semibold flex items-center gap-2"><SettingsIcon className="size-4 text-primary" /> Analytics Controls</h3>
        <div className="mt-4 grid md:grid-cols-3 gap-3">
          {["AI confidence threshold", "Fraud sensitivity", "Auto-blacklist rule"].map((c, i) => (
            <div key={c} className="glass rounded-xl p-4">
              <div className="text-xs text-muted-foreground">{c}</div>
              <div className="mt-2 h-2 rounded-full bg-muted overflow-hidden">
                <div className="h-full bg-gradient-primary" style={{ width: `${[80, 65, 90][i]}%` }} />
              </div>
              <div className="mt-2 text-sm font-semibold">{[80, 65, 90][i]}%</div>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}
