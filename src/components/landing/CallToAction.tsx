import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function CallToAction() {
  return (
    <section className="py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="relative overflow-hidden rounded-[2rem] bg-gradient-ink px-8 py-16 text-center shadow-card sm:px-16">
          <div className="pointer-events-none absolute -top-24 -right-24 size-80 rounded-full bg-info/25 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -left-24 size-80 rounded-full bg-primary-glow/30 blur-3xl" />
          <div className="relative">
            <h2 className="mx-auto max-w-2xl text-3xl font-bold leading-tight text-ink-foreground sm:text-4xl">
              Stop guessing your next step. Start piloting it.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-ink-muted">
              Student, counsellor and admin accounts are on the way. Meanwhile, explore the paths and resources that
              CareerPilot will guide you through.
            </p>
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <Button asChild variant="inverse" size="xl">
                <a href="#careers">
                  Browse career paths <ArrowRight />
                </a>
              </Button>
              <Button asChild variant="inverse-outline" size="xl">
                <a href="#resources">Free learning resources</a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
