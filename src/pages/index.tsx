// src/pages/index.tsx
import React from 'react';
import Navigation from '../components/Navigation';
import Hero from '../components/Hero';
import Services from '../components/Services';
import WhyChooseUs from '../components/WhyChooseUs';
import ObjectTypes from '../components/ObjectTypes';
import Contact from '../components/Contact';
import Footer from '../components/Footer';
import CookieBanner from '../components/CookieBanner';

const HomePage = () => {
  return (
    <div className="min-h-screen bg-white text-gray-900">
      <CookieBanner />
      <Navigation />
      <Hero />
      <Services />
      <WhyChooseUs />
      <ObjectTypes />
      <Contact />
      <Footer />
    </div>
  );
};

export default HomePage;