// src/components/Contact.tsx
import React from 'react';
import { FiPhone, FiMail, FiMapPin, FiShield } from 'react-icons/fi';

const Contact = () => {
  const handleSubmit = () => {
    alert('Vielen Dank für Ihre Anfrage! Wir melden uns noch heute bei Ihnen.');
  };

  return (
    <section id="kontakt" className="container-section bg-section-accent">
      <div className="container-main">
        <div className="text-center mb-16">
          <h2 className="text-heading-2 mb-4">
            Lassen Sie uns sprechen
          </h2>
          <p className="text-body-lg">
            Kostenloses Kennenlernen und unverbindliches Angebot für Ihr Objekt. 
            Wir antworten noch am gleichen Tag.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Contact Info */}
          <div>
            <h3 className="text-heading-3 mb-8">
              Ihr direkter Draht zu uns
            </h3>
            
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="icon-container icon-container-lg text-accent">
                  <FiPhone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-semibold text-primary mb-1">Telefon & WhatsApp</h4>
                      <a href="tel:015566456882" className="hover:underline">
        0155 6645 6882
      </a>
                  <p className="text-body-sm">Mo-Sa 7:00-20:00 Uhr erreichbar</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="icon-container icon-container-lg text-accent">
                  <FiMail className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-semibold text-primary mb-1">E-Mail</h4>
               <a href="mailto:juma-service@outlook.de" className="hover:underline">
        juma-service@outlook.de
      </a>
                  <p className="text-body-sm">Antwort meist binnen weniger Stunden</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="icon-container icon-container-lg text-accent">
                  <FiMapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-semibold text-primary mb-1">Einsatzgebiet</h4>
                  <p className="text-lg text-primary">Ganz Berlin</p>
                  <p className="text-body-sm">Alle Bezirke ohne Anfahrtskosten</p>
                </div>
              </div>
            </div>

            {/* Owner Info Box */}
            <div className="mt-12 p-6 card">
              <h4 className="font-semibold text-primary mb-4">Persönlicher Service</h4>
              <p className="text-body mb-4">
                Mein Name ist Luay Al Jumaa und ich bin Ihr direkter Ansprechpartner. 
                Bei mir bekommen Sie ehrliche Beratung und transparente Preise - 
                ohne Umwege und ohne Verkaufsgetrickse.
              </p>
              <div className="text-body-sm text-muted">
                <p>✓ Geschäftsführer & persönlicher Ansprechpartner</p>
                <p>✓ Auch abends und am Wochenende erreichbar</p>
                <p>✓ Vor-Ort-Termine nach Ihren Wünschen</p>
              </div>
            </div>

            {/* Certifications */}
            <div className="mt-8 p-6 bg-section-secondary rounded-lg">
              <h4 className="font-semibold text-primary mb-4">Seriös & abgesichert</h4>
              <div className="grid grid-cols-2 gap-4 text-body-sm text-muted">
                <div className="flex items-center gap-2">
                  <FiShield className="w-4 h-4 text-success" />
                  <span>Betriebshaftpflicht 2 Mio. €</span>
                </div>
                <div className="flex items-center gap-2">
                  <FiShield className="w-4 h-4 text-success" />
                  <span>Gewerbeanmeldung Berlin</span>
                </div>
                <div className="flex items-center gap-2">
                  <FiShield className="w-4 h-4 text-success" />
                  <span>DSGVO-konforme Datenverarbeitung</span>
                </div>
                <div className="flex items-center gap-2">
                  <FiShield className="w-4 h-4 text-success" />
                  <span>Website gehostet in Deutschland</span>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="card p-8">
            <h3 className="text-heading-3 mb-6">
              Kostenloses Kennenlernen
            </h3>
            
            <div className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <input 
                  type="text" 
                  placeholder="Vor- und Nachname"
                  className="input-field"
                />
                <input 
                  type="text" 
                  placeholder="Unternehmen / Hausverwaltung"
                  className="input-field"
                />
              </div>
              
              <div className="grid md:grid-cols-2 gap-4">
                <input 
                  type="email" 
                  placeholder="E-Mail Adresse"
                  className="input-field"
                />
                <input 
                  type="tel" 
                  placeholder="Telefonnummer"
                  className="input-field"
                />
              </div>

              <select className="input-field">
                <option value="">Was soll gereinigt werden?</option>
                <option value="house">Hausreinigung (Treppenhäuser, Eingänge)</option>
                <option value="office">Büroreinigung (Regelmäßige Unterhaltsreinigung)</option>
                <option value="window">Fenster- und Glasreinigung</option>
                <option value="special">Sonderreinigung (Grundreinigung, etc.)</option>
                <option value="consultation">Ich bin mir noch unsicher</option>
              </select>

              <textarea 
                placeholder="Erzählen Sie uns von Ihrem Objekt: Größe, Besonderheiten, gewünschte Termine..."
                rows={4}
                className="input-field resize-none"
              ></textarea>

              <div className="p-4 bg-section-secondary rounded-lg">
                <h5 className="font-medium text-primary mb-2">Was passiert nach Ihrer Anfrage?</h5>
                <div className="text-body-sm space-y-1">
                  <p>✓ Rückruf oder E-Mail noch am gleichen Tag</p>
                  <p>✓ Kostenlose Besichtigung zu Ihrem Wunschtermin</p>
                  <p>✓ Transparentes Angebot ohne versteckte Kosten</p>
                  <p>✓ Keine Verpflichtung - Sie entscheiden in Ruhe</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <input type="checkbox" id="privacy" className="mt-1" />
                <label htmlFor="privacy" className="text-body-sm">
                  Ich stimme der Verarbeitung meiner Daten gemäß der <a href="#" className="text-accent hover:underline">Datenschutzerklärung</a> zu. 
                  Die Daten werden ausschließlich zur Bearbeitung meiner Anfrage verwendet.
                </label>
              </div>

              <button 
                onClick={handleSubmit}
                className="btn-primary w-full"
              >
                Kostenloses Kennenlernen vereinbaren
              </button>
            </div>

            <p className="text-body-sm text-center mt-4 text-muted">
              Kostenlos & unverbindlich • Antwort noch heute • Kein Spam, versprochen
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
// // src/components/Contact.tsx
// import React from 'react';
// import { FiPhone, FiMail, FiMapPin, FiShield } from 'react-icons/fi';

// const Contact = () => {
//   const handleSubmit = () => {
//     alert('Vielen Dank für Ihre Anfrage! Wir melden uns binnen 24 Stunden bei Ihnen.');
//   };

//   return (
//     <section id="kontakt" className="py-20 px-4 sm:px-6 bg-blue-50">
//       <div className="max-w-6xl mx-auto">
//         <div className="text-center mb-16">
//           <h2 className="text-3xl font-bold text-gray-900 mb-4">
//             Lassen Sie uns sprechen
//           </h2>
//           <p className="text-lg text-gray-600">
//             Kostenlose Beratung und unverbindliches Angebot für Ihr Objekt. 
//             Wir melden uns binnen 24 Stunden zurück.
//           </p>
//         </div>

//         <div className="grid lg:grid-cols-2 gap-16">
//           {/* Contact Info */}
//           <div>
//             <h3 className="text-xl font-semibold text-gray-900 mb-8">
//               Ihr direkter Draht zu uns
//             </h3>
            
//             <div className="space-y-6">
//               <div className="flex items-start gap-4">
//                 <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
//                   <FiPhone className="w-5 h-5 text-blue-600" />
//                 </div>
//                 <div>
//                   <h4 className="font-semibold text-gray-900 mb-1">Telefon</h4>
//                   <p className="text-lg text-gray-700 font-medium">0155 6645 6882</p>
//                   <p className="text-sm text-gray-600">Mo-Fr 7:00-18:00 Uhr</p>
//                 </div>
//               </div>

//               <div className="flex items-start gap-4">
//                 <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
//                   <FiMail className="w-5 h-5 text-blue-600" />
//                 </div>
//                 <div>
//                   <h4 className="font-semibold text-gray-900 mb-1">E-Mail</h4>
//                   <p className="text-lg text-gray-700">juma-service@outlook.de</p>
//                   <p className="text-sm text-gray-600">Antwort binnen 24h garantiert</p>
//                 </div>
//               </div>

//               <div className="flex items-start gap-4">
//                 <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
//                   <FiMapPin className="w-5 h-5 text-blue-600" />
//                 </div>
//                 <div>
//                   <h4 className="font-semibold text-gray-900 mb-1">Einsatzgebiet</h4>
//                   <p className="text-lg text-gray-700">Ganz Berlin und Umland</p>
//                   <p className="text-sm text-gray-600">Alle 12 Bezirke abgedeckt</p>
//                 </div>
//               </div>
//             </div>

//             {/* Certifications */}
//             <div className="mt-12 p-6 bg-white rounded-lg border border-gray-200">
//               <h4 className="font-semibold text-gray-900 mb-4">Unsere Zertifizierungen</h4>
//               <div className="grid grid-cols-2 gap-4 text-sm text-gray-600">
//                 <div className="flex items-center gap-2">
//                   <FiShield className="w-4 h-4 text-green-600" />
//                   <span>Betriebshaftpflicht 2 Mio. €</span>
//                 </div>
//                 <div className="flex items-center gap-2">
//                   <FiShield className="w-4 h-4 text-green-600" />
//                   <span>DSGVO-konforme Datenverarbeitung</span>
//                 </div>
//                 <div className="flex items-center gap-2">
//                   <FiShield className="w-4 h-4 text-green-600" />
//                   <span>Gewerbe-Anmeldung Berlin</span>
//                 </div>
//                 <div className="flex items-center gap-2">
//                   <FiShield className="w-4 h-4 text-green-600" />
//                   <span>Hosting in Deutschland</span>
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* Contact Form */}
//           <div className="bg-white rounded-lg p-8 shadow-sm border border-gray-200">
//             <h3 className="text-xl font-semibold text-gray-900 mb-6">
//               Kostenloses Angebot anfordern
//             </h3>
            
