// src/components/Hero.tsx
import React from 'react';
import { FiArrowRight, FiCheck } from 'react-icons/fi';

const Hero = () => {
  return (
    <section className="container-section bg-gradient-hero">
      <div className="container-main">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-heading-1 mb-6">
              Gebäude Reinigung Berlin - Professionell & Zuverlässig
            </h1>
            
            <p className="text-body-lg mb-8">
              Kennen Sie das? Reinigungsfirmen in Berlin, die schwer erreichbar sind, unflexibel arbeiten und "das haben wir schon immer so gemacht" sagen? 
              <strong className="text-accent"> Wir machen Gebäude Reinigung in Berlin anders.</strong>
            </p>
            
            <div className="space-y-4 mb-10">
              <div className="trust-indicator">
                <FiCheck className="w-4 h-4 text-success" />
                <span>Moderne Kommunikation per WhatsApp & E-Mail</span>
              </div>
              <div className="trust-indicator">
                <FiCheck className="w-4 h-4 text-success" />
                <span>Transparente Preise für Gebäude Reinigung Berlin</span>
              </div>
              <div className="trust-indicator">
                <FiCheck className="w-4 h-4 text-success" />
                <span>Persönlicher Service in ganz Berlin</span>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="btn-primary flex items-center justify-center gap-2">
                Kostenloses Angebot für Gebäude Reinigung
                <FiArrowRight className="w-4 h-4" />
              </button>
              <a href="tel:+4915566456882" className="btn-secondary">
                015566456882
              </a>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative">
            <img 
              src="/assets/1.jpg" 
              alt="Professionelle Gebäude Reinigung Berlin - ReinigungsProfi Berlin"
              className="rounded-lg w-full h-96 object-cover shadow-lg"
              loading="eager"
              width="600"
              height="400"
            />
            <div className="absolute -bottom-6 -right-6 bg-section-primary p-4 rounded-lg shadow-lg">
              <div className="text-center">
                <div className="text-2xl font-bold text-accent">100%</div>
                <div className="text-body-sm">Zufriedenheit</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;