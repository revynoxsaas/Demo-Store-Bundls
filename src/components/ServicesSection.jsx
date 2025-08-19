import React from 'react';
import { Store, FileText, Palette, Settings, Globe, Smartphone, Check } from 'lucide-react';

function ServicesSection() {
  return (
    <section id="services" className="py-20 bg-gray-900 text-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="inline-flex items-center bg-white text-gray-900 px-3 py-1 rounded-full text-sm mb-4">
            <Store className="w-4 h-4 mr-1" />
            Our Services
          </div>
          <h2 className="text-3xl font-bold mb-4 text-white">Complete E-commerce Solutions</h2>
          <p className="text-gray-300 max-w-2xl mx-auto">
            Beyond our discount app, BrandWorks Worldwide offers comprehensive Shopify solutions to build, optimize, and scale your online business.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="bg-gray-800 border border-gray-700 rounded-lg p-6 text-center h-full">
            <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <Store className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">Shopify Store Development</h3>
            <p className="text-gray-300 mb-4">
              Custom Shopify stores built from the ground up with modern design, optimized performance, and seamless user experience.
            </p>
            <ul className="space-y-2 text-left">
              <li className="flex items-center space-x-2">
                <Check className="w-4 h-4 text-green-400 flex-shrink-0" />
                <span className="text-sm text-gray-300">Custom theme development</span>
              </li>
              <li className="flex items-center space-x-2">
                <Check className="w-4 h-4 text-green-400 flex-shrink-0" />
                <span className="text-sm text-gray-300">Mobile-responsive design</span>
              </li>
              <li className="flex items-center space-x-2">
                <Check className="w-4 h-4 text-green-400 flex-shrink-0" />
                <span className="text-sm text-gray-300">Payment gateway integration</span>
              </li>
              <li className="flex items-center space-x-2">
                <Check className="w-4 h-4 text-green-400 flex-shrink-0" />
                <span className="text-sm text-gray-300">SEO optimization</span>
              </li>
            </ul>
          </div>

          <div className="bg-gray-800 border border-gray-700 rounded-lg p-6 text-center h-full">
            <div className="w-16 h-16 bg-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <FileText className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">Product Listing & Management</h3>
            <p className="text-gray-300 mb-4">
              Professional product catalog setup with optimized descriptions, high-quality images, and strategic categorization.
            </p>
            <ul className="space-y-2 text-left">
              <li className="flex items-center space-x-2">
                <Check className="w-4 h-4 text-green-400 flex-shrink-0" />
                <span className="text-sm text-gray-300">Product photography & editing</span>
              </li>
              <li className="flex items-center space-x-2">
                <Check className="w-4 h-4 text-green-400 flex-shrink-0" />
                <span className="text-sm text-gray-300">SEO-optimized descriptions</span>
              </li>
              <li className="flex items-center space-x-2">
                <Check className="w-4 h-4 text-green-400 flex-shrink-0" />
                <span className="text-sm text-gray-300">Inventory management setup</span>
              </li>
              <li className="flex items-center space-x-2">
                <Check className="w-4 h-4 text-green-400 flex-shrink-0" />
                <span className="text-sm text-gray-300">Category organization</span>
              </li>
            </ul>
          </div>

          <div className="bg-gray-800 border border-gray-700 rounded-lg p-6 text-center h-full">
            <div className="w-16 h-16 bg-orange-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <Palette className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">Branding & Design</h3>
            <p className="text-gray-300 mb-4">
              Complete brand identity development including logo design, color schemes, and consistent visual elements across all touchpoints.
            </p>
            <ul className="space-y-2 text-left">
              <li className="flex items-center space-x-2">
                <Check className="w-4 h-4 text-green-400 flex-shrink-0" />
                <span className="text-sm text-gray-300">Logo & brand identity design</span>
              </li>
              <li className="flex items-center space-x-2">
                <Check className="w-4 h-4 text-green-400 flex-shrink-0" />
                <span className="text-sm text-gray-300">Brand guidelines creation</span>
              </li>
              <li className="flex items-center space-x-2">
                <Check className="w-4 h-4 text-green-400 flex-shrink-0" />
                <span className="text-sm text-gray-300">Marketing material design</span>
              </li>
              <li className="flex items-center space-x-2">
                <Check className="w-4 h-4 text-green-400 flex-shrink-0" />
                <span className="text-sm text-gray-300">Social media assets</span>
              </li>
            </ul>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <h3 className="text-2xl font-bold mb-4 text-white">Ready to Transform Your E-commerce Business?</h3>
          <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
            Let our team of experts help you build a powerful Shopify store that drives sales and grows your brand. Get in touch today to discuss your project.
          </p>
          <button onClick={() => window.open('https://revynox.com/contact-us/', '_blank')} className="bg-white text-gray-900 px-8 py-3 text-lg rounded-lg font-semibold hover:bg-gray-100 transition-colors services-cta-btn">
            Get in Touch
          </button>
        </div>
      </div>
    </section>
  );
}

export default ServicesSection;