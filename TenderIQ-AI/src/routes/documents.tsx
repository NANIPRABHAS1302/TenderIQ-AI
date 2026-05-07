import { createFileRoute } from "@tanstack/react-router";
import { DashboardLayout } from "@/components/DashboardLayout";
import { UploadCloud, FileText, Sparkles, CheckCircle2 } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/documents")({
  head: () => ({ meta: [{ title: "Tender Documents — TenderIQ AI" }] }),
  component: Documents,
});

function Documents() {
  const [name, setName] = useState<string | null>(null);
  return (
    <DashboardLayout title="PDF Tender Document Analysis" subtitle="OCR-ready · Eligibility extraction · Smart recommendations">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 space-y-4">
          <label className="glass-strong rounded-2xl p-10 border-2 border-dashed border-border block text-center cursor-pointer hover:shadow-glow-cyan transition">
            <input type="file" accept="application/pdf" className="hidden" onChange={e => setName(e.target.files?.[0]?.name || null)} />
            <div className="size-16 mx-auto rounded-2xl bg-gradient-primary grid place-items-center shadow-glow-cyan">
              <UploadCloud className="size-8 text-primary-foreground" />
            </div>
            <div className="mt-4 font-semibold">Upload Tender PDF</div>
            <div className="text-xs text-muted-foreground">Drag & drop or click to select · Max 50MB</div>
            {name && <div className="mt-3 text-sm text-primary">📄 {name}</div>}
          </label>

          <div className="glass rounded-2xl p-5">
            <h3 className="font-semibold flex items-center gap-2"><FileText className="size-4 text-primary" /> Document Parsing</h3>
            <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
              {[
                ["Pages", "42"], ["Sections", "18"], ["Clauses", "126"], ["Parse time", "4.2s"],
              ].map(([l, v]) => (
                <div key={l} className="glass rounded-xl p-3">
                  <div className="text-xs text-muted-foreground">{l}</div>
                  <div className="text-lg font-semibold">{v}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="glass rounded-2xl p-5">
            <h3 className="font-semibold flex items-center gap-2"><Sparkles className="size-4 text-secondary" /> AI Extraction Summary</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Tender for construction of Smart Healthcare Facility (East Zone). Estimated value ₹820Cr. Submission deadline 30 days.
              Eligibility: minimum turnover ₹250Cr, ISO 9001, 5+ years relevant experience, no blacklist.
            </p>
          </div>
        </div>

        <div className="glass rounded-2xl p-5">
          <h3 className="font-semibold">Eligibility Extracted</h3>
          <ul className="mt-4 space-y-2 text-sm">
            {[
              "Min turnover ₹250Cr",
              "ISO 9001 certification",
              "5+ years experience",
              "Not blacklisted",
              "Local sourcing ≥ 40%",
              "Site visit mandatory",
            ].map(t => (
              <li key={t} className="glass rounded-lg p-2 flex items-center gap-2"><CheckCircle2 className="size-4 text-success" /> {t}</li>
            ))}
          </ul>
          <div className="mt-6 p-4 rounded-xl bg-gradient-primary text-primary-foreground shadow-glow-cyan">
            <div className="text-xs uppercase tracking-widest opacity-80">Smart Recommendation</div>
            <div className="font-semibold mt-1">Invite 12 pre-qualified vendors</div>
            <div className="text-xs opacity-90">Risk score 0.18 · Expected savings 8.2%</div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
