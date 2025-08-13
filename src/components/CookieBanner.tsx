// src/components/CookieBanner.tsx
import React, { useState } from 'react';
import { FiX } from 'react-icons/fi';

const CookieBanner = () => {
  const [showCookieBanner, setShowCookieBanner] = useState(true);

  if (!showCookieBanner) return null;

  return (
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
  );
};

export default CookieBanner;