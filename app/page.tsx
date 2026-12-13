"use client";

import { useState } from "react";
import { AccessoriesSection } from "@/components/showcase/AccessoriesSection";
import { EditionsGridSection } from "@/components/showcase/EditionsGridSection";
import { ExplorerSection } from "@/components/showcase/ExplorerSection";
import { Footer } from "@/components/showcase/Footer";
import { HeroSection } from "@/components/showcase/HeroSection";
import { HighlightsSection } from "@/components/showcase/HighlightsSection";
import { Navbar } from "@/components/showcase/Navbar";
import { UnboxingSection } from "@/components/showcase/UnboxingSection";
import { EDITIONS, type EditionId } from "@/lib/showcase-data";

export default function HomePage() {
  const [selectedEditionId, setSelectedEditionId] = useState<EditionId>("mizu");
  const [cartCount, setCartCount] = useState(0);

  const activeEdition =
    EDITIONS.find((e) => e.id === selectedEditionId) ?? EDITIONS[0];

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#1D1D1F]">
      <Navbar
        cartCount={cartCount}
        activePrimaryHex={activeEdition.primaryHex}
      />
      <main className="flex-1 flex flex-col">
        <HeroSection />
        <HighlightsSection />
        <ExplorerSection
          selectedEditionId={selectedEditionId}
          onSelectEdition={setSelectedEditionId}
        />
        <EditionsGridSection
          selectedEditionId={selectedEditionId}
          onSelectEdition={setSelectedEditionId}
          onAddToCart={() => setCartCount((c) => c + 1)}
        />
        <AccessoriesSection onAddToCart={() => setCartCount((c) => c + 1)} />
        <UnboxingSection />
      </main>
      <Footer />
    </div>
  );
}
