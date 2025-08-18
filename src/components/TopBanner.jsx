import React from 'react';
import { X } from 'lucide-react';

function TopBanner({ showTopBanner, setShowTopBanner, timeData }) {
  if (!showTopBanner) return null;

  return (
    <div className="bg-gradient-to-r from-teal-600 to-emerald-600 text-white py-3 px-4 w-full">
      <div className="w-full mx-auto flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <span className="font-semibold">Limited Time Offer!</span>
          <div className="flex items-center space-x-2 bg-black/20 rounded-lg px-3 py-1">
            <span className="text-lg font-mono">{timeData.days}</span>
            <span>:</span>
            <span className="text-lg font-mono">{timeData.hours}</span>
            <span>:</span>
            <span className="text-lg font-mono">{timeData.minutes}</span>
            <span>:</span>
            <span className="text-lg font-mono">{timeData.seconds}</span>
          </div>
        </div>
        <button 
          onClick={() => setShowTopBanner(false)}
          className="w-8 h-8 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

export default TopBanner;