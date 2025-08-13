// src/components/ObjectTypes.tsx
import React from 'react';
import {  FiHome, FiUsers, FiBriefcase, FiHeart, FiShoppingBag, FiMoon, FiClock, FiCheckCircle, FiFileText } from 'react-icons/fi';
import { FaRegBuilding } from "react-icons/fa";

const ObjectTypes = () => {
  const objectTypes = [
    {
      icon: <FaRegBuilding className="w-8 h-8" />,
      title: "Bürogebäude & Praxen",
      description: "Professionelle Arbeitsplätze verdienen professionelle Reinigung",
      examples: ["Anwaltskanzleien", "Steuerberater", "Arztpraxen", "Architekturbüros", "Beratungsunternehmen"],
      image: "/assets/2.jpg",
      alt: "Sauberes Bürogebäude in Berlin"
    },
    {
      icon: <FiHome className="w-8 h-8" />,
      title: "Wohngebäude & Hausverwaltungen",
      description: "Zufriedene Mieter durch gepflegte Gemeinschaftsflächen",
      examples: ["Mehrfamilienhäuser", "Eigentumswohnungen", "Studentenwohnheime", "Seniorenwohnanlagen", "Wohnanlagen"],
      image: "/assets/3.jpg",
      alt: "Gepflegtes Treppenhaus in Berliner Wohngebäude"
    },
    {
      icon: <FiUsers className="w-8 h-8" />,
      title: "Coworking & Shared Offices",
      description: "Flexible Reinigung für flexible Arbeitsplätze",
      examples: ["Coworking Spaces", "Business Center", "Startup Hubs", "Flexible Offices", "Konferenzräume"],
      image: "/assets/4.jpg",
      alt: "Moderner Coworking Space nach der Reinigung"
    },
    {
      icon: <FiHeart className="w-8 h-8" />,
      title: "Soziale Einrichtungen",
      description: "Besondere Sorgfalt für besondere Orte",
      examples: ["Kindergärten", "Schulen", "Pflegeheime", "Therapiepraxen", "Gemeindezentren"],
      image: "/assets/5.jpg",
      alt: "Hygienische Reinigung in sozialer Einrichtung"
    },
    {
      icon: <FiShoppingBag className="w-8 h-8" />,
      title: "Einzelhandel & Gastronomie",
      description: "Saubere Verkaufsflächen für zufriedene Kunden",
      examples: ["Ladengeschäfte", "Cafés", "Restaurants", "Friseure", "Boutiquen"],
      image: "/assets/6.jpg",
      alt: "Sauberer Einzelhandel für beste Kundenerfahrung"
    },
    {
      icon: <FiBriefcase className="w-8 h-8" />,
      title: "Industriegebäude & Lager",
      description: "Großflächige Reinigung mit System und Erfahrung",
      examples: ["Lagerhallen", "Produktionsstätten", "Werkstätten", "Gewerbeparks", "Logistikzentren"],
      image: "/assets/7.jpg",
      alt: "Industrielle Reinigung in Berlin"
    }
  ];

  const specialties = [
    {
      title: "Nach Geschäftsschluss",
      description: "Wir arbeiten, wenn Sie nicht da sind",
      icon: <FiMoon className="w-6 h-6" />
    },
    {
      title: "Individuelle Zeitpläne", 
      description: "Angepasst an Ihre Betriebszeiten",
      icon: <FiClock className="w-6 h-6" />
    },
    {
      title: "Hygiene-Standards",
      description: "Besonders in sensiblen Bereichen",
      icon: <FiCheckCircle className="w-6 h-6" />
    },
    {
      title: "Langzeit-Verträge",
      description: "Planbare Kosten, verlässliche Termine",
      icon: <FiFileText className="w-6 h-6" />
    }
  ];

  return (
    <section id="objekttypen" className="container-section bg-section-secondary">
      <div className="container-main">
        <div className="text-center mb-16">
          <h2 className="text-heading-2 mb-4">
            Unsere Objekttypen
          </h2>
          <p className="text-body-lg max-w-3xl mx-auto">
            Jeder Ort hat seine eigenen Anforderungen. Vom kleinen Büro bis zum großen Gewerbekomplex - 
            wir verstehen, worauf es ankommt und passen unseren Service entsprechend an.
          </p>
        </div>

        {/* Object Types Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {objectTypes.map((type, index) => (
            <div key={index} className="card overflow-hidden">
              <img 
                src={type.image} 
                alt={type.alt}
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="icon-container icon-container-md text-accent">
                    {type.icon}
                  </div>
                  <h3 className="text-heading-3">
                    {type.title}
                  </h3>
                </div>
                <p className="text-body mb-4">
                  {type.description}
                </p>
                <div>
                  <p className="text-body-sm font-medium text-muted mb-2">Typische Bereiche:</p>
                  <div className="flex flex-wrap gap-1">
                    {type.examples.map((example, idx) => (
                      <span key={idx} className="text-xs bg-section-tertiary text-muted px-2 py-1 rounded">
                        {example}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Specialties Section */}
        <div className="card p-8">
          <div className="text-center mb-12">
            <h3 className="text-heading-2 mb-4">
              Unser Service-Versprechen
            </h3>
            <p className="text-body">
              Jeder Objekttyp ist anders - aber unsere Standards bleiben gleich hoch
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {specialties.map((specialty, index) => (
              <div key={index} className="text-center">
                <div className="icon-container icon-container-lg text-accent mx-auto mb-4">
                  {specialty.icon}
                </div>
                <h4 className="font-semibold text-primary mb-2">
                  {specialty.title}
                </h4>
                <p className="text-body-sm">
                  {specialty.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Process Section */}
        <div className="mt-16 bg-section-accent rounded-lg p-8">
          <div className="text-center mb-8">
            <h3 className="text-heading-2 mb-4">
              Unser Vorgehen
            </h3>
            <p className="text-body">
              Systematisch und transparent - von der ersten Besichtigung bis zur laufenden Betreuung
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-12 h-12 bg-accent text-white rounded-full flex items-center justify-center mx-auto mb-4 font-bold">
                1
              </div>
              <h4 className="font-medium text-primary mb-2">Kostenlose Objektbesichtigung</h4>
              <p className="text-body-sm">Wir schauen uns alles genau an und verstehen Ihre Bedürfnisse</p>
            </div>
            
            <div className="text-center">
              <div className="w-12 h-12 bg-accent text-white rounded-full flex items-center justify-center mx-auto mb-4 font-bold">
                2
              </div>
              <h4 className="font-medium text-primary mb-2">Maßgeschneidertes Angebot</h4>
              <p className="text-body-sm">Transparent kalkuliert und auf Ihr Objekt abgestimmt</p>
            </div>
            
            <div className="text-center">
              <div className="w-12 h-12 bg-accent text-white rounded-full flex items-center justify-center mx-auto mb-4 font-bold">
                3
              </div>
              <h4 className="font-medium text-primary mb-2">Flexible Umsetzung</h4>
              <p className="text-body-sm">Terminplanung nach Ihren Wünschen und Arbeitszeiten</p>
            </div>
            
            <div className="text-center">
              <div className="w-12 h-12 bg-accent text-white rounded-full flex items-center justify-center mx-auto mb-4 font-bold">
                4
              </div>
              <h4 className="font-medium text-primary mb-2">Kontinuierliche Qualität</h4>
              <p className="text-body-sm">Regelmäßige Betreuung mit gleichbleibend hohen Standards</p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <h3 className="text-heading-3 mb-4">
            Ihr Objekttyp nicht dabei?
          </h3>
          <p className="text-body mb-6">
            Sprechen Sie uns einfach an - oft finden wir auch für ungewöhnliche Anforderungen eine Lösung.
          </p>
          <button className="btn-primary">
            Kostenlose Besichtigung vereinbaren
          </button>
        </div>
      </div>
    </section>
  );
};

export default ObjectTypes;

// // src/components/ObjectTypes.tsx
// import React from 'react';
// import { FiHome, FiUsers, FiBriefcase, FiHeart, FiShoppingBag, FiMoon, FiClock, FiCheckCircle, FiFileText } from 'react-icons/fi';
// import { FaRegBuilding } from "react-icons/fa";


// const ObjectTypes = () => {
//   const objectTypes = [
//     {
//       icon: <FaRegBuilding className="w-8 h-8" />,
//       title: "Bürogebäude & Praxen",
//       description: "Regelmäßige Reinigung für professionelle Arbeitsplätze",
//       examples: ["Anwaltskanzleien", "Steuerberater", "Arztpraxen", "Architekturbüros", "Beratungsunternehmen"],
//       image: "/assets/2.jpg",
//       alt: "Sauberes Bürogebäude in Berlin"
//     },
//     {
//       icon: <FiHome className="w-8 h-8" />,
//       title: "Wohngebäude & Hausverwaltungen",
//       description: "Treppenhäuser und Gemeinschaftsflächen immer gepflegt",
//       examples: ["Mehrfamilienhäuser", "Eigentumswohnungen", "Sozialwohnungen", "Studentenwohnheime", "Seniorenwohnanlagen"],
//       image: "/assets/3.jpg",
//       alt: "Gepflegtes Treppenhaus in Berliner Wohngebäude"
//     },
//     {
//       icon: <FiUsers className="w-8 h-8" />,
//       title: "Coworking & Shared Offices",
//       description: "Flexible Reinigung für moderne Arbeitskonzepte",
//       examples: ["Coworking Spaces", "Business Center", "Startup Hubs", "Flexible Offices", "Konferenzräume"],
//       image: "/assets/4.jpg",
//       alt: "Moderner Coworking Space nach der Reinigung"
//     },
//     {
//       icon: <FiHeart className="w-8 h-8" />,
//       title: "Soziale Einrichtungen",
//       description: "Hygiene und Sauberkeit wo sie besonders wichtig ist",
//       examples: ["Kindergärten", "Schulen", "Pflegeheime", "Therapiepraxen", "Gemeindezentren"],
//       image: "/assets/5.jpg",
//       alt: "Reinigung in sozialer Einrichtung"
//     },
//     {
//       icon: <FiShoppingBag className="w-8 h-8" />,
//       title: "Einzelhandel & Gastronomie",
//       description: "Saubere Verkaufsflächen für zufriedene Kunden",
//       examples: ["Ladengeschäfte", "Cafés", "Restaurants", "Friseure", "Boutiquen"],
//       image: "/assets/6.jpg",
//       alt: "Sauberer Einzelhandel nach Feierabend"
//     },
//     {
//       icon: <FiBriefcase className="w-8 h-8" />,
//       title: "Industriegebäude & Lager",
//       description: "Großflächige Reinigung für Gewerbe und Industrie",
//       examples: ["Lagerhallen", "Produktionsstätten", "Werkstätten", "Gewerbeparks", "Logistikzentren"],
//       image: "/assets/7.jpg",
//       alt: "Industrielle Reinigung in Berlin"
//     }
//   ];

//   const specialties = [
//     {
//       title: "Nach Geschäftsschluss",
//       description: "Wir arbeiten, wenn Sie nicht da sind",
//       icon: <FiMoon className="w-6 h-6" />
//     },
//     {
//       title: "Individuelle Zeitpläne", 
//       description: "Angepasst an Ihre Betriebszeiten",
//       icon: <FiClock className="w-6 h-6" />
//     },
//     {
//       title: "Hygiene-Standards",
//       description: "Besonders in sensiblen Bereichen",
//       icon: <FiCheckCircle className="w-6 h-6" />
//     },
//     {
//       title: "Langzeit-Verträge",
//       description: "Planbare Kosten, verlässliche Termine",
//       icon: <FiFileText className="w-6 h-6" />
//     }
//   ];

//   return (
//     <section id="objekttypen" className="py-20 px-4 sm:px-6 bg-gray-50">
//       <div className="max-w-6xl mx-auto">
//         <div className="text-center mb-16">
//           <h2 className="text-3xl font-bold text-gray-900 mb-4">
//             Unsere Objekttypen
//           </h2>
//           <p className="text-lg text-gray-600 max-w-3xl mx-auto">
//             Von der kleinen Praxis bis zum großen Bürokomplex - wir haben für jeden Objekttyp 
//             die passende Reinigungslösung und verstehen die spezifischen Anforderungen.
//           </p>
//         </div>

//         {/* Object Types Grid */}
//         <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
//           {objectTypes.map((type, index) => (
//             <div key={index} className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
//               <img 
//                 src={type.image} 
//                 alt={type.alt}
//                 className="w-full h-48 object-cover"
//               />
//               <div className="p-6">
//                 <div className="flex items-center gap-3 mb-4">
//                   <div className="p-2 bg-blue-100 rounded-lg text-blue-600">
//                     {type.icon}
//                   </div>
//                   <h3 className="text-lg font-semibold text-gray-900">
//                     {type.title}
//                   </h3>
//                 </div>
//                 <p className="text-gray-600 text-sm mb-4">
//                   {type.description}
//                 </p>
//                 <div>
//                   <p className="text-xs font-medium text-gray-500 mb-2">Typische Objekte:</p>
//                   <div className="flex flex-wrap gap-1">
//                     {type.examples.map((example, idx) => (
//                       <span key={idx} className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded">
//                         {example}
//                       </span>
//                     ))}
//                   </div>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>

//         {/* Specialties Section */}
//         <div className="bg-white rounded-lg p-8 shadow-sm border border-gray-200">
//           <div className="text-center mb-12">
//             <h3 className="text-2xl font-semibold text-gray-900 mb-4">
//               Was uns besonders macht
//             </h3>
//             <p className="text-gray-600">
//               Jeder Objekttyp hat seine eigenen Anforderungen - wir kennen sie alle
//             </p>
//           </div>

//           <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
//             {specialties.map((specialty, index) => (
//               <div key={index} className="text-center">
//                 <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-4 text-blue-600">
//                   {specialty.icon}
//                 </div>
//                 <h4 className="font-semibold text-gray-900 mb-2">
//                   {specialty.title}
//                 </h4>
//                 <p className="text-sm text-gray-600">
//                   {specialty.description}
//                 </p>
//               </div>
//             ))}
//           </div>
//         </div>

//         {/* Process Section */}
//         <div className="mt-16 bg-blue-50 rounded-lg p-8">
//           <div className="text-center mb-8">
//             <h3 className="text-2xl font-semibold text-gray-900 mb-4">
//               Unser Vorgehen
//             </h3>
//             <p className="text-gray-600">
//               Von der ersten Besichtigung bis zur regelmäßigen Reinigung
//             </p>
//           </div>

//           <div className="grid md:grid-cols-4 gap-8">
//             <div className="text-center">
//               <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 font-bold">
//                 1
//               </div>
//               <h4 className="font-medium text-gray-900 mb-2">Kostenlose Besichtigung</h4>
//               <p className="text-sm text-gray-600">Wir schauen uns Ihr Objekt genau an</p>
//             </div>
            
//             <div className="text-center">
//               <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 font-bold">
//                 2
//               </div>
//               <h4 className="font-medium text-gray-900 mb-2">Individuelles Angebot</h4>
//               <p className="text-sm text-gray-600">Maßgeschneidert für Ihre Bedürfnisse</p>
//             </div>
            
//             <div className="text-center">
//               <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 font-bold">
//                 3
//               </div>
//               <h4 className="font-medium text-gray-900 mb-2">Flexible Terminplanung</h4>
//               <p className="text-sm text-gray-600">Angepasst an Ihre Arbeitszeiten</p>
//             </div>
            
//             <div className="text-center">
//               <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 font-bold">
//                 4
//               </div>
//               <h4 className="font-medium text-gray-900 mb-2">Regelmäßige Qualität</h4>
//               <p className="text-sm text-gray-600">Gleichbleibend hohe Standards</p>
//             </div>
//           </div>
//         </div>

//         {/* CTA */}
//         <div className="text-center mt-12">
//           <h3 className="text-xl font-semibold text-gray-900 mb-4">
//             Ihr Objekttyp nicht dabei?
//           </h3>
//           <p className="text-gray-600 mb-6">
//             Sprechen Sie uns an - wir finden für fast jede Reinigungsaufgabe eine Lösung.
//           </p>
//           <button className="px-8 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors">
//             Kostenlose Besichtigung vereinbaren
//           </button>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default ObjectTypes;