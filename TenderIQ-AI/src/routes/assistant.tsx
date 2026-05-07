import { createFileRoute } from "@tanstack/react-router";
import { DashboardLayout } from "@/components/DashboardLayout";
import { Bot, Send, Sparkles, User } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/assistant")({
  head: () => ({ meta: [{ title: "AI Assistant — TenderIQ AI" }] }),
  component: Assistant,
});

const suggestions = [
  "Why was Vendor B rejected?",
  "Show procurement risk analysis",
  "Summarize this tender",
  "Top 3 vendors for tender #G-4421",
];

const seedReply = (q: string) => {
  if (q.toLowerCase().includes("rejected")) return "Vendor B (LakeOrbit Ltd) was rejected because: financial turnover ₹52Cr falls short of the ₹250Cr threshold, only 3 of 8 required certifications, and 2 prior duplicate-bid violations. Confidence 0.94.";
  if (q.toLowerCase().includes("risk")) return "Overall procurement risk: Medium (0.34). Top contributors: bid anomalies in Infra sector (38%), 3 blacklist re-registration attempts, and pricing-collusion suspicion in tender #G-4421.";
  if (q.toLowerCase().includes("summarize")) return "Tender #G-4421 — Smart Healthcare Facility, ₹820Cr, 30-day deadline. Eligibility: ₹250Cr turnover, ISO 9001, 5+ yrs experience. 12 pre-qualified vendors recommended.";
  return "Top 3: BharatTech Pvt (96%), Vajra Defense (91%), Orion Infra (88%). All meet financial & certification criteria with low fraud risk.";
};

function Assistant() {
  const [msgs, setMsgs] = useState<{ role: "user" | "ai"; text: string }[]>([
    { role: "ai", text: "Hi — I'm your TenderIQ AI assistant. Ask me about vendors, tenders, fraud risk, or procurement insights." },
  ]);
  const [input, setInput] = useState("");

  const send = (q: string) => {
    if (!q.trim()) return;
    setMsgs(m => [...m, { role: "user", text: q }, { role: "ai", text: seedReply(q) }]);
    setInput("");
  };

  return (
    <DashboardLayout title="AI Procurement Assistant" subtitle="Explainable answers · Procurement intelligence">
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 h-[calc(100vh-180px)]">
        <div className="glass rounded-2xl p-4 space-y-2">
          <div className="text-xs uppercase tracking-widest text-muted-foreground">Quick prompts</div>
          {suggestions.map(s => (
            <button key={s} onClick={() => send(s)} className="w-full text-left text-sm glass rounded-xl p-3 hover:shadow-glow-cyan transition">
              {s}
            </button>
          ))}
        </div>

        <div className="lg:col-span-3 glass rounded-2xl flex flex-col overflow-hidden">
          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {msgs.map((m, i) => (
              <div key={i} className={`flex gap-3 ${m.role === "user" ? "flex-row-reverse" : ""}`}>
                <div className={`size-9 rounded-xl grid place-items-center shrink-0 ${m.role === "user" ? "bg-secondary/30 text-secondary" : "bg-gradient-primary text-primary-foreground shadow-glow-cyan"}`}>
                  {m.role === "user" ? <User className="size-4" /> : <Bot className="size-4" />}
                </div>
                <div className={`max-w-[80%] rounded-2xl p-3 text-sm ${m.role === "user" ? "bg-accent" : "glass-strong"}`}>{m.text}</div>
              </div>
            ))}
          </div>
          <form onSubmit={e => { e.preventDefault(); send(input); }} className="p-4 border-t border-border flex items-center gap-2">
            <Sparkles className="size-4 text-primary" />
            <input value={input} onChange={e => setInput(e.target.value)} placeholder="Ask about a vendor, tender, or risk…" className="flex-1 bg-transparent outline-none text-sm" />
            <button className="size-10 rounded-xl bg-gradient-primary text-primary-foreground grid place-items-center shadow-glow-cyan"><Send className="size-4" /></button>
          </form>
        </div>
      </div>
    </DashboardLayout>
  );
}
