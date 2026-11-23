import { Compass, Target, Users } from "lucide-react";
import { SectionHeading } from "./SectionHeading";

const PILLARS = [
  {
    icon: Compass,
    title: "Discover",
    body: "Understand which careers genuinely suit your background — not just what's trending.",
  },
  {
    icon: Target,
    title: "Prepare",
    body: "Close skill gaps with assessments, roadmaps and interview practice that adapt to you.",
  },
  {
    icon: Users,
    title: "Connect",
    body: "Talk to approved career counsellors and reach verified job openings across India.",
  },
];

export function Intro() {
  return (
    <section className="py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Career guidance, made personal"
          title="Guidance grounded in who you are, not guesswork"
          body="Too many students pick a path because a friend did. CareerPilot looks at your actual education, skills and interests, explains its reasoning, and shows you exactly what to learn next."
        />
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {PILLARS.map((p, i) => (
            <div
              key={p.title}
              className="relative rounded-3xl border border-border bg-card p-8 shadow-soft transition-shadow hover:shadow-card"
            >
              <span className="absolute top-7 right-7 font-display text-5xl font-extrabold text-lavender-deep">
                0{i + 1}
              </span>
              <span className="grid size-12 place-items-center rounded-2xl bg-secondary text-primary">
                <p.icon className="size-6" />
              </span>
              <h3 className="mt-6 text-xl font-bold text-foreground">{p.title}</h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">{p.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
