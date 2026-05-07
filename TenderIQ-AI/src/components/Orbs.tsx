export function Orbs() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <div className="orb animate-float bg-secondary" style={{ width: 500, height: 500, top: -100, left: -100 }} />
      <div className="orb animate-float bg-primary" style={{ width: 400, height: 400, top: 200, right: -120, animationDelay: "2s" }} />
      <div className="orb animate-float bg-secondary" style={{ width: 350, height: 350, bottom: -100, left: "40%", animationDelay: "4s" }} />
    </div>
  );
}
