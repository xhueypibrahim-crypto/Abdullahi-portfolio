import { cn } from "@/lib/utils";

export function Badge({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-gold-400/25 bg-gold-400/[0.06] px-4 py-1.5 text-xs font-medium tracking-wide text-gold-200",
        className
      )}
    >
      {children}
    </span>
  );
}
