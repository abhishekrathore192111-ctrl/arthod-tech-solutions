import React, { useState } from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Contact from './pages/Contact';
import ConsultationModal from './components/ConsultationModal';
import WhatsAppButton from './components/WhatsAppButton';

// ScrollToTop component to reset scroll position on route change
const ScrollToTop = () => {
  const { pathname } = React.useMemo(() => window.location, []);
  
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

const App: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  return (
    <Router>
      <div className="flex flex-col min-h-screen font-sans text-black">
        <ScrollToTop />
        <Header onOpenConsultation={openModal} />
        
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home onOpenConsultation={openModal} />} />
            <Route path="/about" element={<About onOpenConsultation={openModal} />} />
            <Route path="/services" element={<Services onOpenConsultation={openModal} />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>

        <Footer />
        <WhatsAppButton />
        <ConsultationModal isOpen={isModalOpen} onClose={closeModal} />
      </div>
    </Router>
  );
};

export default App;