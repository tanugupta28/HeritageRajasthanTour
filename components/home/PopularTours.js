'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { StarIcon } from '@heroicons/react/24/solid';
import { MapPinIcon } from '@heroicons/react/24/outline';

export default function PopularTours() {
  const [tours, setTours] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTours();
  }, []);

  const fetchTours = async () => {
    try {
      const response = await fetch('/api/web/tours');
      const data = await response.json();
      setTours(data);
    } catch (error) {
      console.error('Error fetching tours:', error);
    } finally {
      setLoading(false);
    }
  };

  // Fallback data if API fails
  const defaultTours = [
    {
      _id: '1',
      tourName: 'National Park 2 Days Tour',
      location: 'Los Angeles, USA',
      duration: '3 Days',
      price: 1870,
      rating: 8.0,
      reviews: 124,
      image: '/images/tours/national-park.jpg',
      tagline: '3DAYS12+LOSANGELES',
    },
    {
      _id: '2',
      tourName: 'Dark Forest Adventure',
      location: 'Amazon, Brazil',
      duration: '4 Days',
      price: 1870,
      rating: 8.0,
      reviews: 98,
      image: '/images/tours/dark-forest.jpg',
      tagline: '3DAYS12+LOSANGELES',
    },
    {
      _id: '3',
      tourName: 'Discover Depth of Beach',
      location: 'Maldives',
      duration: '5 Days',
      price: 1870,
      rating: 8.0,
      reviews: 156,
      image: '/images/tours/beach.jpg',
      tagline: '3DAYS12+LOSANGELES',
    },
    {
      _id: '4',
      tourName: 'Moscow Red City Land',
      location: 'Moscow, Russia',
      duration: '6 Days',
      price: 1870,
      rating: 8.0,
      reviews: 87,
      image: '/images/tours/moscow.jpg',
      tagline: '3DAYS12+LOSANGELES',
    },
  ];

  const displayTours = tours.length > 0 ? tours : defaultTours;

  if (loading) {
    return (
      <section className="py-20 bg-white">
        <div className="container-custom">
          <div className="text-center mb-12">
            <span className="text-orange-500 font-semibold uppercase tracking-wider">Featured tours</span>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-2">Most Popular Tours</h2>
            <p className="text-gray-600 mt-4 max-w-2xl mx-auto">Are you ready to travel? Discover our most loved tour packages</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="bg-white rounded-2xl shadow-lg overflow-hidden animate-pulse">
                <div className="h-48 bg-gray-300"></div>
                <div className="p-5 space-y-3">
                  <div className="h-4 bg-gray-200 rounded w-1/3"></div>
                  <div className="h-6 bg-gray-200 rounded w-3/4"></div>
                  <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                  <div className="h-8 bg-gray-200 rounded w-full"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-20 bg-white">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="text-orange-500 font-semibold uppercase tracking-wider">Featured tours</span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-2">Most Popular Tours</h2>
          <p className="text-gray-600 mt-4 max-w-2xl mx-auto">Are you ready to travel? Discover our most loved tour packages</p>
        </div>

        {/* Tours Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {displayTours.map((tour) => (
            <div
              key={tour._id}
              className="group bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300"
            >
              {/* Image Container */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={tour.image || '/images/placeholder-tour.jpg'}
                  alt={tour.tourName}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                {/* Badge on image */}
              
              </div>

              {/* Content */}
              <div className="p-5">
                {/* Rating Row */}
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center">
                    <span className="text-lg font-bold text-gray-900 mr-1">{tour.rating?.toFixed(1)}</span>
                    <span className="text-sm text-gray-500">Superb</span>
                  </div>
                  
                </div>

                {/* Tour Name */}
                <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-1">
                  {tour.tourName}
                </h3>

                {/* Location */}
                <div className="flex items-center text-gray-500 text-sm mb-3">
                  <MapPinIcon className="h-4 w-4 mr-1 flex-shrink-0" />
                  <span className="truncate">{tour.location || 'International'}</span>
                </div>

                {/* Price */}
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <span className="text-2xl font-bold text-orange-500">
                      ₹{tour.price?.toLocaleString()}
                    </span>
                    <span className="text-sm text-gray-500 ml-1">/ Per Person</span>
                  </div>
                  
                </div>

                {/* Tagline (like 3DAYS12+LOSANGELES) */}
                <div className="text-xs text-gray-400 font-medium mt-1">
                  {tour.duration?.replace(' ', '').toUpperCase()}+{tour.location?.split(',')[0]?.toUpperCase().replace(/\s/g, '')}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <Link
            href="/tours"
            className="inline-block bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 px-8 rounded-full transition-colors"
          >
            View All Tours
          </Link>
        </div>
      </div>
    </section>
  );
}