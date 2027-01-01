/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { MessageSquare } from 'lucide-react';
import { NavbarAndHero } from './components/NavbarAndHero';
import { WhyUsSection } from './components/WhyUsSection';
import { WorkStagesSection } from './components/WorkStagesSection';
import { ServicesSection } from './components/ServicesSection';
import { FaqSection } from './components/FaqSection';
import { ContactFooterSection } from './components/ContactFooterSection';
import { ConsultationModal } from './components/ConsultationModal';

export default function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState('');

  const handleOpenModal = (serviceName?: string) => {
    setSelectedService(serviceName ?? '');
    setModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#070707] text-white font-ornament-sans">
      <main>
        <NavbarAndHero onOpenModal={handleOpenModal} />
        <WhyUsSection onOpenModal={handleOpenModal} />
        <WorkStagesSection />
        <ServicesSection onOpenModal={handleOpenModal} />
        <FaqSection />
      </main>

      <ContactFooterSection onOpenModal={handleOpenModal} />

      {/* Floating Golden Chat Button (visible on scroll / bottom-right, matches screenshot) */}
      <button
        type="button"
        onClick={() => handleOpenModal()}
        aria-label="Связаться с нами"
        className="fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full bg-[#E4AA20] hover:bg-[#f0b933] text-white shadow-xl flex items-center justify-center transition-transform duration-200 hover:scale-105 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
      >
        <MessageSquare className="w-6 h-6 fill-white/15 stroke-[2]" />
      </button>

      <ConsultationModal
        isOpen={modalOpen}
        initialService={selectedService}
        onClose={() => setModalOpen(false)}
      />
    </div>
  );
}
