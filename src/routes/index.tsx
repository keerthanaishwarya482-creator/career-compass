import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/landing/Navbar";
import { Hero } from "@/components/landing/Hero";
import { Intro } from "@/components/landing/Intro";
import { Features } from "@/components/landing/Features";
import { HowItWorks } from "@/components/landing/HowItWorks";
import { CareerPaths } from "@/components/landing/CareerPaths";
import { Resources } from "@/components/landing/Resources";
import { Testimonials } from "@/components/landing/Testimonials";
import { CallToAction } from "@/components/landing/CallToAction";
import { Footer } from "@/components/landing/Footer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "CareerPilot — AI Career Guidance for Indian Students" },
      {
        name: "description",
        content:
          "Discover careers that fit you, close skill gaps with roadmaps and assessments, practise interviews and book career counsellors.",
      },
      { property: "og:title", content: "CareerPilot — AI Career Guidance for Indian Students" },
      {
        property: "og:description",
        content: "AI career matches, resume feedback, learning roadmaps, mock interviews and counselling in one place.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <Hero />
        <Intro />
        <Features />
        <HowItWorks />
        <CareerPaths />
        <Resources />
        <Testimonials />
        <CallToAction />
      </main>
      <Footer />
    </div>
  );
}
