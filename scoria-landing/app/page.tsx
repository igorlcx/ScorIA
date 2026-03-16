"use client";

import { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { Problem } from "@/components/sections/Problem";
import { Solution } from "@/components/sections/Solution";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { DemoInteractive } from "@/components/sections/DemoInteractive";
import { ROICalculator } from "@/components/sections/ROICalculator";
import { Testimonials } from "@/components/sections/Testimonials";
import { Pricing } from "@/components/sections/Pricing";
import { FAQ } from "@/components/sections/FAQ";
import { CTA } from "@/components/sections/CTA";
import { Modal } from "@/components/ui/Modal";
import { ContactForm } from "@/components/sections/ContactForm";

export default function Home() {
  const [modalOpen, setModalOpen] = useState(false);

  const openModal = () => setModalOpen(true);
  const closeModal = () => setModalOpen(false);

  return (
    <>
      <Navbar onCTAClick={openModal} />
      <main>
        <Hero onCTAClick={openModal} />
        <Problem />
        <Solution />
        <HowItWorks />
        <DemoInteractive />
        <ROICalculator onCTAClick={openModal} />
        <Testimonials />
        <Pricing onCTAClick={openModal} />
        <FAQ />
        <CTA onCTAClick={openModal} />
      </main>
      <Footer />
      <Modal
        isOpen={modalOpen}
        onClose={closeModal}
        title="Démarrer votre essai gratuit"
      >
        <ContactForm />
      </Modal>
    </>
  );
}
