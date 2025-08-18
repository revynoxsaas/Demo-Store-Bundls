// ===============================
// components/TimerShowcaseSection.jsx
// ===============================

import React from 'react';
import { Palette, Timer, Users, TrendingUp, Check } from 'lucide-react';

// Placeholder images for timer examples
const timerTeal = "https://via.placeholder.com/400x80/0891b2/ffffff?text=Timer+Teal";
const timerOrange = "https://via.placeholder.com/400x80/ea580c/ffffff?text=Timer+Orange";
const timerDark = "https://via.placeholder.com/400x80/1f2937/ffffff?text=Timer+Dark";
const timerRed = "https://via.placeholder.com/400x80/dc2626/ffffff?text=Timer+Red";
const timerNavy = "https://via.placeholder.com/400x80/1e40af/ffffff?text=Timer+Navy";
const timerBrown = "https://via.placeholder.com/400x80/92400e/ffffff?text=Timer+Brown";

function TimerShowcaseSection({ scrollToTop }) {
  return (
    <section className="py-20 bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="inline-flex items-center bg-orange-100 text-orange-800 px-3 py-1 rounded-full text-sm mb-4">
            <Palette className="w-4 h-4 mr-1" />
            Timer Showcase
          </div>
          <h2 className="text-3xl font-bold mb-4">Multiple Timer Styles to Match Your Brand</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Choose from a variety of professionally designed countdown timer styles. Each timer can be customized to match your brand colors and messaging for maximum impact.
          </p>
        </div>

        {/* Timer Style Gallery */}
        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <h3 className="text-2xl font-bold mb-6">Professional Timer Designs</h3>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center mt-1">
                  <span className="text-red-600 font-bold text-sm">1</span>
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Vibrant Alert Style</h4>
                  <p className="text-gray-600 text-sm">Bold red design perfect for flash sales and urgent promotions. Creates immediate attention and drives quick action.</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mt-1">
                  <span className="text-blue-600 font-bold text-sm">2</span>
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Professional Dark Theme</h4>
                  <p className="text-gray-600 text-sm">Modern dark design with cyan accents. Ideal for premium brands and sophisticated product launches.</p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center mt-1">
                  <span className="text-orange-600 font-bold text-sm">3</span>
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Warm Seasonal Style</h4>
                  <p className="text-gray-600 text-sm">Rich orange-brown tones perfect for autumn sales, holiday promotions, and warm brand aesthetics.</p>
                </div>
              </div>
            </div>

            <div className="mt-8 p-6 bg-gradient-to-r from-orange-50 to-red-50 rounded-lg">
              <h4 className="font-semibold mb-3">Customization Options</h4>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="flex items-center space-x-2">
                  <Check className="w-4 h-4 text-green-600" />
                  <span>Custom colors</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Check className="w-4 h-4 text-green-600" />
                  <span>Font selection</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Check className="w-4 h-4 text-green-600" />
                  <span>Message customization</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Check className="w-4 h-4 text-green-600" />
                  <span>Size variations</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Check className="w-4 h-4 text-green-600" />
                  <span>Animation effects</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Check className="w-4 h-4 text-green-600" />
                  <span>Mobile optimization</span>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <h4 className="font-semibold text-center">Timer Style Examples</h4>
            
            {/* Timer Examples using provided images */}
            <div className="space-y-4">
              <div className="text-center">
                <img 
                  src={timerRed}
                  alt="Red countdown timer - vibrant alert style"
                  className="w-full max-w-md mx-auto rounded-lg shadow-lg"
                />
                <p className="text-sm text-gray-600 mt-2">Vibrant Alert Style - Perfect for flash sales</p>
              </div>
              
              <div className="text-center">
                <img 
                  src={timerNavy}
                  alt="Navy countdown timer - professional dark theme"
                  className="w-full max-w-md mx-auto rounded-lg shadow-lg"
                />
                <p className="text-sm text-gray-600 mt-2">Professional Dark Theme - Modern and sophisticated</p>
              </div>
              
              <div className="text-center">
                <img 
                  src={timerBrown}
                  alt="Brown countdown timer - warm seasonal style"
                  className="w-full max-w-md mx-auto rounded-lg shadow-lg"
                />
                <p className="text-sm text-gray-600 mt-2">Warm Seasonal Style - Great for holiday promotions</p>
              </div>
            </div>
          </div>
        </div>

        {/* Timer Performance Stats */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          <div className="bg-white border border-gray-200 rounded-lg p-6 text-center">
            <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <Timer className="w-6 h-6 text-red-600" />
            </div>
            <div className="text-2xl font-bold text-red-600 mb-1">47%</div>
            <h4 className="font-semibold mb-2">Vibrant Style Impact</h4>
            <p className="text-gray-600 text-sm">Average conversion increase with high-urgency red timers during flash sales</p>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-6 text-center">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <Users className="w-6 h-6 text-blue-600" />
            </div>
            <div className="text-2xl font-bold text-blue-600 mb-1">63%</div>
            <h4 className="font-semibold mb-2">Professional Appeal</h4>
            <p className="text-gray-600 text-sm">Higher engagement rates with dark-themed timers on premium product pages</p>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-6 text-center">
            <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <TrendingUp className="w-6 h-6 text-orange-600" />
            </div>
            <div className="text-2xl font-bold text-orange-600 mb-1">35%</div>
            <h4 className="font-semibold mb-2">Seasonal Success</h4>
            <p className="text-gray-600 text-sm">Increased seasonal sales when using warm-toned timers during holiday campaigns</p>
          </div>
        </div>

        {/* Strategic Timer Placement Section */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <h3 className="text-2xl font-bold mb-6">Strategic Timer Placement</h3>
            <div className="space-y-6">
              <div>
                <h4 className="font-semibold mb-2 flex items-center">
                  <div className="w-8 h-8 bg-teal-100 rounded-full flex items-center justify-center mr-3">
                    <span className="text-teal-600 font-bold text-sm">1</span>
                  </div>
                  Top Banner Timers
                </h4>
                <p className="text-gray-600 ml-11">
                  Site-wide visibility creates urgency across all pages. Perfect for flash sales and limited-time store-wide offers.
                </p>
              </div>
              
              <div>
                <h4 className="font-semibold mb-2 flex items-center">
                  <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center mr-3">
                    <span className="text-orange-600 font-bold text-sm">2</span>
                  </div>
                  Product Page Timers
                </h4>
                <p className="text-gray-600 ml-11">
                  Target specific products with focused urgency. Ideal for clearing inventory or promoting new arrivals.
                </p>
              </div>

              <div>
                <h4 className="font-semibold mb-2 flex items-center">
                  <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center mr-3">
                    <span className="text-purple-600 font-bold text-sm">3</span>
                  </div>
                  Checkout Timers
                </h4>
                <p className="text-gray-600 ml-11">
                  Reduce cart abandonment by creating urgency at the final step. Encourages immediate purchase completion.
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="font-semibold mb-4">Live Timer Examples</h4>
            
            {/* Timer Examples using imported images */}
            <div className="space-y-3">
              <img 
                src={timerTeal}
                alt="Teal countdown timer"
                className="w-full rounded-lg shadow-sm"
              />
              <img 
                src={timerOrange}
                alt="Orange countdown timer"
                className="w-full rounded-lg shadow-sm"
              />
              <img 
                src={timerDark}
                alt="Dark countdown timer"
                className="w-full rounded-lg shadow-sm"
              />
            </div>

            <div className="bg-gray-100 rounded-lg p-4 mt-4">
              <div className="flex items-center space-x-2 mb-2">
                <Timer className="w-4 h-4 text-yellow-600" />
                <span className="font-semibold text-sm">Pro Tip</span>
              </div>
              <p className="text-sm text-gray-600">
                Match timer colors to your brand palette for seamless integration. Use warmer colors (red, orange) for high urgency and cooler colors (blue, teal) for ongoing promotions.
              </p>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center">
          <h3 className="text-2xl font-bold mb-4">Ready to Create Your Perfect Timer?</h3>
          <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
            Choose from our professionally designed timer styles or customize your own. Start converting visitors into customers with the power of urgency marketing.
          </p>
          <button 
            onClick={scrollToTop}
            className="bg-blue-600 text-white px-8 py-3 text-lg rounded-lg font-semibold hover:bg-blue-700 transition-colors"
          >
            Start Free Trial
          </button>
        </div>
      </div>
    </section>
  );
}

export default TimerShowcaseSection;