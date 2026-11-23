import { Link } from "@tanstack/react-router";
import { Compass } from "lucide-react";
import { cn } from "@/lib/utils";

export function Logo({ inverse = false }: { inverse?: boolean }) {
  return (
    <Link to="/" hash="top" className="flex items-center gap-2.5" aria-label="CareerPilot home">
      <span className="grid size-9 place-items-center rounded-xl bg-gradient-primary text-primary-foreground shadow-glow">
        <Compass className="size-5" strokeWidth={2.25} />
      </span>
      <span
        className={cn(
          "font-display text-xl font-bold tracking-tight",
          inverse ? "text-ink-foreground" : "text-foreground",
        )}
      >
        Career<span className={inverse ? "text-ink-muted" : "text-primary"}>Pilot</span>
      </span>
    </Link>
  );
}
