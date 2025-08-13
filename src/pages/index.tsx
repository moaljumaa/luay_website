import React, { useState } from 'react';
import { FiPhone, FiMail, FiMapPin, FiCheck, FiArrowRight, FiUsers, FiClock, FiShield, FiAward, FiX } from 'react-icons/fi';
import { FaRegBuilding } from "react-icons/fa";

const CleaningServiceLanding = () => {
  const [activeService, setActiveService] = useState(null);
  const [showCookieBanner, setShowCookieBanner] = useState(true);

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
      imagePlaceholder: "Sauberes Treppenhaus in Berliner Altbau"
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
      imagePlaceholder: "Modernes sauberes Büro in Berlin"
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
      imagePlaceholder: "Glasfassade wird professionell gereinigt"
    }
  ];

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
    <div className="min-h-screen bg-white text-gray-900">
      {/* Cookie Banner */}
      {showCookieBanner && (
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg z-50 p-4">
          <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex-1">
              <p className="text-sm text-gray-700">
                Diese Website verwendet Cookies für eine bessere Nutzererfahrung. 
                <strong className="text-gray-900"> Hosting in Deutschland</strong> • 
                <strong className="text-gray-900"> DSGVO-konform</strong> • 
                <strong className="text-gray-900"> SSL-verschlüsselt</strong>
              </p>
            </div>
            <div className="flex gap-3">
              <button 
                onClick={() => setShowCookieBanner(false)}
                className="px-4 py-2 bg-blue-600 text-white text-sm rounded hover:bg-blue-700 transition-colors"
              >
                Akzeptieren
              </button>
              <button 
                onClick={() => setShowCookieBanner(false)}
                className="p-2 text-gray-500 hover:text-gray-700"
              >
                <FiX className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Navigation */}
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <div className="text-xl font-semibold text-gray-900">
                ReinigungsProfi Berlin
              </div>
              <div className="ml-3 text-sm text-blue-600 font-medium">
                Seit 2009
              </div>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <a href="#leistungen" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">
                Leistungen
              </a>
              <a href="#ueber-uns" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">
                Über uns
              </a>
              <a href="#referenzen" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">
                Referenzen
              </a>
              <a href="#kontakt" className="px-4 py-2 bg-blue-600 text-white text-sm rounded hover:bg-blue-700 transition-colors">
                Kontakt aufnehmen
              </a>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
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

            {/* Hero Image Placeholder */}
            <div className="relative">
              <div className="bg-gray-200 rounded-lg h-96 flex items-center justify-center">
                <div className="text-center text-gray-500">
                  <FiBuilding className="w-16 h-16 mx-auto mb-4 text-gray-400" />
                  <p className="text-lg font-medium">Professionelle Reinigung</p>
                  <p className="text-sm">Sauberes Berliner Bürogebäude</p>
                </div>
              </div>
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

      {/* Services Section */}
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
                {/* Service Image Placeholder */}
                <div className="bg-gray-100 rounded-lg h-48 flex items-center justify-center mb-6">
                  <div className="text-center text-gray-500">
                    {service.icon}
                    <p className="text-sm mt-2">{service.imagePlaceholder}</p>
                  </div>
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

      {/* Why Choose Us */}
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

          {/* Company Image Placeholder */}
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
            
            <div className="bg-gray-200 rounded-lg h-80 flex items-center justify-center">
              <div className="text-center text-gray-500">
                <FiUsers className="w-16 h-16 mx-auto mb-4 text-gray-400" />
                <p className="text-lg font-medium">Unser Team</p>
                <p className="text-sm">Erfahrene Reinigungskräfte bei der Arbeit</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* References Section */}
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
            {/* Reference Images Placeholders */}
            {[
              "Hausverwaltung Charlottenburg - Treppenhaus",
              "Anwaltskanzlei Mitte - Büroräume", 
              "Bürogebäude Prenzlauer Berg - Fassade"
            ].map((reference, index) => (
              <div key={index} className="bg-gray-100 rounded-lg h-64 flex items-center justify-center">
                <div className="text-center text-gray-500">
                  <FiBuilding className="w-12 h-12 mx-auto mb-3 text-gray-400" />
                  <p className="text-sm font-medium">{reference}</p>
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

      {/* Contact Section */}
      <section id="kontakt" className="py-20 px-4 sm:px-6 bg-blue-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Lassen Sie uns sprechen
            </h2>
            <p className="text-lg text-gray-600">
              Kostenlose Beratung und unverbindliches Angebot für Ihr Objekt. 
              Wir melden uns binnen 24 Stunden zurück.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-16">
            {/* Contact Info */}
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-8">
                Ihr direkter Draht zu uns
              </h3>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                    <FiPhone className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">Telefon</h4>
                    <p className="text-lg text-gray-700 font-medium">030 / 123 456 789</p>
                    <p className="text-sm text-gray-600">Mo-Fr 7:00-18:00 Uhr</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                    <FiMail className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">E-Mail</h4>
                    <p className="text-lg text-gray-700">info@reinigungsprofi-berlin.de</p>
                    <p className="text-sm text-gray-600">Antwort binnen 24h garantiert</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                    <FiMapPin className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">Einsatzgebiet</h4>
                    <p className="text-lg text-gray-700">Ganz Berlin und Umland</p>
                    <p className="text-sm text-gray-600">Alle 12 Bezirke abgedeckt</p>
                  </div>
                </div>
              </div>

              {/* Certifications */}
              <div className="mt-12 p-6 bg-white rounded-lg border border-gray-200">
                <h4 className="font-semibold text-gray-900 mb-4">Unsere Zertifizierungen</h4>
                <div className="grid grid-cols-2 gap-4 text-sm text-gray-600">
                  <div className="flex items-center gap-2">
                    <FiShield className="w-4 h-4 text-green-600" />
                    <span>Betriebshaftpflicht 2 Mio. €</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <FiShield className="w-4 h-4 text-green-600" />
                    <span>DSGVO-konforme Datenverarbeitung</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <FiShield className="w-4 h-4 text-green-600" />
                    <span>Gewerbe-Anmeldung Berlin</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <FiShield className="w-4 h-4 text-green-600" />
                    <span>Hosting in Deutschland</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-white rounded-lg p-8 shadow-sm border border-gray-200">
              <h3 className="text-xl font-semibold text-gray-900 mb-6">
                Kostenloses Angebot anfordern
              </h3>
              
              <div className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <input 
                    type="text" 
                    placeholder="Vor- und Nachname"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 transition-colors"
                  />
                  <input 
                    type="text" 
                    placeholder="Unternehmen"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 transition-colors"
                  />
                </div>
                
                <div className="grid md:grid-cols-2 gap-4">
                  <input 
                    type="email" 
                    placeholder="E-Mail Adresse"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 transition-colors"
                  />
                  <input 
                    type="tel" 
                    placeholder="Telefonnummer"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 transition-colors"
                  />
                </div>

                <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 transition-colors">
                  <option value="">Art der Reinigung auswählen</option>
                  <option value="house">Hausreinigung (Treppenhäuser, Eingänge)</option>
                  <option value="office">Büroreinigung (Regelmäßige Unterhaltsreinigung)</option>
                  <option value="window">Fenster- und Glasreinigung</option>
                  <option value="special">Sonderreinigung (Grundreinigung, etc.)</option>
                </select>

                <textarea 
                  placeholder="Beschreiben Sie kurz Ihre Anforderungen (Objekt, Größe, gewünschte Termine...)"
                  rows={4}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 transition-colors resize-none"
                ></textarea>

                <div className="flex items-start gap-3">
                  <input type="checkbox" id="privacy" className="mt-1" />
                  <label htmlFor="privacy" className="text-sm text-gray-600">
                    Ich stimme der Verarbeitung meiner Daten gemäß der <a href="#" className="text-blue-600 hover:underline">Datenschutzerklärung</a> zu.
                  </label>
                </div>

                <button 
                  onClick={() => alert('Vielen Dank für Ihre Anfrage! Wir melden uns binnen 24 Stunden bei Ihnen.')}
                  className="w-full px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Angebot anfordern
                </button>
              </div>

              <p className="text-sm text-gray-600 mt-4 text-center">
                Kostenlos & unverbindlich • Antwort binnen 24 Stunden
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 sm:px-6 bg-gray-900 text-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-lg font-semibold mb-4">ReinigungsProfi Berlin</h3>
              <p className="text-gray-300 text-sm mb-4">
                Ihr zuverlässiger Partner für gewerbliche Reinigung in Berlin seit 2009.
              </p>
              <div className="text-sm text-gray-400">
                <p>Gewerbe-Nr: HRB 123456</p>
                <p>USt-IdNr: DE123456789</p>
              </div>
            </div>
            
            <div>
              <h4 className="font-medium mb-4">Leistungen</h4>
              <ul className="space-y-2 text-sm text-gray-300">
                <li><a href="#" className="hover:text-white">Hausreinigung</a></li>
                <li><a href="#" className="hover:text-white">Büroreinigung</a></li>
                <li><a href="#" className="hover:text-white">Fensterreinigung</a></li>
                <li><a href="#" className="hover:text-white">Sonderreinigung</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-medium mb-4">Service</h4>
              <ul className="space-y-2 text-sm text-gray-300">
                <li><a href="#" className="hover:text-white">Kostenlose Beratung</a></li>
                <li><a href="#" className="hover:text-white">Referenzen</a></li>
                <li><a href="#" className="hover:text-white">Karriere</a></li>
                <li><a href="#" className="hover:text-white">Notfallreinigung</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-medium mb-4">Rechtliches</h4>
              <ul className="space-y-2 text-sm text-gray-300">
                <li><a href="#" className="hover:text-white">Impressum</a></li>
                <li><a href="#" className="hover:text-white">Datenschutz</a></li>
                <li><a href="#" className="hover:text-white">AGB</a></li>
                <li><a href="#" className="hover:text-white">Cookie-Einstellungen</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-400">
            <p>© 2024 ReinigungsProfi Berlin. Alle Rechte vorbehalten. • Website gehostet in Deutschland</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default CleaningServiceLanding;