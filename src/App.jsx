// App.jsx
import { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Header from "./Components/Header";
import HeroSection from "./Components/Herosection";
import AboutSection from "./Components/Aboutsection";
import FoundationsSection from "./Components/FoundationsSection";
import VisionSection from "./Components/VisionSection";
import ProductSection from "./Components/Productsection";
import FoundersSection from "./Components/FoundersSection";
import ContactSection from "./Components/Contactsection";
import Footer from "./Components/Footer";
import PrivacyPolicy from "./Components/PrivacyPolicy";
import TermsConditions from "./Components/TermsConditions";
import DeleteAccount from "./Components/DeleteAccount";

const HomePage = () => {
  useEffect(() => {
    if (window.location.hash) {
      const element = document.querySelector(window.location.hash);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    }
  }, []);

  return (
    <>
      {/* Hero Section - Added pt-24 to account for fixed header */}
      <section id="hero" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-24 md:pt-28 lg:pt-32">
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-slate-950/95 to-slate-950" />
        <HeroSection />
      </section>

      {/* About Section - Added scroll-margin-top for smooth navigation */}
      <section id="about" className="py-24 px-4 sm:px-6 lg:px-8 relative scroll-mt-24">
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-teal-950/5 to-slate-950" />
        <div className="container mx-auto relative z-10">
          <AboutSection />
        </div>
      </section>

      {/* Foundations Section */}
      <section id="foundations" className="py-24 px-4 sm:px-6 lg:px-8 relative scroll-mt-24">
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-emerald-950/5 to-slate-950" />
        <div className="container mx-auto relative z-10">
          <FoundationsSection />
        </div>
      </section>

      {/* Vision Section */}
      <section id="vision" className="py-24 px-4 sm:px-6 lg:px-8 relative scroll-mt-24">
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-teal-950/5 to-slate-950" />
        <div className="container mx-auto relative z-10">
          <VisionSection />
        </div>
      </section>

      {/* Product Section */}
      <section id="product" className="py-24 px-4 sm:px-6 lg:px-8 relative scroll-mt-24">
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-emerald-950/5 to-slate-950" />
        <div className="container mx-auto relative z-10">
          <ProductSection />
        </div>
      </section>

      {/* Founders Section */}
      <section id="founders" className="py-24 px-4 sm:px-6 lg:px-8 relative scroll-mt-24">
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-teal-950/5 to-slate-950" />
        <div className="container mx-auto relative z-10">
          <FoundersSection />
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 px-4 sm:px-6 lg:px-8 relative scroll-mt-24">
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-emerald-950/20 to-slate-950" />
        <div className="container mx-auto relative z-10">
          <ContactSection />
        </div>
      </section>
    </>
  );
};

const App = () => {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location]);

  const isLegalPage = ['/privacy', '/terms', '/delete-account'].includes(location.pathname);

  return (
    <div className="min-h-screen bg-slate-950">
      {/* Background Effects - Only show on home page */}
      {!isLegalPage && (
        <div className="fixed inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-teal-500/5 via-transparent to-emerald-500/5" />
          <div className="absolute top-0 -left-4 w-72 h-72 bg-teal-400 rounded-full mix-blend-multiply filter blur-xl opacity-10 animate-blob" />
          <div className="absolute top-0 -right-4 w-72 h-72 bg-emerald-400 rounded-full mix-blend-multiply filter blur-xl opacity-10 animate-blob animation-delay-2000" />
          <div className="absolute -bottom-8 left-20 w-72 h-72 bg-blue-400 rounded-full mix-blend-multiply filter blur-xl opacity-10 animate-blob animation-delay-4000" />
          <div className="absolute inset-0 bg-grid-pattern" />
        </div>
      )}

      <Header />

      <main className="relative">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/privacy" element={<PrivacyPolicy />} />
          <Route path="/terms" element={<TermsConditions />} />
          <Route path="/delete-account" element={<DeleteAccount />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
};

export default App;