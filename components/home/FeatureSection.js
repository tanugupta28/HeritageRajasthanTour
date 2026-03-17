'use client';
import Link from 'next/link';
import { ChevronRightIcon } from '@heroicons/react/24/outline';
import { useEffect, useRef } from 'react';

export default function FeatureSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    // Optional: Add parallax effect on scroll
    const handleScroll = () => {
      if (sectionRef.current) {
        const scrolled = window.scrollY;
        const rate = scrolled * 0.3; // Adjust parallax speed
        sectionRef.current.style.backgroundPosition = `50% ${rate}px`;
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section className="relative overflow-hidden bg-gray-900 text-white" style={{ minHeight: '600px' }}>
      {/* Fixed Background Image */}
      <div 
        className="absolute inset-0 bg-fixed bg-center bg-cover"
        style={{
          backgroundImage: 'url(/images/feature-bg.jpg)', // Aapni image yahan lagayein
          backgroundAttachment: 'fixed',
          backgroundPosition: 'center',
          backgroundSize: 'cover',
        }}
      />
      
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-gray-900 via-gray-900/95 to-transparent"></div>

      {/* Content */}
      <div className="relative container-custom py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Text Content */}
          <div className="space-y-8">
            {/* Main Heading */}
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
              Are you ready to{' '}
              <span className="text-orange-500">travel!</span>
            </h2>

            {/* Subheading */}
            <div>
              <p className="text-xl text-gray-300">
                <span className="text-orange-500 font-semibold">Hritage Rajasthan Tour</span> is a World Leading
              </p>
              <p className="text-2xl md:text-3xl font-bold text-white">
                Online Tour Booking Platform
              </p>
            </div>

            {/* Tour Type Tags */}
            <div className="flex flex-wrap gap-4 pt-4">
              <Link
                href="/tours/adventure"
                className="group flex items-center gap-2 bg-white/10 backdrop-blur-sm px-6 py-3 rounded-full hover:bg-orange-500 transition-all duration-300"
              >
                <span className="text-lg">🌲</span>
                <span className="font-medium">Wildlife</span>
              </Link>
              <Link
                href="/tours/adventure"
                className="group flex items-center gap-2 bg-white/10 backdrop-blur-sm px-6 py-3 rounded-full hover:bg-orange-500 transition-all duration-300"
              >
                <span className="text-lg">🪂</span>
                <span className="font-medium">Paragliding</span>
              </Link>
            </div>
          </div>

          {/* Right Column - Tour Cards Grid */}
          <div className="grid grid-cols-2 gap-6">
            {/* Adventure Card */}
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 hover:bg-orange-500/20 transition-all duration-300 group">
              <div className="text-4xl mb-3">🏔️</div>
              <h3 className="text-xl font-bold mb-1">Adventure</h3>
              <p className="text-sm text-gray-300 mb-4">Tours</p>
              <Link
                href="/tours/adventure"
                className="inline-flex items-center text-orange-500 group-hover:text-white transition-colors"
              >
                View Tours
                <ChevronRightIcon className="h-4 w-4 ml-1" />
              </Link>
            </div>

            {/* Hang Gliding Card */}
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 hover:bg-orange-500/20 transition-all duration-300 group">
              <div className="text-4xl mb-3">🦅</div>
              <h3 className="text-xl font-bold mb-1">Hang Gliding</h3>
              <p className="text-sm text-gray-300 mb-4">Tours</p>
              <Link
                href="/tours/hang-gliding"
                className="inline-flex items-center text-orange-500 group-hover:text-white transition-colors"
              >
                View Tours
                <ChevronRightIcon className="h-4 w-4 ml-1" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}