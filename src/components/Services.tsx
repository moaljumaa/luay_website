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
      subtitle: "Saubere Gemeinschaftsflächen für zufriedene Mieter",
      description: "Treppenhäuser, Eingänge und Gemeinschaftsbereiche professionell gepflegt",
      features: [
        "Wöchentliche Treppenhaus-Reinigung",
        "Eingangsbereiche und Briefkastenanlagen", 
        "Tiefgaragen und Kelleraufgänge",
        "Gemeinschaftsräume und Waschküchen",
        "Flexible Terminplanung nach Ihren Wünschen"
      ],
      image: "/assets/2.jpg",
      imageAlt: "Gepflegtes Treppenhaus nach professioneller Reinigung"
    },
    {
      icon: <FiUsers className="w-6 h-6" />,
      title: "Büroreinigung",
      subtitle: "Produktive Arbeitsplätze durch perfekte Sauberkeit",
      description: "Von der Einzelpraxis bis zum Großraumbüro - diskret und zuverlässig",
      features: [
        "Arbeitsplätze und Besprechungsräume",
        "Küchen und Pausenräume gründlich gereinigt",
        "Sanitäranlagen nach Hygienestandards",
        "Früh-, Spät- oder Wochenend-Service",
        "Diskrete Arbeitsweise während Ihrer Abwesenheit"
      ],
      image: "/assets/3.jpg",
      imageAlt: "Sauberes modernes Büro nach der Reinigung"
    },
    {
      icon: <FiClock className="w-6 h-6" />,
      title: "Glas- & Fensterreinigung",
      subtitle: "Klare Sicht für einen professionellen Eindruck", 
      description: "Streifenfreie Ergebnisse mit professioneller Ausrüstung",
      features: [
        "Fassadenreinigung bis zum 3. Obergeschoss",
        "Schaufenster und Eingangstüren",
        "Wintergärten und Glasdächer",
        "Regelmäßige Wartungsintervalle planbar",
        "Rahmenreinigung selbstverständlich inklusive"
      ],
      image: "/assets/4.jpg",
      imageAlt: "Streifenfreie Fensterreinigung an Berliner Gebäude"
    }
  ];

  return (
    <section id="leistungen" className="container-section bg-section-primary">
      <div className="container-main">
        <div className="text-center mb-16">
          <h2 className="text-heading-2 mb-4">
            Unsere Leistungen
          </h2>
          <p className="text-body-lg max-w-2xl mx-auto">
            Drei Kernbereiche, ein Versprechen: Zuverlässige Sauberkeit, 
            die Ihren Alltag einfacher macht und Ihre Immobilie aufwertet.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div 
              key={index}
              className="card p-6 cursor-pointer"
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
                <div className="icon-container icon-container-md text-accent">
                  {service.icon}
                </div>
                <div className="flex-1">
                  <h3 className="text-heading-3 mb-2">
                    {service.title}
                  </h3>
                  <p className="text-accent font-medium text-sm mb-2">
                    {service.subtitle}
                  </p>
                  <p className="text-body">
                    {service.description}
                  </p>
                </div>
              </div>

              {activeService === index && (
                <div className="mt-4 pt-4 border-t border-light">
                  <h4 className="font-medium text-primary mb-3">Was wir für Sie tun:</h4>
                  <div className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center gap-2">
                        <FiCheck className="w-4 h-4 text-success flex-shrink-0" />
                        <span className="text-body-sm">{feature}</span>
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