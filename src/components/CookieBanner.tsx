// src/components/CookieBanner.tsx
import React, { useState } from 'react';
import { FiX } from 'react-icons/fi';

const CookieBanner = () => {
  const [showCookieBanner, setShowCookieBanner] = useState(true);

  if (!showCookieBanner) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-section-primary border-t border-light shadow-lg z-50 p-4">
      <div className="container-main flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex-1">
          <p className="text-body-sm">
            Diese Website verwendet nur technisch notwendige Cookies. 
            <strong className="text-primary"> Gehostet in Deutschland</strong> • 
            <strong className="text-primary"> DSGVO-konform</strong> • 
            <strong className="text-primary"> Kein Tracking</strong> • 
            <strong className="text-primary"> Keine Werbecookies</strong>
          </p>
        </div>
        <div className="flex gap-3">
          <button 
            onClick={() => setShowCookieBanner(false)}
            className="btn-primary text-sm"
          >
            Verstanden
          </button>
          <button 
            onClick={() => setShowCookieBanner(false)}
            className="p-2 text-muted hover:text-primary transition-colors"
          >
            <FiX className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default CookieBanner;