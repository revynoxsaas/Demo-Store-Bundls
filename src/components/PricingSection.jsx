import React from 'react';
import { Check, Crown, Star } from 'lucide-react';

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

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {/* Basic Plan */}
          <div className="bg-white border border-gray-200 rounded-lg p-6 relative">
            <div className="text-center mb-6">
              <h3 className="text-xl font-bold text-gray-600 mb-2">Basic Plan</h3>
              <div className="mt-4">
                <span className="text-4xl font-bold">Free</span>
              </div>
            </div>
            <ul className="space-y-3 mb-6 text-sm">
              <li className="flex items-start space-x-3">
                <Check className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                <span>Up to 3 active discount campaigns</span>
              </li>
              <li className="flex items-start space-x-3">
                <Check className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                <span>Maximum 30 products for discount</span>
              </li>
              <li className="flex items-start space-x-3">
                <Check className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                <span>Basic BOGO and volume discount options</span>
              </li>
              <li className="flex items-start space-x-3">
                <Check className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                <span>Limited Presets Support</span>
              </li>
              <li className="flex items-start space-x-3">
                <Check className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                <span>Email support</span>
              </li>
              <li className="flex items-start space-x-3">
                <Check className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                <span>1 Bar-Style Timer & 1 Block-Style Timer</span>
              </li>
              <li className="flex items-start space-x-3">
                <Check className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                <span>Standard theme integration</span>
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
          <div className="bg-blue-50 border-2 border-blue-200 rounded-lg p-6 relative">
            <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
              <div className="bg-blue-600 text-white px-3 py-1 rounded-full text-sm flex items-center">
                <Crown className="w-4 h-4 mr-1" />
                Most Popular
              </div>
            </div>
            <div className="text-center mb-6">
              <h3 className="text-xl font-bold text-blue-600 mb-2">Pro Plan</h3>
              <div className="mt-4">
                <span className="text-4xl font-bold">$12</span>
                <span className="text-gray-600"> / month</span>
              </div>
              <p className="text-sm text-green-600 mt-2">or $129.60/year and save 10%</p>
            </div>
            <ul className="space-y-3 mb-6 text-sm">
              <li className="flex items-start space-x-3">
                <Check className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                <span>Up to 10 active discount campaigns</span>
              </li>
              <li className="flex items-start space-x-3">
                <Check className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                <span>Maximum 100 products for discount</span>
              </li>
              <li className="flex items-start space-x-3">
                <Check className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                <span>Advanced customization options</span>
              </li>
              <li className="flex items-start space-x-3">
                <Check className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                <span>Unlimited timer creation</span>
              </li>
              <li className="flex items-start space-x-3">
                <Check className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                <span>Better priority support than free plan</span>
              </li>
              <li className="flex items-start space-x-3">
                <Check className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                <span>10 Bar-Style & 10 Block-Style Timers</span>
              </li>
              <li className="flex items-start space-x-3">
                <Check className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                <span>Premium theme integration</span>
              </li>
            </ul>
            <div className="bg-blue-100 border border-blue-200 rounded-lg p-3 mb-4">
              <p className="text-sm text-blue-700 font-medium">7-day free trial</p>
            </div>
            <button 
              onClick={scrollToTop}
              className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
            >
              Start Pro Trial
            </button>
          </div>

          {/* Premium Plan */}
          <div className="bg-purple-50 border-2 border-purple-200 rounded-lg p-6 relative">
            <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
              <div className="bg-purple-600 text-white px-3 py-1 rounded-full text-sm flex items-center">
                <Star className="w-4 h-4 mr-1" />
                Premium
              </div>
            </div>
            <div className="text-center mb-6">
              <h3 className="text-xl font-bold text-purple-600 mb-2">Premium Plan</h3>
              <div className="mt-4">
                <span className="text-4xl font-bold">$19</span>
                <span className="text-gray-600"> / month</span>
              </div>
              <p className="text-sm text-green-600 mt-2">or $205.20/year and save 10%</p>
            </div>
            <ul className="space-y-3 mb-6 text-sm">
              <li className="flex items-start space-x-3">
                <Check className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                <span>Unlimited discount campaigns</span>
              </li>
              <li className="flex items-start space-x-3">
                <Check className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                <span>Unlimited products eligible for discount</span>
              </li>
              <li className="flex items-start space-x-3">
                <Check className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                <span>Advanced customization options</span>
              </li>
              <li className="flex items-start space-x-3">
                <Check className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                <span>Access to all templates and presets</span>
              </li>
              <li className="flex items-start space-x-3">
                <Check className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                <span>Priority support with 24-hour response</span>
              </li>
              <li className="flex items-start space-x-3">
                <Check className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                <span>Premium theme integration</span>
              </li>
            </ul>
            <div className="bg-purple-100 border border-purple-200 rounded-lg p-3 mb-4">
              <p className="text-sm text-purple-700 font-medium">7-day free trial</p>
            </div>
            <button 
              onClick={scrollToTop}
              className="w-full bg-purple-600 text-white py-3 rounded-lg font-semibold hover:bg-purple-700 transition-colors"
            >
              Start Premium Trial
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default PricingSection;