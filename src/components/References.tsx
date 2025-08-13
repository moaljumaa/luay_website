// src/components/References.tsx
import React from 'react';

const References = () => {
  const references = [
    {
      image: "/assets/6.jpg",
      title: "Hausverwaltung Charlottenburg",
      description: "Regelmäßige Treppenhaus-Reinigung"
    },
    {
      image: "/assets/7.jpg", 
      title: "Anwaltskanzlei Berlin Mitte",
      description: "Wöchentliche Büroreinigung"
    },
    {
      image: "/assets/8.jpg",
      title: "Bürogebäude Prenzlauer Berg",
      description: "Fassaden- und Fensterreinigung"
    }
  ];

  return (
    <section id="referenzen" className="py-20 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Unsere Referenzen
          </h2>
          <p className="text-lg text-gray-600">
            Über 200 zufriedene Kunden in ganz Berlin vertrauen auf unsere Dienste
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {references.map((reference, index) => (
            <div key={index} className="bg-white rounded-lg overflow-hidden shadow-sm border border-gray-200 hover:shadow-lg transition-shadow">
              <img 
                src={reference.image} 
                alt={reference.title}
                className="w-full h-64 object-cover"
              />
              <div className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {reference.title}
                </h3>
                <p className="text-gray-600 text-sm">
                  {reference.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
            Alle Referenzen ansehen
          </button>
        </div>
      </div>
    </section>
  );
};

export default References;