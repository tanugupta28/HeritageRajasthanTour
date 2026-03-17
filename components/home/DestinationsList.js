'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { MapPinIcon } from '@heroicons/react/24/outline';

export default function DestinationsList() {
  const [destinations, setDestinations] = useState([]);
  const [tourCounts, setTourCounts] = useState({});
  const [loading, setLoading] = useState(true);
  const [imageErrors, setImageErrors] = useState({});

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const destResponse = await fetch('/api/web/destinations');
      const destData = await destResponse.json();

      const toursResponse = await fetch('/api/web/tours');
      const toursData = await toursResponse.json();

      const counts = {};
      toursData.forEach(tour => {
        const destId = tour.destination?._id || tour.destination;
        if (destId) {
          counts[destId] = (counts[destId] || 0) + 1;
        }
      });

      setDestinations(destData);
      setTourCounts(counts);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleImageError = (destId) => {
    setImageErrors(prev => ({ ...prev, [destId]: true }));
  };

  const getImageUrl = (dest) => {
    if (imageErrors[dest._id]) {
      return `https://placehold.co/600x400/orange/white?text=${dest.destinationName}`;
    }
    return dest.featuredImage || `https://placehold.co/600x400/gray/white?text=${dest.destinationName}`;
  };

  const defaultDestinations = [
    { _id: '1', destinationName: 'Spain', country: 'Europe' },
    { _id: '2', destinationName: 'Thailand', country: 'Asia' },
    { _id: '3', destinationName: 'Africa', country: 'Africa' },
    { _id: '4', destinationName: 'Australia', country: 'Oceania' },
    { _id: '5', destinationName: 'Switzerland', country: 'Europe' },
    { _id: '6', destinationName: 'Italy', country: 'Europe' },
  ];

  const displayDestinations = destinations.length > 0 ? destinations : defaultDestinations;

  if (loading) {
    return (
      <section className="py-20 bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-12">
            <span className="text-orange-500 font-semibold uppercase tracking-wider">Destination lists</span>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-2">Go Exotic Places</h2>
            <p className="text-gray-600 mt-4 max-w-2xl mx-auto">Explore the most beautiful and exotic destinations around the world</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="bg-white rounded-xl shadow-md overflow-hidden animate-pulse">
                <div className="h-64 bg-gray-300"></div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-20 bg-gray-50">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="text-orange-500 font-semibold uppercase tracking-wider">Destination lists</span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-2">Go Exotic Places</h2>
          <p className="text-gray-600 mt-4 max-w-2xl mx-auto">Explore the most beautiful and exotic destinations around the world</p>
        </div>

        {/* Destinations Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayDestinations.map((dest) => {
            const tourCount = tourCounts[dest._id] || Math.floor(Math.random() * 10) + 1;
            const imageUrl = getImageUrl(dest);

            return (
              <Link
                key={dest._id}
                href={`/destinations/${dest.slug || dest.destinationName.toLowerCase().replace(/\s+/g, '-')}`}
                className="group relative block rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden"
              >
                {/* Image Container - Fixed height 256px (h-64) */}
                <div className="relative h-64 overflow-hidden">

  <img
    src={imageUrl}
    alt={dest.destinationName}
    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
    onError={() => handleImageError(dest._id)}
  />

  {/* Sliding Overlay */}
  <div className="absolute inset-0 bg-[rgba(0,0,0,0.4)] translate-y-[-100%] group-hover:translate-y-0 transition-transform duration-500"></div>

  {/* Destination Name */}
  <div className="absolute bottom-4 left-4 text-white z-10">
    <h3 className="text-2xl font-bold">{dest.destinationName}</h3>

    <div className="flex items-center text-sm text-gray-200">
      <MapPinIcon className="h-4 w-4 mr-1" />
      <span>{dest.country || dest.state || 'International'}</span>
    </div>
  </div>

  {/* Tour Badge */}
  <div className="absolute top-4 right-4 bg-orange-500 text-white text-sm font-bold px-3 py-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
    {tourCount} {tourCount === 1 ? 'TOUR' : 'TOURS'}
  </div>

</div>
              </Link>
            );
          })}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <Link href="/destinations" className="inline-block bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 px-8 rounded-full transition-colors">
            View All Destinations
          </Link>
        </div>
      </div>
    </section>
  );
}