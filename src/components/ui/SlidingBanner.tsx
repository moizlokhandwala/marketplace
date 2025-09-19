"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

interface BannerSlide {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  ctaText: string;
  ctaSecondary?: string;
  backgroundImage: string;
  backgroundColor: string;
  textColor: string;
}

const bannerSlides: BannerSlide[] = [
  {
    id: 1,
    title: "The Fast Delivery",
    subtitle: "Ever In UAE",
    description: "Experience lightning-fast delivery with our trusted shipping partner Aramex",
    ctaText: "🛍️ Start Shopping",
    ctaSecondary: "📱 Download App",
    backgroundImage: "https://picsum.photos/1200/400?random=101",
    backgroundColor: "from-yellow-50 via-yellow-100 to-yellow-200",
    textColor: "text-gray-800"
  },
  {
    id: 2,
    title: "Discover Amazing",
    subtitle: "Products Daily",
    description: "Browse thousands of products from verified sellers across the UAE",
    ctaText: "🔍 Explore Now",
    ctaSecondary: "⭐ Top Rated",
    backgroundImage: "https://picsum.photos/1200/400?random=102",
    backgroundColor: "from-blue-50 via-blue-100 to-blue-200",
    textColor: "text-gray-800"
  },
  {
    id: 3,
    title: "Trusted Sellers",
    subtitle: "Quality Products",
    description: "Shop with confidence from our verified marketplace partners",
    ctaText: "🏪 Browse Stores",
    ctaSecondary: "✅ Verified Only",
    backgroundImage: "https://picsum.photos/1200/400?random=103",
    backgroundColor: "from-green-50 via-green-100 to-green-200",
    textColor: "text-gray-800"
  }
];

export default function SlidingBanner() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % bannerSlides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
    setIsAutoPlaying(false);
    // Resume auto-play after 10 seconds
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % bannerSlides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + bannerSlides.length) % bannerSlides.length);
  };

  return (
    <section className="relative mt-6 mb-0 rounded-3xl overflow-hidden shadow-xl border border-yellow-100">
      <div className="relative h-64 md:h-72 lg:h-80">
        {bannerSlides.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-all duration-700 ease-in-out ${
              index === currentSlide
                ? "opacity-100 translate-x-0"
                : index < currentSlide
                ? "opacity-0 -translate-x-full"
                : "opacity-0 translate-x-full"
            }`}
          >
            <div className={`bg-gradient-to-br ${slide.backgroundColor} h-full relative overflow-hidden`}>
              {/* Background Image */}
              <div className="absolute inset-0 opacity-10">
                <Image
                  src={slide.backgroundImage}
                  alt={slide.title}
                  fill
                  className="object-cover"
                />
              </div>
              
              {/* Decorative elements */}
              <div className="absolute top-6 right-6 w-20 h-20 bg-white/20 rounded-full blur-xl"></div>
              <div className="absolute bottom-6 left-6 w-32 h-32 bg-white/10 rounded-full blur-2xl"></div>
              
              <div className="container mx-auto h-full relative z-10 px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 h-full items-center">
                  {/* Left Content */}
                  <div className="flex flex-col justify-center py-8 lg:py-0">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="text-xl md:text-2xl font-bold text-yellow-600">go shop</div>
                      <span className="text-lg md:text-xl text-yellow-500">×</span>
                      <div className="text-lg md:text-xl font-semibold text-gray-700">aramex</div>
                    </div>
                    <h2 className={`text-2xl md:text-3xl lg:text-4xl font-bold mb-2 ${slide.textColor} leading-tight`}>
                      {slide.title}
                    </h2>
                    <h2 className={`text-2xl md:text-3xl lg:text-4xl font-bold mb-4 ${slide.textColor} leading-tight`}>
                      {slide.subtitle} <span className="text-yellow-600">🇦🇪</span>
                    </h2>
                    <p className="text-base md:text-lg text-gray-600 mb-6 max-w-lg leading-relaxed">
                      {slide.description}
                    </p>
                    <div className="flex flex-col sm:flex-row gap-3">
                      <button className="bg-brand-gradient text-white px-6 py-3 rounded-xl font-semibold hover:shadow-lg transition-all transform hover:scale-105 hover:shadow-yellow-200 text-sm md:text-base">
                        {slide.ctaText}
                      </button>
                      {slide.ctaSecondary && (
                        <button className="border-2 border-yellow-400 bg-white/80 text-gray-700 px-6 py-3 rounded-xl font-semibold hover:bg-white transition-all text-sm md:text-base">
                          {slide.ctaSecondary}
                        </button>
                      )}
                    </div>
                  </div>
                  
                  {/* Right side illustration */}
                  <div className="hidden lg:flex justify-center items-center">
                    <div className="relative">
                      <div className="w-72 h-44 bg-gradient-to-br from-white/80 to-white/60 backdrop-blur-sm rounded-2xl flex items-center justify-center shadow-2xl relative overflow-hidden border border-white/30">
                        <div className="absolute inset-0 bg-gradient-to-tr from-yellow-200/30 to-transparent"></div>
                        <div className="text-5xl relative z-10 animate-bounce">
                          {index === 0 ? "🚚" : index === 1 ? "🛍️" : "🏪"}
                        </div>
                        <div className="absolute bottom-3 right-3 bg-yellow-500 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg">
                          {index === 0 ? "⚡ 30min delivery" : index === 1 ? "🔥 Hot deals" : "✅ Verified"}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white text-gray-700 p-2 rounded-full shadow-lg transition-all hover:scale-110 z-20"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white text-gray-700 p-2 rounded-full shadow-lg transition-all hover:scale-110 z-20"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </button>

      {/* Pagination Dots */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2 z-20">
        {bannerSlides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`transition-all duration-300 rounded-full ${
              index === currentSlide
                ? "w-8 h-3 bg-yellow-500"
                : "w-3 h-3 bg-yellow-300 hover:bg-yellow-400"
            }`}
          />
        ))}
      </div>

      {/* Slide Counter */}
      <div className="absolute top-4 right-4 bg-black/20 text-white px-3 py-1 rounded-full text-sm font-medium z-20">
        {currentSlide + 1} / {bannerSlides.length}
      </div>
    </section>
  );
}
