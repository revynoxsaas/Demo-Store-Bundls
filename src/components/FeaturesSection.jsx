import React from 'react';
import { Gift, TrendingUp, Clock, Check } from 'lucide-react';

function FeaturesSection() {
  return (
    <section id="features" className="py-20 bg-green-800 text-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold mb-4">Everything You Need to Boost Sales</h2>
          <p className="text-green-100 max-w-2xl mx-auto">
            Our discount app provides all the tools you need to create compelling discount campaigns that convert visitors into customers.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="bg-gradient-to-br from-green-50 to-emerald-50 border border-green-200 rounded-lg p-6">
            <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-full flex items-center justify-center mb-4 shadow-lg">
              <Gift className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-xl font-bold text-green-900 mb-2">BOGO Offers</h3>
            <p className="text-green-700">
              Create Buy One Get One offers effortlessly — Buy 1 Get 1 Free, Buy 2 Get 1 at 50% off
            </p>
          </div>

          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 border border-blue-200 rounded-lg p-6">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center mb-4 shadow-lg">
              <TrendingUp className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-xl font-bold text-blue-900 mb-2">Volume Discounts</h3>
            <p className="text-blue-700">
              Set up tiered pricing that encourages customers to buy more with automatic volume discounts
            </p>
          </div>

          <div className="bg-gradient-to-br from-orange-50 to-red-50 border border-orange-200 rounded-lg p-6">
            <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-red-500 rounded-full flex items-center justify-center mb-4 shadow-lg">
              <Clock className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-xl font-bold text-orange-900 mb-2">Countdown Timers</h3>
            <p className="text-orange-700">
              Create urgency with countdown timers — floating bars or block-style timers on product pages
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-2xl font-bold mb-4">Discount Options</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Check className="w-5 h-5 text-green-400" />
                <span>BOGO (Buy One Get One)</span>
              </div>
              <div className="flex items-center space-x-3">
                <Check className="w-5 h-5 text-green-400" />
                <span>Volume Discounts</span>
              </div>
              <div className="flex items-center space-x-3">
                <Check className="w-5 h-5 text-green-400" />
                <span>Cart Discounts</span>
              </div>
              <div className="flex items-center space-x-3">
                <Check className="w-5 h-5 text-green-400" />
                <span>Bundled Discounts</span>
              </div>
              <div className="flex items-center space-x-3">
                <Check className="w-5 h-5 text-green-400" />
                <span>Collection Discounts</span>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-2xl font-bold mb-4">Key Benefits</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Check className="w-5 h-5 text-green-400" />
                <span>Design attractive, on-brand notifications</span>
              </div>
              <div className="flex items-center space-x-3">
                <Check className="w-5 h-5 text-green-400" />
                <span>Launch campaigns in minutes</span>
              </div>
              <div className="flex items-center space-x-3">
                <Check className="w-5 h-5 text-green-400" />
                <span>No developer needed</span>
              </div>
              <div className="flex items-center space-x-3">
                <Check className="w-5 h-5 text-green-400" />
                <span>Intuitive interface</span>
              </div>
              <div className="flex items-center space-x-3">
                <Check className="w-5 h-5 text-green-400" />
                <span>Eye-catching countdown bars and blocks</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default FeaturesSection;