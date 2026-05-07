import { createFileRoute } from "@tanstack/react-router";
import { DashboardLayout } from "@/components/DashboardLayout";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { motion } from "framer-motion";
import { CheckCircle2, XCircle, ShieldCheck, Award, Briefcase, IndianRupee } from "lucide-react";

export const Route = createFileRoute("/vendors")({
  head: () => ({ meta: [{ title: "Vendor Evaluation — TenderIQ AI" }] }),
  component: Vendors,
});

const vendors = [
  { name: "BharatTech Pvt", score: 96, status: "Approved", turnover: "₹420Cr", exp: "12 yrs", certs: 8 },
  { name: "Orion Infra", score: 88, status: "Approved", turnover: "₹310Cr", exp: "9 yrs", certs: 6 },
  { name: "Nimbus Health", score: 74, status: "Review", turnover: "₹180Cr", exp: "6 yrs", certs: 4 },
  { name: "LakeOrbit Ltd", score: 41, status: "Rejected", turnover: "₹52Cr", exp: "3 yrs", certs: 1 },
  { name: "Vajra Defense", score: 91, status: "Approved", turnover: "₹510Cr", exp: "15 yrs", certs: 9 },
];

const scoreData = vendors.map(v => ({ name: v.name.split(" ")[0], score: v.score }));

function Vendors() {
  return (
    <DashboardLayout title="AI Vendor Evaluation" subtitle="Smart Tender Evaluation · Confidence-scored decisions">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="lg:col-span-2 glass rounded-2xl p-5">
          <h3 className="font-semibold">Vendor Confidence Scores</h3>
          <p className="text-xs text-muted-foreground mb-4">AI-generated, explainable</p>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={scoreData}>
              <defs>
                <linearGradient id="bar" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="oklch(0.82 0.16 200)" />
                  <stop offset="100%" stopColor="oklch(0.65 0.25 295)" />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="oklch(1 0 0 / 0.06)" />
              <XAxis dataKey="name" stroke="oklch(0.7 0.03 240)" fontSize={11} />
              <YAxis stroke="oklch(0.7 0.03 240)" fontSize={11} />
              <Tooltip contentStyle={{ background: "oklch(0.18 0.045 265)", border: "1px solid oklch(1 0 0 / 0.1)", borderRadius: 12 }} />
              <Bar dataKey="score" fill="url(#bar)" radius={[8,8,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        <div className="glass rounded-2xl p-5">
          <h3 className="font-semibold">AI Recommendation</h3>
          <p className="text-xs text-muted-foreground mb-4">Top match for tender #G-4421</p>
          <div className="rounded-xl p-4 bg-gradient-primary text-primary-foreground shadow-glow-cyan">
            <div className="text-xs uppercase tracking-widest opacity-80">Recommended</div>
            <div className="text-2xl font-bold mt-1">BharatTech Pvt</div>
            <div className="text-sm opacity-90">Confidence 96% · Risk Low</div>
          </div>
          <ul className="mt-4 space-y-2 text-sm">
            <li className="flex items-center gap-2"><IndianRupee className="size-4 text-primary" /> Turnover ₹420Cr (criteria ₹250Cr)</li>
            <li className="flex items-center gap-2"><Briefcase className="size-4 text-primary" /> 12 years relevant experience</li>
            <li className="flex items-center gap-2"><Award className="size-4 text-primary" /> 8 certifications verified</li>
            <li className="flex items-center gap-2"><ShieldCheck className="size-4 text-success" /> No blacklist record</li>
          </ul>
        </div>
      </div>

      <div className="glass rounded-2xl p-5 overflow-x-auto">
        <h3 className="font-semibold mb-4">Vendor Scoring Engine</h3>
        <table className="w-full text-sm">
          <thead className="text-xs uppercase tracking-widest text-muted-foreground">
            <tr className="text-left"><th className="py-2">Vendor</th><th>Score</th><th>Turnover</th><th>Experience</th><th>Certs</th><th>Status</th></tr>
          </thead>
          <tbody className="divide-y divide-border">
            {vendors.map(v => (
              <tr key={v.name} className="hover:bg-accent/30">
                <td className="py-3 font-medium">{v.name}</td>
                <td>
                  <div className="flex items-center gap-2">
                    <div className="w-32 h-1.5 rounded-full bg-muted overflow-hidden">
                      <div className="h-full bg-gradient-primary" style={{ width: `${v.score}%` }} />
                    </div>
                    <span className="text-xs">{v.score}</span>
                  </div>
                </td>
                <td>{v.turnover}</td>
                <td>{v.exp}</td>
                <td>{v.certs}</td>
                <td>
                  <span className={`inline-flex items-center gap-1 text-xs px-2 py-1 rounded-full ${
                    v.status === "Approved" ? "bg-success/20 text-success" :
                    v.status === "Rejected" ? "bg-destructive/20 text-destructive" :
                    "bg-warning/20 text-warning"
                  }`}>
                    {v.status === "Approved" ? <CheckCircle2 className="size-3" /> : v.status === "Rejected" ? <XCircle className="size-3" /> : null}
                    {v.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </DashboardLayout>
  );
}
