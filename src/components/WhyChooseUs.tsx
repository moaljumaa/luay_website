// src/components/WhyChooseUs.tsx
import React from 'react';
import { FiMessageCircle, FiEye, FiHeart, FiShield } from 'react-icons/fi';

const WhyChooseUs = () => {
  const benefits = [
    {
      icon: <FiMessageCircle className="w-5 h-5" />,
      title: "Moderne Kommunikation",
      description: "WhatsApp, E-Mail, schnelle Antworten - wie Sie es gewohnt sind"
    },
    {
      icon: <FiEye className="w-5 h-5" />,
      title: "Transparente Preise", 
      description: "Keine versteckten Kosten, klare Angebote, faire Konditionen"
    },
    {
      icon: <FiHeart className="w-5 h-5" />,
      title: "Persönlicher Service",
      description: "Jeder Kunde ist wichtig - direkter Kontakt zum Inhaber"
    },
    {
      icon: <FiShield className="w-5 h-5" />,
      title: "Vollversichert & seriös",
      description: "Betriebshaftpflicht, Gewerbeanmeldung - alles korrekt"
    }
  ];

  return (
    <section id="ueber-uns" className="container-section bg-section-secondary">
      <div className="container-main">
        <div className="text-center mb-16">
          <h2 className="text-heading-2 mb-4">
            Warum ReinigungsProfi Berlin?
          </h2>
          <p className="text-body-lg max-w-2xl mx-auto">
            Wir verstehen, was moderne Unternehmen und Hausverwaltungen brauchen: 
            Zuverlässigkeit ohne Umstände, Service ohne Schnörkel.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {benefits.map((benefit, index) => (
            <div key={index} className="text-center">
              <div className="icon-container icon-container-lg text-accent mx-auto mb-4">
                {benefit.icon}
              </div>
              <h3 className="text-heading-3 mb-2">
                {benefit.title}
              </h3>
              <p className="text-body">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>

        {/* Company Story Section */}
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-heading-2 mb-4">
              Reinigung, wie sie sein sollte
            </h3>
            <p className="text-body mb-6">
              Müde von Reinigungsfirmen, die nur montags bis freitags von 9 bis 17 Uhr erreichbar sind? 
              Die bei Sonderwünschen erstmal "das geht nicht" sagen? Die undurchsichtige Preise haben?
            </p>
            <p className="text-body mb-8">
              <strong className="text-accent">Wir auch.</strong> Deshalb machen wir es anders: 
              Modern, transparent und kundenorientiert. So, wie Service im Jahr 2024 sein sollte.
            </p>
            
            <div className="grid grid-cols-3 gap-6 text-center">
              <div>
                <div className="text-3xl font-bold text-accent mb-1">100%</div>
                <div className="text-body-sm">Kundenzufriedenheit</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-accent mb-1">24h</div>
                <div className="text-body-sm">Antwortzeit</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-accent mb-1">12</div>
                <div className="text-body-sm">Bezirke abgedeckt</div>
              </div>
            </div>
          </div>
          
          <div>
            <img 
              src="/assets/5.jpg" 
              alt="Das moderne ReinigungsProfi Berlin Team bei der Arbeit"
              className="w-full h-80 object-cover rounded-lg shadow-lg"
            />
          </div>
        </div>

        {/* Process Section */}
        <div className="mt-16 bg-section-accent rounded-lg p-8">
          <div className="text-center mb-8">
            <h3 className="text-heading-2 mb-4">
              So einfach geht's
            </h3>
            <p className="text-body">
              Unkompliziert von der Anfrage bis zur regelmäßigen Reinigung
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-12 h-12 bg-accent text rounded-full flex items-center justify-center mx-auto mb-4 font-bold">
                1
              </div>
              <h4 className="font-medium text-primary mb-2">Anfrage stellen</h4>
              <p className="text-body-sm">Per WhatsApp, E-Mail oder Telefon - wie Sie möchten</p>
            </div>
            
            <div className="text-center">
              <div className="w-12 h-12 bg-accent text-blue- rounded-full flex items-center justify-center mx-auto mb-4 font-bold">
                2
              </div>
              <h4 className="font-medium text-primary mb-2">Schnelle Antwort</h4>
              <p className="text-body-sm">Meist binnen Stunden, spätestens am nächsten Tag</p>
            </div>
            
            <div className="text-center">
              <div className="w-12 h-12 bg-accent text-blue- rounded-full flex items-center justify-center mx-auto mb-4 font-bold">
                3
              </div>
              <h4 className="font-medium text-primary mb-2">Vor Ort Termin</h4>
              <p className="text-body-sm">Kostenlose Besichtigung und transparentes Angebot</p>
            </div>
            
            <div className="text-center">
              <div className="w-12 h-12 bg-accent text-blue- rounded-full flex items-center justify-center mx-auto mb-4 font-bold">
                4
              </div>
              <h4 className="font-medium text-primary mb-2">Los geht's</h4>
              <p className="text-body-sm">Flexibler Start, regelmäßige Qualität</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;

// // src/components/WhyChooseUs.tsx
// import React from 'react';
// import { FiAward, FiPhone, FiUsers, FiShield } from 'react-icons/fi';

// const WhyChooseUs = () => {
//   const benefits = [
//     {
//       icon: <FiAward className="w-5 h-5" />,
//       title: "Berliner Traditionsbetrieb",
//       description: "Seit über 15 Jahren verwurzelt in Berlin"
//     },
//     {
//       icon: <FiPhone className="w-5 h-5" />,
//       title: "Persönlicher Ansprechpartner", 
//       description: "Direkter Kontakt, keine Callcenter"
//     },
//     {
//       icon: <FiUsers className="w-5 h-5" />,
//       title: "Festangestellte Mitarbeiter",
//       description: "Geschultes Personal, keine Leiharbeiter"
//     },
//     {
//       icon: <FiShield className="w-5 h-5" />,
//       title: "Vollversichert",
//       description: "Betriebshaftpflicht bis 2 Mio. Euro"
//     }
//   ];

//   return (
//     <section id="ueber-uns" className="py-20 px-4 sm:px-6 bg-gray-50">
//       <div className="max-w-6xl mx-auto">
//         <div className="text-center mb-16">
//           <h2 className="text-3xl font-bold text-gray-900 mb-4">
//             Warum ReinigungsProfi Berlin?
//           </h2>
//           <p className="text-lg text-gray-600 max-w-2xl mx-auto">
//             Wir verstehen, worauf es bei der gewerblichen Reinigung ankommt. 
//             Verlässlichkeit, Qualität und ein persönlicher Service stehen bei uns an erster Stelle.
//           </p>
//         </div>

//         <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
//           {benefits.map((benefit, index) => (
//             <div key={index} className="text-center">
//               <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-4">
//                 {benefit.icon}
//               </div>
//               <h3 className="text-lg font-semibold text-gray-900 mb-2">
//                 {benefit.title}
//               </h3>
//               <p className="text-gray-600">
//                 {benefit.description}
//               </p>
//             </div>
//           ))}
//         </div>

//         {/* Company Story Section */}
//         <div className="grid md:grid-cols-2 gap-12 items-center">
//           <div>
//             <h3 className="text-2xl font-bold text-gray-900 mb-4">
//               Ein Berliner Unternehmen mit Tradition
//             </h3>
//             <p className="text-gray-600 mb-6">
//               Als familiengeführtes Unternehmen sind wir seit 2009 fester Bestandteil der Berliner Wirtschaft. 
//               Unsere Mitarbeiter kennen die Stadt und verstehen die besonderen Anforderungen von Hausverwaltungen und Unternehmen.
//             </p>
//             <div className="grid grid-cols-3 gap-6 text-center">
//               <div>
//                 <div className="text-3xl font-bold text-blue-600 mb-1">15+</div>
//                 <div className="text-sm text-gray-600">Jahre Erfahrung</div>
//               </div>
//               <div>
//                 <div className="text-3xl font-bold text-blue-600 mb-1">200+</div>
//                 <div className="text-sm text-gray-600">Zufriedene Kunden</div>
//               </div>
//               <div>
//                 <div className="text-3xl font-bold text-blue-600 mb-1">12</div>
//                 <div className="text-sm text-gray-600">Bezirke abgedeckt</div>
//               </div>
//             </div>
//           </div>
          
//           <div>
//             <img 
//               src="/assets/5.jpg" 
//               alt="Das Team von ReinigungsProfi Berlin bei der Arbeit"
//               className="w-full h-80 object-cover rounded-lg shadow-lg"
//             />
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default WhyChooseUs;