import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/common/Header";
import { Footer } from "@/components/common/Footer";
import { Hero } from "@/components/home/Hero";
import { Overview } from "@/components/home/Overview";
import { Features } from "@/components/home/Features";
import { HowItWorks } from "@/components/home/HowItWorks";
import { Benefits, SkillsGap, Analytics, Capabilities } from "@/components/home/Insights";
import { Pricing } from "@/components/home/Pricing";
import { Testimonials } from "@/components/home/Testimonials";
import { About, Contact } from "@/components/home/AboutContact";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Dofinta — Workforce Skills & Talent Intelligence" },
      {
        name: "description",
        content:
          "Understand your organization's skills, identify gaps and build a stronger workforce.",
      },
      { property: "og:title", content: "Dofinta — Workforce Skills & Talent Intelligence" },
      {
        property: "og:description",
        content:
          "Understand your organization's skills, identify gaps and build a stronger workforce.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Overview />
        <Features />
        <HowItWorks />
        <Benefits />
        <SkillsGap />
        <Analytics />
        <Capabilities />
        <Testimonials />
        <Pricing />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
