// src/components/Footer.tsx
import React from 'react';

const Footer = () => {
  return (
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
  );
};

export default Footer;