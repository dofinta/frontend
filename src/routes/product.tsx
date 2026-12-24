import { createFileRoute } from "@tanstack/react-router";
import platformImage from "../assets/Platform.png";
import { Header } from "@/components/common/Header";
import { Footer } from "@/components/common/Footer";
import { DofintaTechnicalProfilePage } from "@/components/product/DofintaTechnicalProfilePage";

export const Route = createFileRoute("/product")({
  head: () => ({
    meta: [
      { title: "Product — Dofinta" },
      {
        name: "description",
        content:
          "Explore Dofinta's NVIDIA-accelerated workforce skills and talent intelligence platform.",
      },
      { property: "og:title", content: "Product — Dofinta" },
      {
        property: "og:description",
        content:
          "Explore Dofinta's NVIDIA-accelerated workforce skills and talent intelligence platform.",
      },
      { property: "og:url", content: "https://dofinta.net/product" },
      { property: "og:image", content: `https://dofinta.net${platformImage}` },
      { property: "og:image:alt", content: "Dofinta workforce skills platform" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Product — Dofinta" },
      {
        name: "twitter:description",
        content:
          "Explore Dofinta's NVIDIA-accelerated workforce skills and talent intelligence platform.",
      },
      { name: "twitter:image", content: `https://dofinta.net${platformImage}` },
      { name: "twitter:image:alt", content: "Dofinta workforce skills platform" },
    ],
    links: [{ rel: "canonical", href: "https://dofinta.net/product" }],
  }),
  component: Product,
});

function Product() {
  return (
    <>
      <Header />
      <main className="pt-16">
        <DofintaTechnicalProfilePage />
      </main>
      <Footer />
    </>
  );
}
