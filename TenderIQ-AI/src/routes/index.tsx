import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Orbs } from "@/components/Orbs";
import { Brain, ShieldCheck, BarChart3, FileSearch, Bot, Sparkles, ArrowRight, Database, Cpu, LayoutDashboard, Network, Lock, Eye, Workflow } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "TenderIQ AI — Explainable AI Procurement Intelligence" },
      { name: "description", content: "Government-grade Explainable AI platform for tender evaluation, vendor analysis, fraud detection, and procurement transparency." },
      { property: "og:title", content: "TenderIQ AI — Explainable AI Procurement Intelligence" },
      { property: "og:description", content: "Modernize government procurement with Explainable AI, fraud analytics, and transparent vendor evaluation." },
    ],
  }),
  component: Landing,
});

const features = [
  { icon: Brain, title: "Explainable AI", desc: "Transparent vendor decisions with rule-matched reasoning trails." },
  { icon: ShieldCheck, title: "Fraud Analytics", desc: "Detect bid anomalies, duplicate bids and blacklisted vendors." },
  { icon: FileSearch, title: "Smart Tender Evaluation", desc: "AI parses tender PDFs and extracts eligibility criteria." },
  { icon: BarChart3, title: "Procurement Intelligence", desc: "Live dashboards, ranking and risk-aware procurement." },
  { icon: Bot, title: "AI Procurement Assistant", desc: "Ask anything: rejections, risks, vendor scoring, summaries." },
  { icon: Lock, title: "Digital Governance", desc: "Audit logs, role-based access and compliance validation." },
];

const stats = [
  { v: "12,400+", l: "Tenders Analyzed" },
  { v: "98.7%", l: "AI Confidence" },
  { v: "₹4.2B", l: "Procurement Value" },
  { v: "320+", l: "Agencies Onboarded" },
];

const workflow = [
  { icon: FileSearch, t: "Upload Tender", d: "Parse PDF, extract eligibility & criteria." },
  { icon: Cpu, t: "AI Evaluation", d: "Score vendors on rules, finance, certifications." },
  { icon: Eye, t: "Explainable Output", d: "Auditable reasoning per approval / rejection." },
  { icon: ShieldCheck, t: "Fraud Check", d: "Anomaly, duplicate-bid and blacklist scan." },
  { icon: LayoutDashboard, t: "Dashboard", d: "Live insights, ranking and procurement KPIs." },
];

const future = [
  "Blockchain procurement auditing",
  "OCR document extraction",
  "Multi-agency procurement",
  "AI procurement assistant",
  "Predictive procurement analytics",
];

