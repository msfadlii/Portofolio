import { cn } from "@/lib/utils";

type Variant = "default" | "accent" | "outline";

const styles: Record<Variant, string> = {
  default: "border-transparent bg-muted text-muted-foreground",
  accent: "border-accent/20 bg-accent/10 text-accent-text",
  outline: "border-border bg-transparent text-muted-foreground",
};

export function Badge({
  children,
  variant = "default",
  className,
}: {
  children: React.ReactNode;
  variant?: Variant;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium",
        styles[variant],
        className
      )}
    >
      {children}
    </span>
  );
}