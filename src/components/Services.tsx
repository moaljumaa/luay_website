// src/components/Services.tsx
import React, { useState } from 'react';
import {  FiUsers, FiClock, FiCheck } from 'react-icons/fi';
import { FaRegBuilding } from "react-icons/fa";


const Services = () => {
  const [activeService, setActiveService] = useState(null);

  const services = [
    {
      icon: <FaRegBuilding className="w-6 h-6" />,
      title: "Hausreinigung",
      subtitle: "Treppenhäuser, Eingänge, Gemeinschaftsbereiche",
      description: "Speziell für Hausverwaltungen und Eigentümergemeinschaften",
      features: [
        "Wöchentliche Treppenhaus-Reinigung",
        "Eingangsbereiche und Foyers", 
        "Tiefgaragen und Kelleraufgänge",
        "Gemeinschaftsräume und Waschküchen",
        "Flexible Terminplanung"
      ],
      image: "/assets/12.jpg",
      imageAlt: "Sauberes Treppenhaus in Berliner Wohngebäude"
    },
    {
      icon: <FiUsers className="w-6 h-6" />,
      title: "Büroreinigung",
      subtitle: "Regelmäßige Unterhaltsreinigung nach Ihrem Zeitplan",
      description: "Für Unternehmen aller Größen - von der Praxis bis zum Großraumbüro",
      features: [
        "Arbeitsplätze und Besprechungsräume",
        "Küchen und Pausenräume",
        "Sanitäranlagen und WCs",
        "Früh-, Spät- oder Wochenend-Service",
        "Diskrete Arbeitsweise"
      ],
      image: "/assets/3.jpg",
      imageAlt: "Modernes sauberes Büro in Berlin"
    },
    {
      icon: <FiClock className="w-6 h-6" />,
      title: "Glas- & Fensterreinigung",
      subtitle: "Streifenfreie Sauberkeit für den perfekten Durchblick", 
      description: "Professionelle Ausstattung für Fassaden bis zum 3. Obergeschoss",
      features: [
        "Fassadenreinigung bis 3. OG",
        "Schaufenster und Eingangstüren",
        "Wintergärten und Glasdächer",
        "Regelmäßige Wartungsintervalle",
        "Rahmenreinigung inklusive"
      ],
      image: "/assets/10.jpg",
      imageAlt: "Professionelle Fensterreinigung an Berliner Bürogebäude"
    }
  ];

  return (
    <section id="leistungen" className="py-20 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Unsere Leistungen
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Spezialisiert auf gewerbliche Reinigung und Hausverwaltungen. 
            Jeder Auftrag wird mit der gleichen Sorgfalt behandelt.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div 
              key={index}
              className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow cursor-pointer"
              onMouseEnter={() => setActiveService(index)}
              onMouseLeave={() => setActiveService(null)}
            >
              {/* Service Image */}
              <div className="mb-6">
                <img 
                  src={service.image} 
                  alt={service.imageAlt}
                  className="w-full h-48 object-cover rounded-lg"
                />
              </div>

              <div className="flex items-start gap-3 mb-4">
                <div className="p-2 bg-blue-100 rounded-lg">
                  {service.icon}
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    {service.title}
                  </h3>
                  <p className="text-blue-600 font-medium text-sm mb-2">
                    {service.subtitle}
                  </p>
                  <p className="text-gray-600 text-sm">
                    {service.description}
                  </p>
                </div>
              </div>

              {activeService === index && (
                <div className="mt-4 pt-4 border-t border-gray-100">
                  <h4 className="font-medium text-gray-900 mb-3">Unsere Leistungen:</h4>
                  <div className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center gap-2">
                        <FiCheck className="w-4 h-4 text-green-600 flex-shrink-0" />
                        <span className="text-sm text-gray-600">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;