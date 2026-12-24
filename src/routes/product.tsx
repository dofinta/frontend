import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/common/Header";
import { Footer } from "@/components/common/Footer";
import { DofintaTechnicalProfilePage } from "@/components/product/DofintaTechnicalProfilePage";

export const Route = createFileRoute("/product")({
  head: () => ({
    meta: [
      { title: "Product — Dofinta" },
      { name: "description", content: "Dofinta's NVIDIA-accelerated workforce skills and talent intelligence platform architecture." },
      { property: "og:title", content: "Product — Dofinta" },
      { property: "og:description", content: "Dofinta's NVIDIA-accelerated workforce skills and talent intelligence platform architecture." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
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
