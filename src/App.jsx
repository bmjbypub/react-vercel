import { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import './styles/common.css';

import Header from './components/Header';
import MainVisual from './components/MainVisual';
import AboutSection from './components/AboutSection';
import EsgSection from './components/EsgSection';
import BrandStory from './components/BrandStory';
import ProductSection from './components/ProductSection';
import SnsSection from './components/SnsSection';
import Footer from './components/Footer';
import FloatingPopup from './components/FloatingPopup';
import ScrollToTop from './components/ScrollToTop';

function App() {
  useEffect(() => {
    // Set --vh custom property for mobile viewport
    const setVh = () => {
      const vh = window.innerHeight * 0.01;
      document.documentElement.style.setProperty('--vh', `${vh}px`);
    };
    setVh();
    window.addEventListener('resize', setVh);

    // Initialize AOS
    AOS.init({
      duration: 750,
      once: true,
    });

    // Scale handling for display ratio
    const handleScale = () => {
      if (
        window.matchMedia('(resolution: 1.25dppx)').matches ||
        window.matchMedia('(resolution: 1.5dppx)').matches
      ) {
        document.body.classList.add('scale');
      } else {
        document.body.classList.remove('scale');
      }
    };
    handleScale();
    window.addEventListener('resize', handleScale);

    return () => {
      window.removeEventListener('resize', setVh);
      window.removeEventListener('resize', handleScale);
    };
  }, []);

  return (
    <>
      <div id="skip">
        <a href="#container">본문 바로가기</a>
      </div>
      <div className="wrap">
        <Header />
        <main id="container" className="container main">
          <MainVisual />
          <AboutSection />
          <EsgSection />
          <BrandStory />
          <ProductSection />
          <SnsSection />
        </main>
        <Footer />
        <FloatingPopup />
        <ScrollToTop />
      </div>
    </>
  );
}

export default App;
