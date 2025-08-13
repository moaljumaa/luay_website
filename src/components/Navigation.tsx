// src/components/Navigation.tsx
import React from 'react';

const Navigation = () => {
  return (
    <nav className="bg-section-primary border-b border-light sticky top-0 z-40">
      <div className="container-main">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <div className="text-xl font-semibold text-primary">
              ReinigungsProfi Berlin
            </div>
          </div>
          <div className="hidden md:flex items-center space-x-8">
            <a href="#leistungen" className="nav-link">
              Leistungen
            </a>
            <a href="#ueber-uns" className="nav-link">
              Über uns
            </a>
            <a href="#objekttypen" className="nav-link">
              Objekttypen
            </a>
            <a href="#kontakt" className="btn-primary text-sm">
              Kontakt aufnehmen
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;