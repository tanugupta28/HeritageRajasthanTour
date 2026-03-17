'use client';
import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/24/outline';

const slides = [
  {
    id: 1,
    title: 'Travel & Adventures',
    subtitle: 'Where Would You Like To Go?',
    description: 'Discover amazing places and create unforgettable memories with our exclusive travel packages.',
    image: '/images/hero/slidebar1.jpg',
    buttonText: 'Discover Now',
    buttonLink: '/tours'
  },
  {
    id: 2,
    title: 'Explore The World',
    subtitle: 'Find Your Perfect Destination',
    description: 'From exotic beaches to majestic mountains, we have the perfect getaway for you.',
    image: '/images/hero/slidebar2.jpg',
    buttonText: 'View Tours',
    buttonLink: '/tours'
  },
  {
    id: 3,
    title: 'Adventure Awaits',
    subtitle: 'Book Your Next Journey',
    description: 'Experience the thrill of adventure with our carefully curated tour packages.',
    image: '/images/hero/sliebar3.jpg',
    buttonText: 'Start Exploring',
    buttonLink: '/destinations'
  }
];

export default function HeroSlider() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      handleNextSlide();
    }, 5000);
    return () => clearInterval(timer);
  }, [currentSlide]);

  const handlePrevSlide = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
    setTimeout(() => setIsAnimating(false), 500);
  };

  const handleNextSlide = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    setTimeout(() => setIsAnimating(false), 500);
  };

  return (
    <div className="relative h-screen overflow-hidden">
      {/* Slides */}
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === currentSlide ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
        >
          {/* Background Image */}
          <div className="absolute inset-0">
            <img
              src={slide.image}
              alt={slide.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/40"></div>
          </div>

          {/* Content */}
          <div className="relative h-full flex items-center justify-center text-center text-white">
            <div className={`max-w-4xl mx-auto px-4 ${
              index === currentSlide ? 'animate-fadeInUp' : ''
            }`}>
              <h2 className="text-lg md:text-xl text-orange-400 font-semibold uppercase tracking-wider mb-4">
                {slide.title}
              </h2>
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6">
                {slide.subtitle}
              </h1>
              <p className="text-lg md:text-xl text-gray-200 mb-8 max-w-2xl mx-auto">
                {slide.description}
              </p>
              <Link
                href={slide.buttonLink}
                className="inline-block bg-orange-500 hover:bg-orange-600 text-white font-semibold py-4 px-8 rounded-full transition-colors text-lg"
              >
                {slide.buttonText}
              </Link>
            </div>
          </div>
        </div>
      ))}

      {/* Navigation Arrows */}
      <button
        onClick={handlePrevSlide}
        className="absolute left-4 md:left-8 top-1/2 transform -translate-y-1/2 bg-white/10 hover:bg-white/20 text-white p-3 rounded-full transition-colors backdrop-blur-sm"
      >
        <ChevronLeftIcon className="h-6 w-6" />
      </button>
      <button
        onClick={handleNextSlide}
        className="absolute right-4 md:right-8 top-1/2 transform -translate-y-1/2 bg-white/10 hover:bg-white/20 text-white p-3 rounded-full transition-colors backdrop-blur-sm"
      >
        <ChevronRightIcon className="h-6 w-6" />
      </button>

      {/* Slide Indicators */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-2 h-2 rounded-full transition-all ${
              index === currentSlide
                ? 'w-8 bg-orange-500'
                : 'bg-white/50 hover:bg-white/80'
            }`}
          />
        ))}
      </div>
    </div>
  );
}