import { useState, useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';

import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import QuoteModal from './components/QuoteModal.jsx';
import BackToTop from './components/BackToTop.jsx';

import Home from './pages/Home.jsx';
import Contact from './pages/Contact.jsx';
import ServicesPage from './pages/ServicesPage.jsx';
import About from './pages/About.jsx';
import Company from './pages/Company.jsx';
import Blog from './pages/Blog.jsx';
import BlogDetail from './pages/BlogDetail.jsx';

import Websites from './pages/services/Websites.jsx';
import CustomSoftware from './pages/services/custom-software.jsx';
import WebApplications from './pages/services/web-applications.jsx';
import MobileApplications from './pages/services/mobile-applications.jsx';

import Clothing from './pages/Business Solution For/clothing.jsx';
import RealEstate from './pages/Business Solution For/real-estate.jsx';
import BeautyServices from './pages/Business Solution For/beauty-services.jsx';

import { QuoteContext } from './context/QuoteContext.jsx';

function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1));

      if (el) {
        setTimeout(() => {
          el.scrollIntoView({
            behavior: 'smooth',
            block: 'start',
          });
        }, 50);

        return;
      }
    }

    window.scrollTo({
      top: 0,
      behavior: 'auto',
    });
  }, [pathname, hash]);

  return null;
}

export default function App() {
  const [quoteOpen, setQuoteOpen] = useState(false);

  return (
    <QuoteContext.Provider
      value={{
        openQuote: () => setQuoteOpen(true),
      }}
    >
      <ScrollManager />

      <Header />

      <main>
        <Routes>
          <Route path="/" element={<Home />} />

          <Route path="/services" element={<ServicesPage />} />

          <Route path="/services/websites" element={<Websites />} />

          <Route
            path="/services/custom-software"
            element={<CustomSoftware />}
          />

          <Route
            path="/services/web-applications"
            element={<WebApplications />}
          />

          <Route
            path="/services/mobile-applications"
            element={<MobileApplications />}
          />

          <Route
            path="/mobile-applications"
            element={<MobileApplications />}
          />

          <Route path="/clothing" element={<Clothing />} />

          <Route path="/real-estate" element={<RealEstate />} />
          <Route path="/beauty-services" element={<BeautyServices />} />

          <Route path="/about" element={<About />} />

          <Route path="/company" element={<Company />} />

          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<BlogDetail />} />

          <Route path="/contact" element={<Contact />} />

          <Route path="*" element={<Home />} />
        </Routes>
      </main>

      <Footer />

      <BackToTop />

      <QuoteModal
        open={quoteOpen}
        onClose={() => setQuoteOpen(false)}
      />
    </QuoteContext.Provider>
  );
}