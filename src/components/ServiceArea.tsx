// src/components/ServiceArea.tsx
import React from 'react';
import { FiMapPin, FiClock, FiTruck } from 'react-icons/fi';

const ServiceArea = () => {
  const districts = [
    { name: "Charlottenburg-Wilmersdorf", popular: true },
    { name: "Friedrichshain-Kreuzberg", popular: true },
    { name: "Lichtenberg", popular: false },
    { name: "Marzahn-Hellersdorf", popular: false },
    { name: "Mitte", popular: true },
    { name: "Neukölln", popular: true },
    { name: "Pankow", popular: true },
    { name: "Reinickendorf", popular: false },
    { name: "Spandau", popular: false },
    { name: "Steglitz-Zehlendorf", popular: false },
    { name: "Tempelhof-Schöneberg", popular: true },
    { name: "Treptow-Köpenick", popular: false }
  ];

  const serviceFeatures = [
    {
      icon: <FiMapPin className="w-6 h-6" />,
      title: "Ganz Berlin abgedeckt",
      description: "Alle 12 Bezirke ohne Aufpreis für Anfahrt"
    },
    {
      icon: <FiClock className="w-6 h-6" />,
      title: "Schnelle Anfahrtszeiten",
      description: "Maximal 45 Minuten zu jedem Berliner Standort"
    },
    {
      icon: <FiTruck className="w-6 h-6" />,
      title: "Flexible Terminplanung",
      description: "Früh, spät, oder am Wochenende - nach Ihren Wünschen"
    }
  ];

  return (
    <section id="einsatzgebiet" className="py-20 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Unser Einsatzgebiet
          </h2>
          <p className="text-lg text-gray-600">
            Zuverlässige Reinigungsdienstleistungen in ganz Berlin - 
            ohne versteckte Anfahrtskosten
          </p>
        </div>

        {/* Service Area Map Placeholder */}
        <div className="mb-16">
          <div className="bg-gradient-to-br from-blue-50 to-white rounded-lg p-8 border border-gray-200">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h3 className="text-2xl font-semibold text-gray-900 mb-6">
                  Alle Berliner Bezirke
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  {districts.map((district, index) => (
                    <div 
                      key={index}
                      className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                        district.popular 
                          ? 'bg-blue-100 text-blue-800 border border-blue-200' 
                          : 'bg-gray-100 text-gray-700 border border-gray-200'
                      }`}
                    >
                      {district.name}
                    </div>
                  ))}
                </div>
                <p className="text-sm text-gray-600 mt-4">
                  <span className="inline-block w-3 h-3 bg-blue-100 border border-blue-200 rounded mr-2"></span>
                  Besonders häufig angefragte Bezirke
                </p>
              </div>
              
              {/* Berlin Map Placeholder */}
              <div className="relative">
                <img 
                  src="/assets/6.jpg" 
                  alt="Berlin Karte - Unser Einsatzgebiet"
                  className="w-full h-80 object-cover rounded-lg shadow-sm"
                />
                <div className="absolute inset-0 bg-blue-600 bg-opacity-10 rounded-lg flex items-center justify-center">
                  <div className="bg-white px-4 py-2 rounded-lg shadow-lg">
                    <div className="flex items-center gap-2 text-blue-600">
                      <FiMapPin className="w-5 h-5" />
                      <span className="font-medium">Ganz Berlin</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Service Features */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {serviceFeatures.map((feature, index) => (
            <div key={index} className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                {feature.icon}
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-600">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* Special Areas */}
        <div className="bg-gray-50 rounded-lg p-8">
          <div className="text-center mb-8">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">
              Zusätzliche Einsatzgebiete
            </h3>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <img 
                src="/assets/7.jpg" 
                alt="Potsdam - Erweiterte Servicegebiete"
                className="w-full h-32 object-cover rounded-lg mb-4"
              />
              <h4 className="font-medium text-gray-900 mb-2">Potsdam</h4>
              <p className="text-sm text-gray-600">Auf Anfrage auch im Umland tätig</p>
            </div>
            
            <div className="text-center">
              <img 
                src="/assets/8.jpg" 
                alt="BER Flughafen - Spezialgebiete"
                className="w-full h-32 object-cover rounded-lg mb-4"
              />
              <h4 className="font-medium text-gray-900 mb-2">Flughafen BER</h4>
              <p className="text-sm text-gray-600">Auch im erweiterten Umkreis</p>
            </div>
            
            <div className="text-center">
              <img 
                src="/assets/1.jpg" 
                alt="Gewerbeparks - Spezialreinigung"
                className="w-full h-32 object-cover rounded-lg mb-4"
              />
              <h4 className="font-medium text-gray-900 mb-2">Gewerbeparks</h4>
              <p className="text-sm text-gray-600">Industriegebiete im Großraum Berlin</p>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center mt-12">
          <h3 className="text-xl font-semibold text-gray-900 mb-4">
            Ihr Standort nicht dabei?
          </h3>
          <p className="text-gray-600 mb-6">
            Sprechen Sie uns an - oft können wir auch außerhalb unserer Standardgebiete tätig werden.
          </p>
          <button className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
            Anfrage für Ihr Gebiet stellen
          </button>
        </div>
      </div>
    </section>
  );
};

export default ServiceArea;