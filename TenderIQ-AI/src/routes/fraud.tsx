import { createFileRoute } from "@tanstack/react-router";
import { DashboardLayout } from "@/components/DashboardLayout";
import { ShieldAlert, AlertTriangle, Ban, TrendingDown } from "lucide-react";
import { motion } from "framer-motion";
import { StatCard } from "@/components/StatCard";

export const Route = createFileRoute("/fraud")({
  head: () => ({ meta: [{ title: "Fraud Detection — TenderIQ AI" }] }),
  component: Fraud,
});

const alerts = [
  { sev: "Critical", t: "Duplicate bids", d: "3 vendors submitted identical pricing on tender #G-4421", c: "destructive" },
  { sev: "High", t: "Suspicious pricing", d: "Bid 38% below baseline — possible underbidding", c: "warning" },
  { sev: "High", t: "Blacklisted vendor", d: "LakeOrbit Ltd attempted re-registration", c: "destructive" },
  { sev: "Medium", t: "Bid anomaly", d: "Submission outside business hours flagged", c: "warning" },
];

const heat = Array.from({ length: 49 }).map((_, i) => Math.round(Math.abs(Math.sin(i * 0.7) * 100)));

function Fraud() {
  return (
    <DashboardLayout title="Procurement Fraud Detection" subtitle="Bid anomaly · Duplicate bids · Risk Heatmap">
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard icon={ShieldAlert} label="Total Alerts" value="47" accent="warning" index={0} />
        <StatCard icon={AlertTriangle} label="Critical" value="9" accent="warning" index={1} />
        <StatCard icon={Ban} label="Blacklisted" value="14" accent="purple" index={2} />
        <StatCard icon={TrendingDown} label="Risk ↓ Week" value="-14%" accent="success" index={3} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="lg:col-span-2 glass rounded-2xl p-5">
          <h3 className="font-semibold">Active Fraud Alerts</h3>
          <div className="mt-4 space-y-3">
            {alerts.map((a, i) => (
              <div key={i} className="glass rounded-xl p-4 flex items-start gap-3">
                <div className={`size-10 rounded-lg grid place-items-center ${a.c === "destructive" ? "bg-destructive/20 text-destructive" : "bg-warning/20 text-warning"}`}>
                  <AlertTriangle className="size-5" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-sm">{a.t}</span>
                    <span className={`text-[10px] uppercase tracking-widest px-2 py-0.5 rounded-full ${a.c === "destructive" ? "bg-destructive/20 text-destructive" : "bg-warning/20 text-warning"}`}>{a.sev}</span>
                  </div>
                  <div className="text-xs text-muted-foreground mt-1">{a.d}</div>
                </div>
                <button className="text-xs px-3 py-1.5 rounded-lg glass hover:shadow-glow-cyan">Investigate</button>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="glass rounded-2xl p-5">
          <h3 className="font-semibold">Risk Heatmap</h3>
          <p className="text-xs text-muted-foreground mb-4">Last 7 weeks · district risk</p>
          <div className="grid grid-cols-7 gap-1.5">
            {heat.map((v, i) => (
              <div key={i} className="aspect-square rounded-md" style={{ background: `oklch(0.65 0.25 ${20 + v * 1.2} / ${0.2 + v / 150})` }} />
            ))}
          </div>
          <div className="mt-4 flex items-center justify-between text-xs text-muted-foreground">
            <span>Low</span>
            <div className="flex-1 h-1 mx-2 rounded-full bg-gradient-to-r from-success to-destructive" />
            <span>High</span>
          </div>
        </motion.div>
      </div>
    </DashboardLayout>
  );
}
