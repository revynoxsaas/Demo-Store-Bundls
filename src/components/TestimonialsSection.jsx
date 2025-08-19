// ===============================
// components/TestimonialsSection.jsx
// ===============================

import React, { useState } from 'react';
import { Users, Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';

const testimonials = [
  {
    quote: "This app was super easy to install and use, and the campaigns for discounts are super easy to start. Our BOGO campaigns increased sales by 40% in the first month!",
    author: "Sarah Chen",
    role: "Founder",
    company: "Jewellery Store in Montreal, Canada",
    avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b047?w=60&h=60&fit=crop&crop=face"
  },
  {
    quote: "The volume discounts feature has been a game-changer for our business. Customers are buying more items per order, and our average order value has increased by 35%.",
    author: "Marcus Rodriguez",
    role: "Owner",
    company: "Sports Equipment Store in Austin, Texas",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=60&h=60&fit=crop&crop=face"
  },
  {
    quote: "The countdown timers create such urgency! We saw immediate results with our flash sales. Setup took less than 5 minutes and no coding required.",
    author: "Emily Thompson",
    role: "Marketing Manager",
    company: "Fashion Boutique in London, UK",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=60&h=60&fit=crop&crop=face"
  },
  {
    quote: "BrandWorks Worldwide made it so simple to create product bundles. Our customers love the bundle deals and we've seen a 50% increase in cross-selling related items.",
    author: "David Kim",
    role: "Co-founder",
    company: "Home & Garden Store in Vancouver, Canada",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=60&h=60&fit=crop&crop=face"
  },
  {
    quote: "The cart discount feature with progress bars is brilliant! Customers add more items to reach the threshold. Our conversion rate improved by 25%.",
    author: "Isabella Martinez",
    role: "E-commerce Director",
    company: "Beauty & Wellness Store in Miami, Florida",
    avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=60&h=60&fit=crop&crop=face"
  }
];

function TestimonialsSection() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const testimonialsPerSlide = 3;
  const totalSlides = Math.ceil(testimonials.length / testimonialsPerSlide);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % totalSlides);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  const getVisibleTestimonials = () => {
    const start = currentSlide * testimonialsPerSlide;
    const end = start + testimonialsPerSlide;
    return testimonials.slice(start, end);
  };

  return (
    <section className="py-20 bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="inline-flex items-center bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm mb-4">
            <Users className="w-4 h-4 mr-1" />
            Customer Stories
          </div>
          <h2 className="text-3xl font-bold mb-4">Trusted by Merchants Worldwide</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            See what our customers are saying about how our discount app has transformed their discount campaigns and boosted their sales.
          </p>
        </div>

        <div className="max-w-7xl mx-auto">
          {/* Desktop View - Show 3 testimonials in grid */}
          <div className="hidden md:grid md:grid-cols-3 gap-6 mb-8">
            {getVisibleTestimonials().map((testimonial, index) => (
              <div key={index} className="bg-white/80 backdrop-blur-sm border border-white/50 shadow-lg rounded-lg p-6 h-full">
                <div className="flex items-start space-x-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                
                <Quote className="w-6 h-6 text-purple-300 mb-3" />
                
                <blockquote className="text-sm leading-relaxed mb-4 italic">
                  "{testimonial.quote}"
                </blockquote>
                
                <div className="flex items-center space-x-3 mt-auto">
                  <img
                    src={testimonial.avatar}
                    alt={testimonial.author}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  <div>
                    <div className="font-semibold text-sm">{testimonial.author}</div>
                    <div className="text-gray-600 text-xs">
                      {testimonial.role}, {testimonial.company}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Mobile View - Show 1 testimonial at a time */}
          <div className="md:hidden">
            <div className="bg-white/80 backdrop-blur-sm border border-white/50 shadow-lg rounded-lg p-6">
              <div className="flex items-start space-x-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              
              <Quote className="w-6 h-6 text-purple-300 mb-3" />
              
              <blockquote className="text-sm leading-relaxed mb-4 italic">
                "{testimonials[currentSlide].quote}"
              </blockquote>
              
              <div className="flex items-center space-x-3">
                <img
                  src={testimonials[currentSlide].avatar}
                  alt={testimonials[currentSlide].author}
                  className="w-10 h-10 rounded-full object-cover"
                />
                <div>
                  <div className="font-semibold text-sm">{testimonials[currentSlide].author}</div>
                  <div className="text-gray-600 text-xs">
                    {testimonials[currentSlide].role}, {testimonials[currentSlide].company}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation Controls */}
          <div className="flex justify-center items-center space-x-4 mt-8">
            <button
              onClick={prevSlide}
              className="bg-white/80 border border-white/50 p-2 rounded-full hover:bg-white hover:shadow-md transition-all duration-200 carousel-prev-btn"
              aria-label="Previous testimonials"
            >
              <ChevronLeft className="w-5 h-5 text-gray-600" />
            </button>

            {/* Slide indicators */}
            <div className="flex space-x-2">
              {Array.from({ length: totalSlides }, (_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`w-2 h-2 rounded-full transition-all duration-200 ${
                    currentSlide === index 
                      ? 'bg-purple-600 w-8' 
                      : 'bg-purple-300 hover:bg-purple-400'
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>

            <button
              onClick={nextSlide}
              className="bg-white/80 border border-white/50 p-2 rounded-full hover:bg-white hover:shadow-md transition-all duration-200 carousel-next-btn"
              aria-label="Next testimonials"
            >
              <ChevronRight className="w-5 h-5 text-gray-600" />
            </button>
          </div>

          {/* Additional Stats Section */}
          <div className="grid md:grid-cols-3 gap-8 mt-16">
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-600 mb-2">500+</div>
              <h4 className="font-semibold mb-1">Happy Merchants</h4>
              <p className="text-gray-600 text-sm">Stores using our discount app worldwide</p>
            </div>

            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600 mb-2">40%</div>
              <h4 className="font-semibold mb-1">Average Sales Increase</h4>
              <p className="text-gray-600 text-sm">Reported by merchants in first month</p>
            </div>

            <div className="text-center">
              <div className="text-3xl font-bold text-green-600 mb-2">4.9/5</div>
              <h4 className="font-semibold mb-1">App Store Rating</h4>
              <p className="text-gray-600 text-sm">Based on 200+ verified reviews</p>
            </div>
          </div>

          {/* Featured Quote */}
          <div className="mt-16 text-center">
            <div className="bg-white/60 backdrop-blur-sm border border-white/50 rounded-2xl p-8 max-w-4xl mx-auto">
              <Quote className="w-12 h-12 text-purple-300 mx-auto mb-4" />
              <blockquote className="text-xl italic text-gray-700 mb-6 leading-relaxed">
                "The results speak for themselves. Within 30 days of installing BrandWorks' discount app, we saw a 65% increase in our conversion rate and our average order value jumped by $47. The countdown timers and BOGO offers created exactly the urgency we needed to turn browsers into buyers."
              </blockquote>
              <div className="flex items-center justify-center space-x-4">
                <img
                  src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=60&h=60&fit=crop&crop=face"
                  alt="Featured customer"
                  className="w-14 h-14 rounded-full object-cover"
                />
                <div className="text-left">
                  <div className="font-bold text-lg">Alex Thompson</div>
                  <div className="text-gray-600">CEO, Premium Electronics Store</div>
                  <div className="text-gray-500 text-sm">Chicago, Illinois</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default TestimonialsSection;