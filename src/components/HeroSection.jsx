import React from 'react';
import { Zap } from 'lucide-react';

function HeroSection({ scrollToTop }) {
  return (
    <section className="py-20 bg-green-800 text-white green-bg">
      <div className="container mx-auto px-4 text-center">
        <div className="inline-flex items-center bg-gray-800 text-white px-3 py-1 rounded-full text-sm mb-4">
          <Zap className="w-4 h-4 mr-1" />
          Boost Your Sales
        </div>
        <h1 className="text-4xl md:text-6xl font-bold mb-6 max-w-4xl mx-auto">
          Increase Sales with Smart Discounts & Countdown Timers
        </h1>
        <p className="text-lg text-green-100 mb-8 max-w-2xl mx-auto">
          Enable BOGO, Volume Discounts, and Countdown Timers to increase offer visibility and urgency. 
          Create engaging discount campaigns that drive conversions without complex setup.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button 
            onClick={() => window.open('https://apps.shopify.com/bundls?st_source=autocomplete&surface_detail=autocomplete_apps', '_blank')}
            className="bg-white text-green-800 px-8 py-3 text-lg rounded-lg font-semibold hover:bg-gray-100 transition-colors free-trial-btn"
          >
            Start Free Trial
          </button>
          {/* <button className="border-2 border-white text-black px-8 py-3 text-lg rounded-lg font-semibold hover:bg-white hover:text-green-800 transition-colors view-demo-btn">
            View Demo
          </button> */}
        </div>
      </div>
    </section>
  );
}

export default HeroSection;