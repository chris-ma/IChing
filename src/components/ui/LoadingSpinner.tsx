import { cn } from "@/lib/utils/cn";

export function LoadingSpinner({ className, size = "md" }: { className?: string; size?: "sm" | "md" | "lg" }) {
  const sizes = { sm: "w-6 h-6", md: "w-12 h-12", lg: "w-20 h-20" };

  return (
    <div className={cn("relative flex items-center justify-center", sizes[size], className)}>
      {/* Outer ring */}
      <div className="absolute inset-0 rounded-full border-2 border-gold/20 animate-spin-slow" />
      {/* Inner yin-yang symbol */}
      <div className="text-gold animate-pulse-gold text-center leading-none" style={{ fontSize: size === "sm" ? "1rem" : size === "lg" ? "2rem" : "1.5rem" }}>
        ☯
      </div>
    </div>
  );
}

export function PageLoader({ message }: { message?: string }) {
  return (
    <div className="fixed inset-0 bg-ink/90 backdrop-blur-sm flex flex-col items-center justify-center z-50 gap-6">
      <LoadingSpinner size="lg" />
      {message && (
        <p className="text-gold/70 text-sm tracking-widest uppercase animate-pulse-gold">
          {message}
        </p>
      )}
    </div>
  );
}
