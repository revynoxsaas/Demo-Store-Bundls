import React, { useState } from 'react';
import { Monitor, Gauge, MousePointer, Settings, Clock, Check } from 'lucide-react';

const appDashboard = "https://via.placeholder.com/800x600/f3f4f6/374151?text=App+Dashboard";
const appStrategy = "https://via.placeholder.com/800x600/f3f4f6/374151?text=Strategy+Selection";

function AppInterfaceSection({ scrollToTop }) {
  const [activeTab, setActiveTab] = useState('dashboard');

  return (
    <section id="app-interface" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="inline-flex items-center bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm mb-4">
            <Monitor className="w-4 h-4 mr-1" />
            Shopify App Interface
          </div>
          <h2 className="text-3xl font-bold mb-4">Intuitive Dashboard Built for Shopify</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Experience our user-friendly app interface designed specifically for Shopify merchants. Manage all your discount campaigns from one centralized dashboard.
          </p>
        </div>

        {/* App Features Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="bg-gradient-to-br from-green-50 to-emerald-50 border border-green-200 rounded-lg p-6 text-center">
            <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
              <Gauge className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-lg font-bold text-green-900 mb-2">Real-Time Analytics</h3>
            <p className="text-green-700 text-sm">
              Track discount performance with comprehensive analytics including revenue, conversion rates, and customer behavior insights.
            </p>
          </div>

          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 border border-blue-200 rounded-lg p-6 text-center">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
              <MousePointer className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-lg font-bold text-blue-900 mb-2">One-Click Setup</h3>
            <p className="text-blue-700 text-sm">
              Launch discount campaigns in seconds with our intuitive interface. No technical knowledge required - just point and click.
            </p>
          </div>

          <div className="bg-gradient-to-br from-purple-50 to-violet-50 border border-purple-200 rounded-lg p-6 text-center">
            <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
              <Settings className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-lg font-bold text-purple-900 mb-2">Smart Strategy Guide</h3>
            <p className="text-purple-700 text-sm">
              Get personalized recommendations for discount strategies based on your store's data and industry best practices.
            </p>
          </div>
        </div>

        {/* App Screenshots */}
        <div className="max-w-6xl mx-auto">
          <div className="w-full">
            <div className="flex justify-center mb-8">
              <div className="bg-gray-100 rounded-lg p-1 flex">
                <button 
                  onClick={() => setActiveTab('dashboard')}
                  className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                    activeTab === 'dashboard' 
                      ? 'bg-white shadow-sm text-gray-900' 
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  Analytics Dashboard
                </button>
                <button 
                  onClick={() => setActiveTab('strategy')}
                  className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                    activeTab === 'strategy' 
                      ? 'bg-white shadow-sm text-gray-900' 
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  Discount Strategy
                </button>
              </div>
            </div>
            
            <div className="relative overflow-visible">
              {/* Laptop Mockup */}
              <div className="relative mx-auto">
                {/* Laptop Body */}
                <div className="bg-gray-800 rounded-t-xl p-4 shadow-2xl">
                  {/* Laptop Screen Bezel */}
                  <div className="bg-black rounded-lg p-1">
                    {/* Browser Chrome */}
                    <div className="bg-gray-200 rounded-t-lg px-4 py-2 flex items-center space-x-2">
                      <div className="flex space-x-1">
                        <div className="w-3 h-3 rounded-full bg-red-500"></div>
                        <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                        <div className="w-3 h-3 rounded-full bg-green-500"></div>
                      </div>
                      <div className="flex-1 bg-white rounded px-3 py-1 mx-4">
                        <span className="text-gray-500 text-sm">your-store.myshopify.com/admin/apps/bundls</span>
                      </div>
                    </div>
                    {/* App Screenshot */}
                    <div className="bg-white rounded-b-lg overflow-hidden">
                      <img 
                        src={activeTab === 'dashboard' ? appDashboard : appStrategy}
                        alt={activeTab === 'dashboard' ? "Bundls App Dashboard" : "Bundls App Strategy"}
                        className="w-full h-auto"
                      />
                    </div>
                  </div>
                </div>
                {/* Laptop Base */}
                <div className="bg-gray-800 rounded-b-xl h-4 w-full relative">
                  <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-16 h-2 bg-gray-600 rounded-t-lg"></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Key Features List */}
        <div className="grid md:grid-cols-2 gap-12 items-center mt-16">
          <div>
            <h3 className="text-2xl font-bold mb-6">Why Merchants Love Our Interface</h3>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center mt-1">
                  <Check className="w-4 h-4 text-green-600" />
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Native Shopify Integration</h4>
                  <p className="text-gray-600 text-sm">Seamlessly integrated into your Shopify admin - no external logins or confusing interfaces</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mt-1">
                  <Check className="w-4 h-4 text-blue-600" />
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Instant Campaign Launch</h4>
                  <p className="text-gray-600 text-sm">Go from idea to live discount campaign in under 60 seconds with our streamlined setup</p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center mt-1">
                  <Check className="w-4 h-4 text-purple-600" />
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Real-Time Analytics</h4>
                  <p className="text-gray-600 text-sm">Monitor campaign performance with live metrics and detailed success rates</p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center mt-1">
                  <Check className="w-4 h-4 text-orange-600" />
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Smart Recommendations</h4>
                  <p className="text-gray-600 text-sm">AI-powered suggestions help you choose the best discount strategy for your products</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-8">
            <h3 className="text-2xl font-bold mb-4">Setup in 3 Simple Steps</h3>
            <div className="space-y-4">
              <div className="flex items-center space-x-4">
                <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-semibold">
                  1
                </div>
                <div>
                  <h4 className="font-semibold">Install from Shopify App Store</h4>
                  <p className="text-gray-600 text-sm">One-click installation directly in your admin</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-4">
                <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-semibold">
                  2
                </div>
                <div>
                  <h4 className="font-semibold">Choose Your Discount Strategy</h4>
                  <p className="text-gray-600 text-sm">Select from BOGO, volume discounts, or bundles</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-4">
                <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-semibold">
                  3
                </div>
                <div>
                  <h4 className="font-semibold">Launch & Monitor</h4>
                  <p className="text-gray-600 text-sm">Go live instantly and track performance in real-time</p>
                </div>
              </div>
            </div>
            
            <div className="mt-6 p-4 bg-white rounded-lg">
              <div className="flex items-center space-x-2 mb-2">
                <Clock className="w-4 h-4 text-green-600" />
                <span className="font-semibold text-sm text-green-800">Average Setup Time</span>
              </div>
              <div className="text-2xl font-bold text-green-600">&lt; 2 minutes</div>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <h3 className="text-2xl font-bold mb-4">Ready to Experience the Interface?</h3>
          <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
            See how easy it is to manage discount campaigns with our intuitive Shopify app interface.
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

export default AppInterfaceSection;