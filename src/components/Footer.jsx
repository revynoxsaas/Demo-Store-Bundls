import React from 'react';

function Footer({ brandWorksLogo }) {
  return (
    <footer className="bg-gray-100 py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <img 
                src={brandWorksLogo}
                alt="BrandWorks Worldwide" 
                className="h-8"
              />
            </div>
            <p className="text-gray-600">
              Your partner for complete e-commerce solutions, from discount apps to full store development.
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold mb-3">Product</h4>
            <ul className="space-y-2 text-gray-600">
              <li><a href="#" className="hover:text-gray-900 footer-links">Features</a></li>
              <li><a href="#" className="hover:text-gray-900 footer-links">Pricing</a></li>
              <li><a href="#" className="hover:text-gray-900 footer-links">Documentation</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-3">Services</h4>
            <ul className="space-y-2 text-gray-600">
              <li><a href="#" className="hover:text-gray-900 footer-links">Shopify Development</a></li>
              <li><a href="#" className="hover:text-gray-900 footer-links">Product Listing</a></li>
              <li><a href="#" className="hover:text-gray-900 footer-links">Branding & Design</a></li>
              <li><a href="#" className="hover:text-gray-900 footer-links">Store Optimization</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-3">Support</h4>
            <ul className="space-y-2 text-gray-600">
              <li><a href="#" className="hover:text-gray-900 footer-links">Help Center</a></li>
              <li><a href="#" className="hover:text-gray-900 footer-links">Contact Us</a></li>
              <li><a href="#" className="hover:text-gray-900 footer-links">Free Consultation</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t mt-8 pt-8 text-center text-gray-600">
          <p>&copy; 2025 BrandWorks Worldwide. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;