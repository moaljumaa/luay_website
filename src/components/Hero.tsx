// src/components/Hero.tsx
import React from 'react';
import { FiArrowRight, FiCheck } from 'react-icons/fi';

const Hero = () => {
  return (
    <section className="pt-16 pb-24 px-4 sm:px-6 bg-gradient-to-br from-blue-50 to-white">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6 leading-tight">
              Zuverlässige Gebäude- und Büroreinigung in Berlin
            </h1>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Seit über 15 Jahren vertrauen Hausverwaltungen und Unternehmen in Berlin auf unsere Qualität und Zuverlässigkeit. 
              Handschlagqualität trifft moderne Standards.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <button className="px-8 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center gap-2">
                Kostenloses Angebot anfordern
                <FiArrowRight className="w-4 h-4" />
              </button>
              <button className="px-8 py-3 border border-gray-300 text-gray-700 font-semibold rounded-lg hover:bg-gray-50 transition-colors">
                030 / 123 456 789
              </button>
            </div>

            {/* Trust Indicators */}
            <div className="flex flex-wrap gap-6 text-sm text-gray-600">
              <div className="flex items-center gap-2">
                <FiCheck className="w-4 h-4 text-green-600" />
                <span>Festangestellte Mitarbeiter</span>
              </div>
              <div className="flex items-center gap-2">
                <FiCheck className="w-4 h-4 text-green-600" />
                <span>Vollversichert</span>
              </div>
              <div className="flex items-center gap-2">
                <FiCheck className="w-4 h-4 text-green-600" />
                <span>Berliner Traditionsbetrieb</span>
              </div>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative">
            <img 
              src="/assets/1.jpg" 
              alt="Professionelle Gebäudereinigung in Berlin"
              className="rounded-lg w-full h-96 object-cover shadow-lg"
            />
            <div className="absolute -bottom-6 -right-6 bg-white p-4 rounded-lg shadow-lg">
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">200+</div>
                <div className="text-sm text-gray-600">Zufriedene Kunden</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;