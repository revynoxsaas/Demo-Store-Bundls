// ===============================
// components/PsychologySection.jsx
// ===============================

import React from 'react';
import { Brain, BarChart3, Target, Clock, Zap, TrendingUp } from 'lucide-react';

// Placeholder images for timer examples
const timerTeal = "https://via.placeholder.com/400x80/0891b2/ffffff?text=Timer+Teal";
const timerOrange = "https://via.placeholder.com/400x80/ea580c/ffffff?text=Timer+Orange";
const timerDark = "https://via.placeholder.com/400x80/1f2937/ffffff?text=Timer+Dark";

function PsychologySection() {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="inline-flex items-center bg-red-100 text-red-800 px-3 py-1 rounded-full text-sm mb-4">
            <Brain className="w-4 h-4 mr-1" />
            Psychology of Urgency
          </div>
          <h2 className="text-3xl font-bold mb-4">How Countdown Timers Drive Sales</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Discover the proven psychology behind urgency marketing and see how countdown timers create FOMO (Fear of Missing Out) that converts browsers into buyers.
          </p>
        </div>

        {/* Statistics Cards */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="bg-white border border-gray-200 rounded-lg p-8 text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <BarChart3 className="w-8 h-8 text-green-600" />
            </div>
            <div className="text-3xl font-bold text-green-600 mb-2">332%</div>
            <h4 className="font-semibold mb-2">Conversion Increase</h4>
            <p className="text-gray-600 text-sm">Average increase in conversions when countdown timers are used in e-commerce campaigns</p>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-8 text-center">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Target className="w-8 h-8 text-blue-600" />
            </div>
            <div className="text-3xl font-bold text-blue-600 mb-2">89%</div>
            <h4 className="font-semibold mb-2">Purchase Intent</h4>
            <p className="text-gray-600 text-sm">Of shoppers feel more motivated to complete purchases when they see time-limited offers</p>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-8 text-center">
            <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Clock className="w-8 h-8 text-orange-600" />
            </div>
            <div className="text-3xl font-bold text-orange-600 mb-2">24hrs</div>
            <h4 className="font-semibold mb-2">Optimal Duration</h4>
            <p className="text-gray-600 text-sm">Sweet spot for countdown timers to maximize urgency without causing skepticism</p>
          </div>
        </div>

        {/* Timer Examples Section */}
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
                <Zap className="w-4 h-4 text-yellow-600" />
                <span className="font-semibold text-sm">Pro Tip</span>
              </div>
              <p className="text-sm text-gray-600">
                Match timer colors to your brand palette for seamless integration. Use warmer colors (red, orange) for high urgency and cooler colors (blue, teal) for ongoing promotions.
              </p>
            </div>
          </div>
        </div>

        {/* Urgency Psychology Explanation */}
        <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-8">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl font-bold mb-4">The Science Behind Urgency</h3>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center mt-1">
                    <span className="text-white text-xs font-bold">1</span>
                  </div>
                  <div>
                    <h5 className="font-semibold">Scarcity Effect</h5>
                    <p className="text-gray-600 text-sm">People value items more when they perceive them as limited or running out</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-purple-600 rounded-full flex items-center justify-center mt-1">
                    <span className="text-white text-xs font-bold">2</span>
                  </div>
                  <div>
                    <h5 className="font-semibold">Loss Aversion</h5>
                    <p className="text-gray-600 text-sm">Fear of losing a deal is psychologically stronger than the pleasure of gaining it</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-green-600 rounded-full flex items-center justify-center mt-1">
                    <span className="text-white text-xs font-bold">3</span>
                  </div>
                  <div>
                    <h5 className="font-semibold">Decision Acceleration</h5>
                    <p className="text-gray-600 text-sm">Time pressure reduces overthinking and speeds up purchase decisions</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="text-center">
              <div className="bg-white rounded-xl p-6 shadow-lg">
                <div className="text-4xl font-bold text-red-600 mb-2">FOMO</div>
                <div className="text-lg font-semibold mb-3">Fear of Missing Out</div>
                <p className="text-gray-600 text-sm mb-4">
                  Countdown timers trigger the psychological fear of missing out, creating an emotional response that drives immediate action.
                </p>
                <div className="flex justify-center space-x-4 text-sm">
                  <div className="text-center">
                    <div className="font-bold text-blue-600">73%</div>
                    <div className="text-gray-600">Report FOMO</div>
                  </div>
                  <div className="text-center">
                    <div className="font-bold text-green-600">60%</div>
                    <div className="text-gray-600">Buy Impulsively</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Psychological Triggers Section */}
        <div className="grid md:grid-cols-2 gap-12 items-start mt-16">
          <div>
            <h3 className="text-2xl font-bold mb-6">Key Psychological Triggers</h3>
            <div className="space-y-6">
              <div className="bg-white border border-gray-200 rounded-lg p-6">
                <div className="flex items-center space-x-3 mb-3">
                  <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
                    <Clock className="w-5 h-5 text-red-600" />
                  </div>
                  <h4 className="font-semibold text-lg">Time Pressure</h4>
                </div>
                <p className="text-gray-600 text-sm mb-3">
                  Creates immediate urgency and forces quick decision-making, reducing the likelihood of cart abandonment.
                </p>
                <div className="text-sm text-red-600 font-medium">
                  Result: 45% reduction in cart abandonment
                </div>
              </div>

              <div className="bg-white border border-gray-200 rounded-lg p-6">
                <div className="flex items-center space-x-3 mb-3">
                  <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                    <TrendingUp className="w-5 h-5 text-purple-600" />
                  </div>
                  <h4 className="font-semibold text-lg">Social Proof</h4>
                </div>
                <p className="text-gray-600 text-sm mb-3">
                  When combined with "X people are viewing this" messages, timers create powerful social validation.
                </p>
                <div className="text-sm text-purple-600 font-medium">
                  Result: 62% increase in conversion rates
                </div>
              </div>

              <div className="bg-white border border-gray-200 rounded-lg p-6">
                <div className="flex items-center space-x-3 mb-3">
                  <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center">
                    <Target className="w-5 h-5 text-orange-600" />
                  </div>
                  <h4 className="font-semibold text-lg">Exclusivity</h4>
                </div>
                <p className="text-gray-600 text-sm mb-3">
                  Limited-time offers make customers feel they're part of an exclusive group getting special access.
                </p>
                <div className="text-sm text-orange-600 font-medium">
                  Result: 38% higher perceived value
                </div>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-2xl font-bold mb-6">Implementation Best Practices</h3>
            <div className="bg-gradient-to-br from-gray-50 to-blue-50 rounded-lg p-6">
              <h4 className="font-semibold mb-4">Optimal Timer Strategies</h4>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="w-5 h-5 bg-green-500 rounded-full flex items-center justify-center mt-1">
                    <span className="text-white text-xs">✓</span>
                  </div>
                  <div>
                    <h5 className="font-medium">Use Realistic Timeframes</h5>
                    <p className="text-gray-600 text-sm">24-72 hours creates urgency without appearing fake</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <div className="w-5 h-5 bg-green-500 rounded-full flex items-center justify-center mt-1">
                    <span className="text-white text-xs">✓</span>
                  </div>
                  <div>
                    <h5 className="font-medium">Match Visual Design</h5>
                    <p className="text-gray-600 text-sm">Consistent with brand colors and typography</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <div className="w-5 h-5 bg-green-500 rounded-full flex items-center justify-center mt-1">
                    <span className="text-white text-xs">✓</span>
                  </div>
                  <div>
                    <h5 className="font-medium">Strategic Placement</h5>
                    <p className="text-gray-600 text-sm">Above the fold, near call-to-action buttons</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <div className="w-5 h-5 bg-green-500 rounded-full flex items-center justify-center mt-1">
                    <span className="text-white text-xs">✓</span>
                  </div>
                  <div>
                    <h5 className="font-medium">Mobile Optimization</h5>
                    <p className="text-gray-600 text-sm">Ensure timers are clearly visible on all devices</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="mt-8 grid grid-cols-2 gap-4">
              <div className="bg-white border border-gray-200 rounded-lg p-4 text-center">
                <div className="text-2xl font-bold text-blue-600">2.3x</div>
                <div className="text-sm text-gray-600">Higher AOV with timers</div>
              </div>
              <div className="bg-white border border-gray-200 rounded-lg p-4 text-center">
                <div className="text-2xl font-bold text-green-600">18%</div>
                <div className="text-sm text-gray-600">Faster checkout time</div>
              </div>
            </div>
          </div>
        </div>

        {/* Research Citation */}
        <div className="mt-16 text-center">
          <div className="bg-gray-50 rounded-lg p-6 max-w-4xl mx-auto">
            <h4 className="font-semibold mb-2">Research Foundation</h4>
            <p className="text-gray-600 text-sm">
              Data compiled from behavioral psychology studies by Stanford University, conversion optimization research by ConversionXL, 
              and internal analysis of 10,000+ e-commerce campaigns across various industries.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default PsychologySection;