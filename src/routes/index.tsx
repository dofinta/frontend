import { createFileRoute } from "@tanstack/react-router";
import heroImage from "../assets/Hero.png";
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
      { name: "robots", content: "index, follow" },
      { property: "og:title", content: "Dofinta — Workforce Skills & Talent Intelligence" },
      {
        property: "og:description",
        content:
          "Understand your organization's skills, identify gaps and build a stronger workforce.",
      },
      { property: "og:url", content: "https://dofinta.net/" },
      { property: "og:image", content: `https://dofinta.net${heroImage}` },
      { property: "og:image:alt", content: "Dofinta workforce skills intelligence platform" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Dofinta — Workforce Skills & Talent Intelligence" },
      {
        name: "twitter:description",
        content:
          "Understand your organization's skills, identify gaps and build a stronger workforce.",
      },
      { name: "twitter:image", content: `https://dofinta.net${heroImage}` },
      { name: "twitter:image:alt", content: "Dofinta workforce skills intelligence platform" },
    ],
    links: [{ rel: "canonical", href: "https://dofinta.net/" }],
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
