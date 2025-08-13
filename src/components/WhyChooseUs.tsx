// src/components/WhyChooseUs.tsx
import React from 'react';
import { FiAward, FiPhone, FiUsers, FiShield } from 'react-icons/fi';

const WhyChooseUs = () => {
  const benefits = [
    {
      icon: <FiAward className="w-5 h-5" />,
      title: "Berliner Traditionsbetrieb",
      description: "Seit über 15 Jahren verwurzelt in Berlin"
    },
    {
      icon: <FiPhone className="w-5 h-5" />,
      title: "Persönlicher Ansprechpartner", 
      description: "Direkter Kontakt, keine Callcenter"
    },
    {
      icon: <FiUsers className="w-5 h-5" />,
      title: "Festangestellte Mitarbeiter",
      description: "Geschultes Personal, keine Leiharbeiter"
    },
    {
      icon: <FiShield className="w-5 h-5" />,
      title: "Vollversichert",
      description: "Betriebshaftpflicht bis 2 Mio. Euro"
    }
  ];

  return (
    <section id="ueber-uns" className="py-20 px-4 sm:px-6 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Warum ReinigungsProfi Berlin?
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Wir verstehen, worauf es bei der gewerblichen Reinigung ankommt. 
            Verlässlichkeit, Qualität und ein persönlicher Service stehen bei uns an erster Stelle.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {benefits.map((benefit, index) => (
            <div key={index} className="text-center">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                {benefit.icon}
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                {benefit.title}
              </h3>
              <p className="text-gray-600">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>

        {/* Company Story Section */}
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Ein Berliner Unternehmen mit Tradition
            </h3>
            <p className="text-gray-600 mb-6">
              Als familiengeführtes Unternehmen sind wir seit 2009 fester Bestandteil der Berliner Wirtschaft. 
              Unsere Mitarbeiter kennen die Stadt und verstehen die besonderen Anforderungen von Hausverwaltungen und Unternehmen.
            </p>
            <div className="grid grid-cols-3 gap-6 text-center">
              <div>
                <div className="text-3xl font-bold text-blue-600 mb-1">15+</div>
                <div className="text-sm text-gray-600">Jahre Erfahrung</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-blue-600 mb-1">200+</div>
                <div className="text-sm text-gray-600">Zufriedene Kunden</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-blue-600 mb-1">12</div>
                <div className="text-sm text-gray-600">Bezirke abgedeckt</div>
              </div>
            </div>
          </div>
          
          <div>
            <img 
              src="/assets/5.jpg" 
              alt="Das Team von ReinigungsProfi Berlin bei der Arbeit"
              className="w-full h-80 object-cover rounded-lg shadow-lg"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;