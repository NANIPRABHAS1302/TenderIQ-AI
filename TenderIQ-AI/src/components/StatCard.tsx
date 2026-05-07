import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";

export function StatCard({ icon: Icon, label, value, delta, accent = "cyan", index = 0 }: {
  icon: LucideIcon; label: string; value: string; delta?: string; accent?: "cyan" | "purple" | "success" | "warning"; index?: number;
}) {
  const glow = accent === "purple" ? "shadow-glow-purple" : accent === "cyan" ? "shadow-glow-cyan" : "";
  const iconBg = accent === "purple" ? "bg-secondary/20 text-secondary" : accent === "success" ? "bg-success/20 text-success" : accent === "warning" ? "bg-warning/20 text-warning" : "bg-primary/20 text-primary";
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      className={`glass rounded-2xl p-5 hover:scale-[1.02] transition-transform ${glow}`}
    >
      <div className="flex items-start justify-between">
        <div>
          <div className="text-xs uppercase tracking-wider text-muted-foreground">{label}</div>
          <div className="mt-2 text-3xl font-bold tracking-tight">{value}</div>
          {delta && <div className="mt-1 text-xs text-success">{delta}</div>}
        </div>
        <div className={`size-11 rounded-xl grid place-items-center ${iconBg}`}>
          <Icon className="size-5" />
        </div>
      </div>
    </motion.div>
  );
}
