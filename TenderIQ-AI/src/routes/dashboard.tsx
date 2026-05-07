import { createFileRoute } from "@tanstack/react-router";
import { DashboardLayout } from "@/components/DashboardLayout";
import { StatCard } from "@/components/StatCard";
import { FileText, Users, ShieldAlert, Brain, TrendingUp, Activity, Sparkles } from "lucide-react";
import { Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, Legend, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { motion } from "framer-motion";

export const Route = createFileRoute("/dashboard")({
  head: () => ({ meta: [{ title: "Dashboard — TenderIQ AI" }] }),
  component: Dashboard,
});

const trend = Array.from({ length: 12 }).map((_, i) => ({
  m: ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"][i],
  tenders: 40 + Math.round(Math.sin(i / 2) * 25 + i * 4),
  fraud: 5 + Math.round(Math.cos(i / 1.5) * 4 + 2),
}));

const categories = [
  { name: "Infrastructure", value: 38 },
  { name: "Healthcare", value: 22 },
  { name: "Defense", value: 18 },
  { name: "Education", value: 12 },
  { name: "IT Services", value: 10 },
];

const COLORS = ["oklch(0.82 0.16 200)", "oklch(0.65 0.25 295)", "oklch(0.78 0.18 160)", "oklch(0.82 0.18 75)", "oklch(0.7 0.22 25)"];

const activity = [
  { t: "Vendor BharatTech approved", s: "AI confidence 96%", c: "success" },
  { t: "Tender #G-4421 anomaly detected", s: "Pricing 38% below baseline", c: "warning" },
  { t: "Vendor LakeOrbit blacklisted", s: "Repeated duplicate bids", c: "danger" },
  { t: "New tender uploaded · Healthcare", s: "Eligibility extracted in 4.2s", c: "info" },
  { t: "Compliance audit completed", s: "All rules matched", c: "success" },
];

function Dashboard() {
  return (
    <DashboardLayout title="Procurement Intelligence" subtitle="Live overview · Explainable AI · Risk-Aware Procurement">
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard icon={FileText} label="Active Tenders" value="1,284" delta="+12.4% this week" accent="cyan" index={0} />
        <StatCard icon={Users} label="Approved Vendors" value="3,612" delta="+218 this month" accent="purple" index={1} />
        <StatCard icon={ShieldAlert} label="Fraud Alerts" value="47" delta="9 critical" accent="warning" index={2} />
        <StatCard icon={Brain} label="AI Confidence Score" value="98.7%" delta="+1.2%" accent="success" index={3} />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="xl:col-span-2 glass rounded-2xl p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-semibold flex items-center gap-2"><TrendingUp className="size-4 text-primary" /> Procurement Trend</h3>
              <p className="text-xs text-muted-foreground">Tenders processed vs fraud flags</p>
            </div>
            <span className="text-xs glass px-3 py-1 rounded-full">Last 12 months</span>
          </div>
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={trend}>
              <defs>
                <linearGradient id="g1" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="oklch(0.82 0.16 200)" stopOpacity={0.6} />
                  <stop offset="100%" stopColor="oklch(0.82 0.16 200)" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="g2" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="oklch(0.65 0.25 295)" stopOpacity={0.6} />
                  <stop offset="100%" stopColor="oklch(0.65 0.25 295)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="oklch(1 0 0 / 0.06)" />
              <XAxis dataKey="m" stroke="oklch(0.7 0.03 240)" fontSize={11} />
              <YAxis stroke="oklch(0.7 0.03 240)" fontSize={11} />
              <Tooltip contentStyle={{ background: "oklch(0.18 0.045 265)", border: "1px solid oklch(1 0 0 / 0.1)", borderRadius: 12 }} />
              <Area type="monotone" dataKey="tenders" stroke="oklch(0.82 0.16 200)" fill="url(#g1)" strokeWidth={2} />
              <Area type="monotone" dataKey="fraud" stroke="oklch(0.65 0.25 295)" fill="url(#g2)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="glass rounded-2xl p-5">
          <h3 className="font-semibold flex items-center gap-2"><Sparkles className="size-4 text-secondary" /> Sector Distribution</h3>
          <p className="text-xs text-muted-foreground mb-2">Active tender split</p>
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie data={categories} dataKey="value" nameKey="name" innerRadius={50} outerRadius={90} paddingAngle={3}>
                {categories.map((_, i) => <Cell key={i} fill={COLORS[i]} stroke="transparent" />)}
              </Pie>
              <Tooltip contentStyle={{ background: "oklch(0.18 0.045 265)", border: "1px solid oklch(1 0 0 / 0.1)", borderRadius: 12 }} />
              <Legend wrapperStyle={{ fontSize: 11 }} />
            </PieChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="xl:col-span-2 glass rounded-2xl p-5">
          <h3 className="font-semibold flex items-center gap-2"><Activity className="size-4 text-primary" /> Live Activity</h3>
          <div className="mt-4 divide-y divide-border">
            {activity.map((a, i) => (
              <div key={i} className="py-3 flex items-center gap-3">
                <span className={`size-2 rounded-full ${a.c === "success" ? "bg-success" : a.c === "warning" ? "bg-warning" : a.c === "danger" ? "bg-destructive" : "bg-primary"} animate-pulse-glow`} />
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium truncate">{a.t}</div>
                  <div className="text-xs text-muted-foreground truncate">{a.s}</div>
                </div>
                <div className="text-xs text-muted-foreground">just now</div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="glass rounded-2xl p-5 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-hero opacity-30 pointer-events-none" />
          <div className="relative">
            <h3 className="font-semibold flex items-center gap-2"><Brain className="size-4 text-secondary" /> AI Insights</h3>
            <p className="text-xs text-muted-foreground">Generated by Explainable AI Engine</p>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="glass rounded-xl p-3">⚡ 3 vendors show pricing collusion risk in tender <b>#G-4421</b>.</li>
              <li className="glass rounded-xl p-3">✅ 92% of bids meet financial-turnover criteria.</li>
              <li className="glass rounded-xl p-3">🛡 Fraud risk down <b>14%</b> after blacklisting LakeOrbit.</li>
            </ul>
          </div>
        </motion.div>
      </div>
    </DashboardLayout>
  );
}
