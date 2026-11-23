import { ArrowRight, CalendarCheck2, CheckCircle2, Sparkles, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";

const MATCHES = [
  { role: "Data Analyst", fit: 86 },
  { role: "Python Developer", fit: 74 },
  { role: "UI/UX Designer", fit: 61 },
];

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-gradient-lavender pt-32 pb-20 lg:pt-40 lg:pb-28">
      <div className="pointer-events-none absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]" />
      <div className="pointer-events-none absolute -top-40 right-[-10%] size-[520px] rounded-full bg-primary-glow/20 blur-3xl" />
      <div className="pointer-events-none absolute top-40 left-[-12%] size-[420px] rounded-full bg-info/15 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 lg:grid-cols-[1.05fr_1fr] lg:px-8">
        <div className="animate-fade-up">
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/15 bg-card/70 px-3.5 py-1.5 text-xs font-semibold text-secondary-foreground shadow-soft backdrop-blur">
            <Sparkles className="size-3.5 text-primary" />
            Built for Indian students, graduates & job seekers
          </span>
          <h1 className="mt-6 text-4xl font-extrabold leading-[1.05] text-foreground sm:text-5xl lg:text-6xl">
            Your career, with a <span className="text-gradient whitespace-nowrap">co‑pilot</span> that knows where you stand.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
            CareerPilot turns your degree, skills and interests into clear career matches, a step-by-step
            roadmap, interview practice and real counsellor support — so you always know the next move.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Button asChild variant="hero" size="xl">
              <a href="#careers">
                Explore career paths <ArrowRight />
              </a>
            </Button>
            <Button asChild variant="outline" size="xl" className="bg-card/70">
              <a href="#how-it-works">See how it works</a>
            </Button>
          </div>
          <dl className="mt-12 grid max-w-md grid-cols-3 gap-6">
            {[
              ["8", "career roadmaps"],
              ["8", "assessment areas"],
              ["3", "rounds of mock interviews"],
            ].map(([n, l]) => (
              <div key={l}>
                <dt className="font-display text-3xl font-bold text-primary">{n}</dt>
                <dd className="mt-1 text-xs font-medium leading-snug text-muted-foreground">{l}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative mb-10 animate-fade-up [animation-delay:150ms] lg:mb-0">
          <div className="rounded-3xl border border-border bg-card p-6 shadow-card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Career match preview
                </p>
                <p className="mt-1 font-display text-lg font-bold text-foreground">Top fits for your profile</p>
              </div>
              <span className="rounded-full bg-info-soft px-2.5 py-1 text-[11px] font-semibold text-info">
                Example
              </span>
            </div>
            <ul className="mt-6 space-y-4">
              {MATCHES.map((m) => (
                <li key={m.role}>
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-semibold text-foreground">{m.role}</span>
                    <span className="font-semibold text-primary">{m.fit}% fit</span>
                  </div>
                  <div className="mt-2 h-2 overflow-hidden rounded-full bg-secondary">
                    <div className="h-full rounded-full bg-gradient-primary" style={{ width: `${m.fit}%` }} />
                  </div>
                </li>
              ))}
            </ul>
            <div className="mt-6 rounded-2xl bg-lavender p-4">
              <p className="text-xs font-semibold text-secondary-foreground">Why Data Analyst?</p>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                Strong SQL and Excel, interest in business problems. Gap: Python & dashboards.
              </p>
            </div>
          </div>

          <div className="absolute -bottom-16 -left-6 hidden w-60 animate-float rounded-2xl border border-border bg-card p-4 shadow-card sm:block">
            <div className="flex items-center gap-3">
              <span className="grid size-9 place-items-center rounded-xl bg-success-soft text-success">
                <TrendingUp className="size-4" />
              </span>
              <div>
                <p className="text-xs text-muted-foreground">Roadmap progress</p>
                <p className="font-display text-base font-bold text-foreground">Stage 3 of 5</p>
              </div>
            </div>
            <div className="mt-3 flex gap-1.5">
              {[1, 2, 3, 4, 5].map((s) => (
                <span key={s} className={s <= 3 ? "h-1.5 flex-1 rounded-full bg-success" : "h-1.5 flex-1 rounded-full bg-secondary"} />
              ))}
            </div>
          </div>

          <div className="absolute -top-6 -right-4 hidden w-56 animate-float rounded-2xl border border-border bg-card p-4 shadow-card [animation-delay:1.5s] sm:block">
            <div className="flex items-start gap-3">
              <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-info-soft text-info">
                <CalendarCheck2 className="size-4" />
              </span>
              <div>
                <p className="text-xs text-muted-foreground">Counselling session</p>
                <p className="text-sm font-semibold text-foreground">Thu, 4:30 PM</p>
                <p className="mt-1 flex items-center gap-1 text-[11px] font-medium text-success">
                  <CheckCircle2 className="size-3" /> Confirmed
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
