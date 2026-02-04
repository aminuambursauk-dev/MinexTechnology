import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { About } from './components/About';
import { FAQ } from './components/FAQ';
import { Comparison } from './components/Comparison';
import { CTA } from './components/CTA';
import { Testimonials } from './components/Testimonials';
import { Footer } from './components/Footer';
import { Modal } from './components/Modal';
import { ContactForm } from './components/ContactForm';

const App: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-[#071426] overflow-x-hidden selection:bg-brand-2/30">
      <Navbar onCtaClick={openModal} />

      <main>
        <Hero onCtaClick={openModal} />
        <Services />
        <About />
        <Testimonials />
        <Comparison />
        <FAQ />
        <CTA onCtaClick={openModal} />
      </main>

      <Footer />

      <Modal isOpen={isModalOpen} onClose={closeModal} title="Request a Proposal">
        <ContactForm onCancel={closeModal} />
      </Modal>
    </div>
  );
};

export default App;