function Landing() {
  return (
    <div className="relative min-h-screen overflow-hidden">
      <Orbs />
      <div className="absolute inset-0 grid-bg opacity-40 pointer-events-none" />

      {/* Nav */}
      <header className="relative z-10 flex items-center justify-between px-6 lg:px-12 py-5">
        <Link to="/" className="flex items-center gap-2">
          <div className="size-9 rounded-xl bg-gradient-primary grid place-items-center shadow-glow-cyan">
            <Sparkles className="size-5 text-primary-foreground" />
          </div>
          <span className="font-bold text-lg">TenderIQ <span className="text-gradient">AI</span></span>
        </Link>
        <nav className="hidden md:flex items-center gap-8 text-sm text-muted-foreground">
          <a href="#features" className="hover:text-foreground">Features</a>
          <a href="#workflow" className="hover:text-foreground">Workflow</a>
          <a href="#architecture" className="hover:text-foreground">Architecture</a>
          <a href="#future" className="hover:text-foreground">Roadmap</a>
        </nav>
        <div className="flex items-center gap-2">
          <Link to="/login" className="text-sm px-4 py-2 rounded-lg glass hover:shadow-glow-cyan transition">Sign in</Link>
          <Link to="/dashboard" className="text-sm px-4 py-2 rounded-lg bg-gradient-primary text-primary-foreground font-medium shadow-glow-cyan">
            Launch Console
          </Link>
        </div>
      </header>

      {/* Hero */}
      <section className="relative z-10 px-6 lg:px-12 pt-16 pb-28 text-center max-w-6xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <span className="inline-flex items-center gap-2 glass rounded-full px-4 py-1.5 text-xs uppercase tracking-widest text-muted-foreground">
            <span className="size-2 rounded-full bg-primary animate-pulse-glow" />
            Explainable AI · Digital Governance
          </span>
          <h1 className="mt-6 text-5xl md:text-7xl lg:text-8xl font-black tracking-tight leading-[0.95]">
            TenderIQ <span className="text-gradient">AI</span>
          </h1>
          <p className="mt-5 text-lg md:text-2xl text-muted-foreground max-w-3xl mx-auto">
            Explainable AI Procurement Intelligence Platform — modernizing government tender evaluation, vendor analysis & fraud detection.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <Link to="/dashboard" className="group inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-primary text-primary-foreground font-semibold shadow-glow-cyan hover:shadow-glow-purple transition">
              Open Live Dashboard <ArrowRight className="size-4 group-hover:translate-x-1 transition" />
            </Link>
            <Link to="/signup" className="px-6 py-3 rounded-xl glass-strong font-semibold hover:shadow-glow-purple transition">
              Request Access
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Stats */}
      <section className="relative z-10 px-6 lg:px-12 pb-24">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-6xl mx-auto">
          {stats.map((s, i) => (
            <motion.div key={s.l} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
              className="glass rounded-2xl p-6 text-center">
              <div className="text-3xl md:text-4xl font-bold text-gradient">{s.v}</div>
              <div className="text-xs uppercase tracking-widest text-muted-foreground mt-2">{s.l}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section id="features" className="relative z-10 px-6 lg:px-12 py-20 max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <div className="text-xs uppercase tracking-widest text-primary">Core Capabilities</div>
          <h2 className="text-4xl md:text-5xl font-bold mt-3">An <span className="text-gradient">enterprise-grade</span> AI governance stack</h2>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((f, i) => (
            <motion.div key={f.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}
              className="glass rounded-2xl p-6 hover:shadow-glow-cyan transition group">
              <div className="size-12 rounded-xl bg-gradient-primary grid place-items-center shadow-glow-cyan group-hover:scale-110 transition">
                <f.icon className="size-6 text-primary-foreground" />
              </div>
              <h3 className="mt-4 text-lg font-semibold">{f.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Workflow */}
      <section id="workflow" className="relative z-10 px-6 lg:px-12 py-20 max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <div className="text-xs uppercase tracking-widest text-primary">How it works</div>
          <h2 className="text-4xl md:text-5xl font-bold mt-3">Smart Tender Evaluation Workflow</h2>
        </div>
        <div className="grid md:grid-cols-5 gap-4">
          {workflow.map((w, i) => (
            <motion.div key={w.t} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
              className="glass rounded-2xl p-5 relative">
              <div className="absolute -top-3 -left-3 size-8 rounded-full bg-gradient-primary text-primary-foreground text-xs font-bold grid place-items-center shadow-glow-cyan">{i + 1}</div>
              <w.icon className="size-7 text-primary" />
              <div className="mt-3 font-semibold">{w.t}</div>
              <div className="text-xs text-muted-foreground mt-1">{w.d}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Architecture */}
      <section id="architecture" className="relative z-10 px-6 lg:px-12 py-20 max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <div className="text-xs uppercase tracking-widest text-primary">System Architecture</div>
          <h2 className="text-4xl md:text-5xl font-bold mt-3">Built for <span className="text-gradient">scale & trust</span></h2>
        </div>
        <div className="glass-strong rounded-3xl p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            {[
              { i: LayoutDashboard, l: "Frontend" },
              { i: Network, l: "API Layer" },
              { i: Cpu, l: "AI Engine" },
              { i: Database, l: "Database" },
              { i: BarChart3, l: "Analytics" },
            ].map((n, idx, arr) => (
              <div key={n.l} className="flex items-center gap-4 flex-1 min-w-[140px] justify-center">
                <div className="text-center">
                  <div className="size-16 rounded-2xl bg-gradient-primary grid place-items-center shadow-glow-cyan mx-auto">
                    <n.i className="size-7 text-primary-foreground" />
                  </div>
                  <div className="mt-2 text-sm font-medium">{n.l}</div>
                </div>
                {idx < arr.length - 1 && <ArrowRight className="size-5 text-primary hidden md:block" />}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Future */}
      <section id="future" className="relative z-10 px-6 lg:px-12 py-20 max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <div className="text-xs uppercase tracking-widest text-primary">Future Scope</div>
          <h2 className="text-4xl md:text-5xl font-bold mt-3">Predictive procurement, on-chain trust</h2>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {future.map((t, i) => (
            <motion.div key={t} initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}
              className="glass rounded-2xl p-5 flex items-center gap-3">
              <Workflow className="size-5 text-secondary" />
              <span className="font-medium">{t}</span>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="relative z-10 px-6 lg:px-12 py-20 max-w-5xl mx-auto">
        <div className="glass-strong rounded-3xl p-10 md:p-14 text-center shadow-elegant">
          <h2 className="text-3xl md:text-5xl font-bold">Ready for <span className="text-gradient">transparent procurement?</span></h2>
          <p className="mt-3 text-muted-foreground max-w-2xl mx-auto">Risk-Aware Procurement, AI Governance, and Transparent Evaluation in one platform.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link to="/dashboard" className="px-6 py-3 rounded-xl bg-gradient-primary text-primary-foreground font-semibold shadow-glow-cyan">Launch Console</Link>
            <Link to="/assistant" className="px-6 py-3 rounded-xl glass-strong font-semibold">Talk to AI Assistant</Link>
          </div>
        </div>
      </section>

      <footer className="relative z-10 border-t border-border px-6 lg:px-12 py-10 text-sm text-muted-foreground flex flex-wrap justify-between gap-4">
        <div>© 2026 TenderIQ AI — Digital Governance Platform.</div>
        <div className="flex gap-6">
          <a href="#" className="hover:text-foreground">Privacy</a>
          <a href="#" className="hover:text-foreground">Security</a>
          <a href="#" className="hover:text-foreground">Contact</a>
        </div>
      </footer>
    </div>
  );
}
