import { NAV_LINKS, RESOURCES } from "@/lib/landing-content";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="bg-ink text-ink-foreground">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:grid-cols-[1.4fr_1fr_1fr] lg:px-8">
        <div>
          <Logo inverse />
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink-muted">
            AI-assisted career development and guidance for Indian students, fresh graduates and job seekers.
          </p>
          <p className="mt-6 max-w-sm text-xs leading-relaxed text-ink-muted/80">
            AI feedback and resume scores are practice guidance only — they don't represent any employer's real
            screening or hiring decision.
          </p>
        </div>
        <div>
          <h3 className="text-sm font-bold text-ink-foreground">Explore</h3>
          <ul className="mt-4 space-y-2.5">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="text-sm text-ink-muted transition-colors hover:text-ink-foreground">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-sm font-bold text-ink-foreground">Learn for free</h3>
          <ul className="mt-4 space-y-2.5">
            {RESOURCES.slice(0, 4).map((r) => (
              <li key={r.name}>
                <a
                  href={r.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-ink-muted transition-colors hover:text-ink-foreground"
                >
                  {r.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-ink-foreground/10">
        <p className="mx-auto max-w-7xl px-5 py-6 text-xs text-ink-muted lg:px-8">
          © {new Date().getFullYear()} CareerPilot. Made for learners across India.
        </p>
      </div>
    </footer>
  );
}
