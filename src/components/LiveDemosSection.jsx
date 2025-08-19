// ===============================
// components/LiveDemosSection.jsx
// ===============================

import React from 'react';
import { Gift, TrendingUp, ShoppingCart, Package, Check } from 'lucide-react';

function LiveDemosSection() {
  return (
    <section id="demos" className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold mb-4">See Our App in Action</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Experience how each discount type looks and feels on your product pages with these live examples.
          </p>
        </div>

        <div className="space-y-16">
          {/* BOGO Demo */}
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <div className="inline-flex items-center bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm mb-4">
                <Gift className="w-4 h-4 mr-1" />
                BOGO Offer
              </div>
              <h3 className="text-2xl font-bold mb-4">Buy One Get One Free</h3>
              <p className="text-gray-600 mb-6">
                Automatically adds a free item when customers purchase qualifying products. Perfect for clearing inventory and increasing order value.
              </p>
              <ul className="space-y-2">
                <li className="flex items-center space-x-3">
                  <Check className="w-5 h-5 text-green-600" />
                  <span>Automatic free item addition</span>
                </li>
                <li className="flex items-center space-x-3">
                  <Check className="w-5 h-5 text-green-600" />
                  <span>Customizable offer rules</span>
                </li>
                <li className="flex items-center space-x-3">
                  <Check className="w-5 h-5 text-green-600" />
                  <span>Eye-catching notifications</span>
                </li>
              </ul>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg shadow-lg p-6 relative">
              <div className="absolute -top-2 -right-2 bg-gray-100 text-gray-600 border border-gray-300 text-xs px-2 py-1 rounded">
                Demo Only
              </div>
              <div className="flex items-center space-x-4 mb-4">
                <img 
                  src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=100&h=100&fit=crop&crop=center" 
                  alt="Product" 
                  className="w-20 h-20 object-cover rounded"
                />
                <div className="flex-1">
                  <h4 className="font-semibold">Premium Sneakers</h4>
                  <p className="text-gray-600">Classic White Design</p>
                  <div className="flex items-center space-x-2 mt-2">
                    <span className="text-lg font-bold">$89.99</span>
                  </div>
                </div>
              </div>
              <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-4">
                <div className="flex items-center space-x-2 text-green-800">
                  <Gift className="w-5 h-5" />
                  <span className="font-semibold">BOGO Special!</span>
                </div>
                <p className="text-green-700 text-sm mt-1">Buy 1 Get 1 FREE - Add another pair to cart automatically!</p>
              </div>
              <button className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors">
                Add to Cart - Get 2 for $89.99
              </button>
            </div>
          </div>

          {/* Volume Discount Demo */}
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div className="lg:order-2">
              <div className="inline-flex items-center bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm mb-4">
                <TrendingUp className="w-4 h-4 mr-1" />
                Volume Discount
              </div>
              <h3 className="text-2xl font-bold mb-4">Tiered Volume Pricing</h3>
              <p className="text-gray-600 mb-6">
                Encourage larger purchases with automatic volume discounts. The more they buy, the more they save.
              </p>
              <ul className="space-y-2">
                <li className="flex items-center space-x-3">
                  <Check className="w-5 h-5 text-green-600" />
                  <span>Progressive discount tiers</span>
                </li>
                <li className="flex items-center space-x-3">
                  <Check className="w-5 h-5 text-green-600" />
                  <span>Real-time price updates</span>
                </li>
                <li className="flex items-center space-x-3">
                  <Check className="w-5 h-5 text-green-600" />
                  <span>Clear savings visualization</span>
                </li>
              </ul>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg shadow-lg p-6 relative lg:order-1">
              <div className="absolute -top-2 -right-2 bg-gray-100 text-gray-600 border border-gray-300 text-xs px-2 py-1 rounded">
                Demo Only
              </div>
              <div className="flex items-center space-x-4 mb-4">
                <img 
                  src="https://images.unsplash.com/photo-1434056886845-dac89ffe9b56?w=100&h=100&fit=crop&crop=center" 
                  alt="Product" 
                  className="w-20 h-20 object-cover rounded"
                />
                <div className="flex-1">
                  <h4 className="font-semibold">Organic Cotton T-Shirt</h4>
                  <p className="text-gray-600">Available in 5 colors</p>
                  <div className="flex items-center space-x-2 mt-2">
                    <span className="text-lg font-bold">$24.99</span>
                  </div>
                </div>
              </div>
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
                <h5 className="font-semibold text-blue-800 mb-2">Volume Discounts</h5>
                <div className="space-y-1 text-sm">
                  <div className="flex justify-between text-blue-700">
                    <span>2-4 items:</span>
                    <span className="font-semibold">10% off</span>
                  </div>
                  <div className="flex justify-between text-blue-700">
                    <span>5-9 items:</span>
                    <span className="font-semibold">15% off</span>
                  </div>
                  <div className="flex justify-between text-blue-700">
                    <span>10+ items:</span>
                    <span className="font-semibold">20% off</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between mb-4">
                <span>Quantity:</span>
                <div className="flex items-center space-x-2">
                  <button className="border border-gray-300 px-3 py-1 rounded text-sm hover:bg-gray-50 qtt-btns">-</button>
                  <span className="px-3 py-1 border border-gray-300 rounded">3</span>
                  <button className="border border-gray-300 px-3 py-1 rounded text-sm hover:bg-gray-50 qtt-btns">+</button>
                </div>
              </div>
              <div className="text-center mb-4">
                <div className="text-sm text-gray-600 line-through">$74.97</div>
                <div className="text-lg font-bold text-blue-600">$67.47 (10% off!)</div>
              </div>
              <button className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
                Add 3 to Cart
              </button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default LiveDemosSection;