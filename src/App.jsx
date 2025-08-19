// App.jsx - Main component
import React, { useState, useEffect } from 'react';
import { 
  Check, Clock, Gift, TrendingUp, Zap, ShoppingCart, Users, Crown, 
  Timer, Package, Star, Quote, X, BarChart3, Brain, Target, Store, 
  Palette, FileText, Settings, Globe, Smartphone, Monitor, Gauge, 
  MousePointer, Activity, TestTube 
} from "lucide-react";

// Import all section components
import TopBanner from './components/TopBanner';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import FeaturesSection from './components/FeaturesSection';
import AppInterfaceSection from './components/AppInterfaceSection';
import LiveDemosSection from './components/LiveDemosSection';
import TimerShowcaseSection from './components/TimerShowcaseSection';
import PsychologySection from './components/PsychologySection';
import TestimonialsSection from './components/TestimonialsSection';
import PricingSection from './components/PricingSection';
import ServicesSection from './components/ServicesSection';
import CTASection from './components/CTASection';
import Footer from './components/Footer';

// Placeholder images
const brandWorksLogo = "/BrandWorksLogo.png";

function App() {
  const [timeLeft, setTimeLeft] = useState(43200); // 12 hours in seconds
  const [showTopBanner, setShowTopBanner] = useState(true);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => prev > 0 ? prev - 1 : 43200);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const scrollToTop = () => {
    window.open('https://apps.shopify.com/bundls?st_source=autocomplete&surface_detail=autocomplete_apps', '_blank')
  };

  const formatTimeFull = (seconds) => {
    const days = Math.floor(seconds / 86400);
    const hours = Math.floor((seconds % 86400) / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return {
      days: days.toString().padStart(2, '0'),
      hours: hours.toString().padStart(2, '0'),
      minutes: minutes.toString().padStart(2, '0'),
      seconds: secs.toString().padStart(2, '0')
    };
  };

  const timeData = formatTimeFull(timeLeft);

  return (
    <div className="min-h-screen w-full bg-white">
      <TopBanner 
        showTopBanner={showTopBanner} 
        setShowTopBanner={setShowTopBanner} 
        timeData={timeData} 
      />
      <Header brandWorksLogo={brandWorksLogo} scrollToTop={scrollToTop} />
      <HeroSection scrollToTop={scrollToTop} />
      <FeaturesSection />
      <AppInterfaceSection scrollToTop={scrollToTop} />
      <LiveDemosSection />
      <TimerShowcaseSection scrollToTop={scrollToTop} />
      <PsychologySection />
      <TestimonialsSection />
      <PricingSection scrollToTop={scrollToTop} />
      <ServicesSection />
      <CTASection scrollToTop={scrollToTop} />
      <Footer brandWorksLogo={brandWorksLogo} />
    </div>
  );
}

export default App;