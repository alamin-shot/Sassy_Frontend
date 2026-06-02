export default function AuthBackground() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
      {/* Gradient blobs */}
      <div className="absolute -top-1/2 -left-1/4 h-150 w-150 rounded-full bg-primary/10 blur-[120px] animate-blob" />
      <div className="absolute -bottom-1/2 -right-1/4 h-150 w-150 rounded-full bg-violet-500/10 blur-[100px] animate-blob animation-delay-2000" />
      <div className="absolute top-1/3 left-1/2 h-150 w-150 rounded-full bg-cyan-500/10 blur-[100px] animate-blob animation-delay-4000" />

      {/* Grid pattern */}
      <div className="absolute inset-0 bg-grid-pattern opacity-[0.02]" />

      {/* Floating orbs */}
      <div className="absolute top-1/4 left-[10%] h-2 w-2 rounded-full bg-primary/30 animate-float" />
      <div className="absolute top-1/3 right-[15%] h-3 w-3 rounded-full bg-violet-400/25 animate-float animation-delay-1000" />
      <div className="absolute bottom-1/4 left-[20%] h-2.5 w-2.5 rounded-full bg-cyan-400/20 animate-float animation-delay-3000" />
      <div className="absolute bottom-1/3 right-[10%] h-1.5 w-1.5 rounded-full bg-primary/30 animate-float animation-delay-2500" />
      <div className="absolute top-2/3 left-[40%] h-2 w-2 rounded-full bg-pink-400/20 animate-float animation-delay-1500" />
    </div>
  );
}
