"use client";

import { useState } from "react";
import { CustomCursor } from "@/components/CustomCursor";
import { Preloader } from "@/components/Preloader";
import { SmoothScroll } from "@/components/SmoothScroll";
import { LiquidNavbar } from "@/components/LiquidNavbar";
import { HeroSection } from "@/components/HeroSection";
import { TrustAndStatement } from "@/components/TrustAndStatement";
import { ServicesStack } from "@/components/ServicesStack";
import { PortfolioShowcase } from "@/components/PortfolioShowcase";
import { ProcessAndImpact } from "@/components/ProcessAndImpact";
import { ConversionAndFooter } from "@/components/ConversionAndFooter";
import { ProjectInquiryModal } from "@/components/ProjectInquiryModal";

export default function HomePage() {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalTopic, setModalTopic] = useState<string | undefined>(undefined);

  const openInquiryModal = (topic?: string) => {
    setModalTopic(topic);
    setModalOpen(true);
  };

  return (
    <div className="theme-page-bg relative min-h-screen bg-[#07080b] text-[#efebda] transition-colors duration-300">
      <SmoothScroll />
      <CustomCursor />
      <Preloader />
      <LiquidNavbar onStartProject={() => openInquiryModal()} />

      <main>
        <HeroSection onStartProject={() => openInquiryModal()} />
        <TrustAndStatement />
        <ServicesStack onStartProject={openInquiryModal} />
        <PortfolioShowcase onStartProject={openInquiryModal} />
        <ProcessAndImpact />
        <ConversionAndFooter onStartProject={() => openInquiryModal()} />
      </main>

      <ProjectInquiryModal
        open={modalOpen}
        initialTopic={modalTopic}
        onClose={() => setModalOpen(false)}
      />
    </div>
  );
}
