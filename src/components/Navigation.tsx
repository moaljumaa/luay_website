// src/components/Navigation.tsx
import React from 'react';

const Navigation = () => {
  return (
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
            <a href="#objekttypen" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">
              Objekttypen
            </a>
            <a href="#kontakt" className="px-4 py-2 bg-blue-600 text-white text-sm rounded hover:bg-blue-700 transition-colors">
              Kontakt aufnehmen
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;