//             <div className="space-y-4">
//               <div className="grid md:grid-cols-2 gap-4">
//                 <input 
//                   type="text" 
//                   placeholder="Vor- und Nachname"
//                   className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 transition-colors"
//                 />
//                 <input 
//                   type="text" 
//                   placeholder="Unternehmen"
//                   className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 transition-colors"
//                 />
//               </div>
              
//               <div className="grid md:grid-cols-2 gap-4">
//                 <input 
//                   type="email" 
//                   placeholder="E-Mail Adresse"
//                   className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 transition-colors"
//                 />
//                 <input 
//                   type="tel" 
//                   placeholder="Telefonnummer"
//                   className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 transition-colors"
//                 />
//               </div>

//               <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 transition-colors">
//                 <option value="">Art der Reinigung auswählen</option>
//                 <option value="house">Hausreinigung (Treppenhäuser, Eingänge)</option>
//                 <option value="office">Büroreinigung (Regelmäßige Unterhaltsreinigung)</option>
//                 <option value="window">Fenster- und Glasreinigung</option>
//                 <option value="special">Sonderreinigung (Grundreinigung, etc.)</option>
//               </select>

//               <textarea 
//                 placeholder="Beschreiben Sie kurz Ihre Anforderungen (Objekt, Größe, gewünschte Termine...)"
//                 rows={4}
//                 className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 transition-colors resize-none"
//               ></textarea>

//               <div className="flex items-start gap-3">
//                 <input type="checkbox" id="privacy" className="mt-1" />
//                 <label htmlFor="privacy" className="text-sm text-gray-600">
//                   Ich stimme der Verarbeitung meiner Daten gemäß der <a href="#" className="text-blue-600 hover:underline">Datenschutzerklärung</a> zu.
//                 </label>
//               </div>

//               <button 
//                 onClick={handleSubmit}
//                 className="w-full px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors"
//               >
//                 Angebot anfordern
//               </button>
//             </div>

//             <p className="text-sm text-gray-600 mt-4 text-center">
//               Kostenlos & unverbindlich • Antwort binnen 24 Stunden
//             </p>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Contact;