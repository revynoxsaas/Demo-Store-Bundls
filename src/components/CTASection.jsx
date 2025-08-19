import React from 'react';

function CTASection({ scrollToTop }) {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl font-bold mb-4">Ready to Boost Your Sales?</h2>
        <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
          Join thousands of merchants who trust our solutions to create compelling discount campaigns and build successful online stores.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button 
            onClick={scrollToTop}
            className="bg-blue-600 text-white px-8 py-3 text-lg rounded-lg font-semibold hover:bg-blue-700 transition-colors"
          >
            Start Free Trial
          </button>
          {/* <button className="border-2 border-gray-300 text-gray-700 px-8 py-3 text-lg rounded-lg font-semibold hover:bg-gray-50 transition-colors view-demo-btn">
            Schedule Demo
          </button> */}
        </div>
      </div>
    </section>
  );
}

export default CTASection;