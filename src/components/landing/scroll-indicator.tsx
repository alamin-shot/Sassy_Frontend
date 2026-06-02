// frontend/src/components/landing/scroll-indicator.tsx
export default function ScrollIndicator() {
  return (
    <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
      <p className="text-xs text-muted-foreground">Scroll to explore</p>
      <div className="w-4 h-7 rounded-full border-2 border-muted-foreground/30 flex justify-center">
        <div className="w-1 h-1.5 bg-primary rounded-full mt-1 animate-scroll" />
      </div>
    </div>
  );
}
