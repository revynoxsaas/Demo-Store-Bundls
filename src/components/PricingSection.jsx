import React from 'react';
import { Check, Crown } from 'lucide-react';

function PricingSection({ scrollToTop }) {
  return (
    <section id="pricing" className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold mb-4">Simple, Transparent Pricing</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Choose the plan that fits your business needs. Start free and upgrade as you grow.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Basic Plan */}
          <div className="bg-white border border-gray-200 rounded-lg p-6 relative">
            <div className="text-center mb-6">
              <h3 className="text-2xl font-bold">Basic Plan</h3>
              <div className="mt-4">
                <span className="text-4xl font-bold">Free</span>
              </div>
              <p className="text-gray-600 mt-2">Perfect for small businesses getting started</p>
            </div>
            <ul className="space-y-3 mb-6">
              <li className="flex items-center space-x-3">
                <Check className="w-5 h-5 text-green-600" />
                <span>Up to 3 active discount campaigns</span>
              </li>
              <li className="flex items-center space-x-3">
                <Check className="w-5 h-5 text-green-600" />
                <span>Maximum 30 products eligible for discount</span>
              </li>
              <li className="flex items-center space-x-3">
                <Check className="w-5 h-5 text-green-600" />
                <span>Basic BOGO and volume discount options</span>
              </li>
              <li className="flex items-center space-x-3">
                <Check className="w-5 h-5 text-green-600" />
                <span>Standard theme integration</span>
              </li>
              <li className="flex items-center space-x-3">
                <Check className="w-5 h-5 text-green-600" />
                <span>Email support</span>
              </li>
            </ul>
            <button 
              onClick={scrollToTop}
              className="w-full border-2 border-gray-300 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-50 transition-colors free-plan-btn"
            >
              Get Started Free
            </button>
          </div>

          {/* Pro Plan */}
          <div className="bg-green-50 border-2 border-green-200 rounded-lg p-6 relative">
            <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
              <div className="bg-green-600 text-white px-3 py-1 rounded-full text-sm flex items-center">
                <Crown className="w-4 h-4 mr-1" />
                Most Popular
              </div>
            </div>
            <div className="text-center mb-6">
              <h3 className="text-2xl font-bold">Pro Plan</h3>
              <div className="mt-4">
                <span className="text-4xl font-bold">$9.99</span>
                <span className="text-gray-600"> / month</span>
              </div>
              <p className="text-gray-600 mt-2">For growing businesses that need more power</p>
            </div>
            <ul className="space-y-3 mb-6">
              <li className="flex items-center space-x-3">
                <Check className="w-5 h-5 text-green-600" />
                <span>Unlimited discount campaigns</span>
              </li>
              <li className="flex items-center space-x-3">
                <Check className="w-5 h-5 text-green-600" />
                <span>Unlimited products eligible for discount</span>
              </li>
              <li className="flex items-center space-x-3">
                <Check className="w-5 h-5 text-green-600" />
                <span>Advanced customization options</span>
              </li>
              <li className="flex items-center space-x-3">
                <Check className="w-5 h-5 text-green-600" />
                <span>Premium theme integration</span>
              </li>
              <li className="flex items-center space-x-3">
                <Check className="w-5 h-5 text-green-600" />
                <span>Priority support with 24-hour response</span>
              </li>
              <li className="flex items-center space-x-3">
                <Check className="w-5 h-5 text-green-600" />
                <span>Unlimited timer creation</span>
              </li>
            </ul>
            <button 
              onClick={scrollToTop}
              className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors"
            >
              Start Pro Trial
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default PricingSection;