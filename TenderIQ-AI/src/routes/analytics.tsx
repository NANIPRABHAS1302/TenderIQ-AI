import { createFileRoute } from "@tanstack/react-router";
import { DashboardLayout } from "@/components/DashboardLayout";
import { Bar, BarChart, CartesianGrid, Cell, Legend, Line, LineChart, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

export const Route = createFileRoute("/analytics")({
  head: () => ({ meta: [{ title: "Analytics — TenderIQ AI" }] }),
  component: Analytics,
});

const ranking = [
  { name: "BharatTech", w: 38 }, { name: "Vajra", w: 29 }, { name: "Orion", w: 21 },
  { name: "Nimbus", w: 12 }, { name: "Indus", w: 9 }, { name: "Skyline", w: 6 },
];
const trend = Array.from({ length: 8 }).map((_, i) => ({ q: `Q${i + 1}`, value: 200 + i * 40 + Math.round(Math.sin(i) * 30) }));
const split = [
  { name: "Approved", value: 64 }, { name: "Rejected", value: 18 }, { name: "Pending", value: 18 },
];
const COLORS = ["oklch(0.82 0.16 200)", "oklch(0.7 0.22 25)", "oklch(0.82 0.18 75)"];

function Analytics() {
  return (
    <DashboardLayout title="AI Analytics Visualization" subtitle="Procurement Intelligence · Vendor Ranking · Trends">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Card title="Vendor Ranking — Wins">
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={ranking} layout="vertical">
              <CartesianGrid stroke="oklch(1 0 0 / 0.06)" />
              <XAxis type="number" stroke="oklch(0.7 0.03 240)" fontSize={11} />
              <YAxis dataKey="name" type="category" stroke="oklch(0.7 0.03 240)" fontSize={11} width={80} />
              <Tooltip contentStyle={{ background: "oklch(0.18 0.045 265)", border: "1px solid oklch(1 0 0 / 0.1)", borderRadius: 12 }} />
              <Bar dataKey="w" fill="oklch(0.82 0.16 200)" radius={[0,8,8,0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        <Card title="Procurement Volume — Quarterly">
          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={trend}>
              <CartesianGrid stroke="oklch(1 0 0 / 0.06)" />
              <XAxis dataKey="q" stroke="oklch(0.7 0.03 240)" fontSize={11} />
              <YAxis stroke="oklch(0.7 0.03 240)" fontSize={11} />
              <Tooltip contentStyle={{ background: "oklch(0.18 0.045 265)", border: "1px solid oklch(1 0 0 / 0.1)", borderRadius: 12 }} />
              <Line type="monotone" dataKey="value" stroke="oklch(0.65 0.25 295)" strokeWidth={3} dot={{ r: 5, fill: "oklch(0.82 0.16 200)" }} />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        <Card title="Decision Split">
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie data={split} dataKey="value" nameKey="name" outerRadius={100}>
                {split.map((_, i) => <Cell key={i} fill={COLORS[i]} />)}
              </Pie>
              <Tooltip contentStyle={{ background: "oklch(0.18 0.045 265)", border: "1px solid oklch(1 0 0 / 0.1)", borderRadius: 12 }} />
              <Legend wrapperStyle={{ fontSize: 11 }} />
            </PieChart>
          </ResponsiveContainer>
        </Card>

        <Card title="AI Confidence by Sector">
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={[
              { s: "Infra", c: 94 }, { s: "Health", c: 91 }, { s: "Defense", c: 97 }, { s: "Edu", c: 88 }, { s: "IT", c: 96 },
            ]}>
              <CartesianGrid stroke="oklch(1 0 0 / 0.06)" />
              <XAxis dataKey="s" stroke="oklch(0.7 0.03 240)" fontSize={11} />
              <YAxis stroke="oklch(0.7 0.03 240)" fontSize={11} domain={[80,100]} />
              <Tooltip contentStyle={{ background: "oklch(0.18 0.045 265)", border: "1px solid oklch(1 0 0 / 0.1)", borderRadius: 12 }} />
              <Bar dataKey="c" fill="oklch(0.78 0.18 160)" radius={[8,8,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>
    </DashboardLayout>
  );
}

function Card({ title, children }: any) {
  return (
    <div className="glass rounded-2xl p-5">
      <h3 className="font-semibold mb-3">{title}</h3>
      {children}
    </div>
  );
}
