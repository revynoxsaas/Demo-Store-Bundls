import React from 'react';

function Header({ brandWorksLogo, scrollToTop }) {
  return (
    <header className="border-b">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <img 
            src={brandWorksLogo}
            alt="BrandWorks Worldwide" 
            className="h-14 md:h-16"
          />
        </div>
        <nav className="hidden md:flex space-x-6">
          <a href="#features" className="text-gray-600 hover:text-gray-900">Features</a>
          <a href="#app-interface" className="text-gray-600 hover:text-gray-900">App Interface</a>
          <a href="#demos" className="text-gray-600 hover:text-gray-900">Demos</a>
          <a href="#services" className="text-gray-600 hover:text-gray-900">Services</a>
          <a href="#pricing" className="text-gray-600 hover:text-gray-900">Pricing</a>
        </nav>
        <button 
          onClick={() => window.open('https://apps.shopify.com/bundls?st_source=autocomplete&surface_detail=autocomplete_apps', '_blank')}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
        >
          Get Started
        </button>
      </div>
    </header>
  );
}

export default Header;
