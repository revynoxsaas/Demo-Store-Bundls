import React from 'react';
import { X } from 'lucide-react';

function TopBanner({ showTopBanner, setShowTopBanner, timeData }) {
  if (!showTopBanner) return null;

  return (
    <>
      <style jsx>{`
        .close-button {
          background-color: rgba(255, 255, 255, 0.2);
          transition: all 0.2s ease;
        }
        .close-button:hover {
          background-color: rgba(255, 255, 255, 0.3);
          transform: scale(1.05);
        }
        .close-button:active {
          background-color: rgba(255, 255, 255, 0.4);
          transform: scale(0.95);
        }
        .timer-container {
          position: absolute;
          left: 50%;
          transform: translateX(-50%);
        }
        .banner-content {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: space-between;
          width: 100%;
        }
        .left-content {
          flex: 1;
        }
        .right-content {
          flex: 0 0 auto;
        }
      `}</style>
      
      <div className="bg-gradient-to-r from-teal-600 to-emerald-600 text-white py-3 px-4 w-full">
        <div className="container mx-auto">
          <div className="banner-content">
            {/* Left content - keeps space but invisible on smaller screens */}
            <div className="left-content">
              <span className="font-semibold hidden sm:block">Limited Time Offer!</span>
            </div>
            
            {/* Center content - Timer */}
            <div className="timer-container">
              <div className="flex items-center space-x-4">
                <span className="font-semibold sm:hidden">Limited Time Offer!</span>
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
            </div>
            
            {/* Right content - Close button */}
            <div className="right-content">
              <button 
                onClick={() => setShowTopBanner(false)}
                className="w-8 h-8 rounded-full flex items-center justify-center transition-all close-button"
                aria-label="Close banner"
              >
                x
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default TopBanner;