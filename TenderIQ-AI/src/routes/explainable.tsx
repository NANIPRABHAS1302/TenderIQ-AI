import { createFileRoute } from "@tanstack/react-router";
import { DashboardLayout } from "@/components/DashboardLayout";
import { Brain, CheckCircle2, XCircle, AlertTriangle, ScrollText } from "lucide-react";
import { motion } from "framer-motion";

export const Route = createFileRoute("/explainable")({
  head: () => ({ meta: [{ title: "Explainable AI — TenderIQ AI" }] }),
  component: Explainable,
});

const rules = [
  { ok: true, t: "Financial turnover ≥ ₹250Cr", v: "₹420Cr" },
  { ok: true, t: "Relevant experience ≥ 5 yrs", v: "12 yrs" },
  { ok: true, t: "ISO 9001 certified", v: "Verified" },
  { ok: true, t: "Not in blacklist registry", v: "Clear" },
  { ok: false, t: "Local sourcing ≥ 40%", v: "32%" },
];

function Explainable() {
  return (
    <DashboardLayout title="Explainable AI Engine" subtitle="Transparent Evaluation · Compliance Validation · Trust Analysis">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="lg:col-span-2 glass rounded-2xl p-6">
          <div className="flex items-center gap-3">
            <div className="size-12 rounded-xl bg-gradient-primary grid place-items-center shadow-glow-cyan"><Brain className="size-6 text-primary-foreground" /></div>
            <div>
              <h3 className="font-semibold">Decision: BharatTech Pvt — <span className="text-success">Approved</span></h3>
              <p className="text-xs text-muted-foreground">Tender #G-4421 · AI confidence 96%</p>
            </div>
          </div>

          <h4 className="mt-6 text-sm font-semibold text-muted-foreground uppercase tracking-widest">Rule Matching</h4>
          <div className="mt-3 space-y-2">
            {rules.map(r => (
              <div key={r.t} className="glass rounded-xl p-3 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  {r.ok ? <CheckCircle2 className="size-4 text-success" /> : <XCircle className="size-4 text-destructive" />}
                  <span className="text-sm">{r.t}</span>
                </div>
                <span className={`text-xs ${r.ok ? "text-success" : "text-destructive"}`}>{r.v}</span>
              </div>
            ))}
          </div>

          <h4 className="mt-6 text-sm font-semibold text-muted-foreground uppercase tracking-widest">AI Reasoning</h4>
          <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
            BharatTech Pvt satisfies 4 of 5 critical criteria with strong financial standing and a 12-year track record.
            Local sourcing falls 8% short of the threshold; AI assigns a partial penalty but recommends approval given the 96% overall match
            and absence of fraud indicators. All decisions are logged for audit and compliance review.
          </p>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="glass rounded-2xl p-6">
          <h3 className="font-semibold flex items-center gap-2"><ScrollText className="size-4 text-secondary" /> Transparency Logs</h3>
          <ul className="mt-4 space-y-3 text-sm">
            {[
              "10:42 · Document parsed, eligibility extracted",
              "10:42 · Vendor profile loaded",
              "10:42 · Rule engine evaluated 5 rules",
              "10:42 · Fraud detector — clear",
              "10:42 · Confidence score 0.96 generated",
              "10:43 · Decision logged & hashed",
            ].map(l => (
              <li key={l} className="glass rounded-lg p-2 text-xs text-muted-foreground">{l}</li>
            ))}
          </ul>
          <div className="mt-6 p-4 rounded-xl bg-warning/10 border border-warning/30 text-xs flex gap-2">
            <AlertTriangle className="size-4 text-warning shrink-0" />
            <span>Local sourcing rule below threshold — flagged for human review.</span>
          </div>
        </motion.div>
      </div>
    </DashboardLayout>
  );
}
