import { createFileRoute, Link } from "@tanstack/react-router";
import { Orbs } from "@/components/Orbs";
import { Sparkles, Mail, Lock, ArrowRight } from "lucide-react";

export const Route = createFileRoute("/login")({
  head: () => ({ meta: [{ title: "Sign in — TenderIQ AI" }] }),
  component: Login,
});

function Login() {
  return (
    <div className="relative min-h-screen grid place-items-center px-4 overflow-hidden">
      <Orbs />
      <div className="relative z-10 w-full max-w-md glass-strong rounded-3xl p-8 shadow-elegant">
        <Link to="/" className="flex items-center gap-2 justify-center mb-6">
          <div className="size-10 rounded-xl bg-gradient-primary grid place-items-center shadow-glow-cyan"><Sparkles className="size-5 text-primary-foreground" /></div>
          <span className="font-bold text-lg">TenderIQ <span className="text-gradient">AI</span></span>
        </Link>
        <h1 className="text-2xl font-bold text-center">Welcome back</h1>
        <p className="text-sm text-muted-foreground text-center mt-1">Sign in to access the procurement console</p>

        <form className="mt-8 space-y-4" onSubmit={(e) => { e.preventDefault(); window.location.href = "/dashboard"; }}>
          <Field icon={Mail} type="email" placeholder="agency@gov.in" />
          <Field icon={Lock} type="password" placeholder="••••••••" />
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <label className="flex items-center gap-2"><input type="checkbox" className="accent-primary" /> Remember me</label>
            <a href="#" className="hover:text-foreground">Forgot password?</a>
          </div>
          <button className="w-full py-3 rounded-xl bg-gradient-primary text-primary-foreground font-semibold shadow-glow-cyan flex items-center justify-center gap-2">
            Sign in <ArrowRight className="size-4" />
          </button>
        </form>

        <div className="mt-6 text-xs text-center text-muted-foreground">
          Don't have an account? <Link to="/signup" className="text-primary hover:underline">Create one</Link>
        </div>
        <div className="mt-4 text-[10px] text-center text-muted-foreground uppercase tracking-widest">JWT Secured · Role-based access</div>
      </div>
    </div>
  );
}

function Field({ icon: Icon, ...props }: any) {
  return (
    <div className="flex items-center gap-2 glass rounded-xl px-3 py-3">
      <Icon className="size-4 text-muted-foreground" />
      <input {...props} className="bg-transparent outline-none flex-1 text-sm" />
    </div>
  );
}
