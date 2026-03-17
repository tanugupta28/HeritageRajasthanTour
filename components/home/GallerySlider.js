'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

export default function GallerySlider() {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchImages();
  }, []);

  const fetchImages = async () => {
    try {
      const res = await fetch('/api/web/gallery');
      const data = await res.json();
      setImages(data);
    } catch (error) {
      console.error('Error fetching gallery:', error);
    } finally {
      setLoading(false);
    }
  };

  // Fallback images (agar API fail ho to)
  const fallbackImages = [
    { _id: '1', image: '/images/gallery/1.jpg', title: 'Destination 1' },
    { _id: '2', image: '/images/gallery/2.jpg', title: 'Destination 2' },
    { _id: '3', image: '/images/gallery/3.jpg', title: 'Destination 3' },
    { _id: '4', image: '/images/gallery/4.jpg', title: 'Destination 4' },
    { _id: '5', image: '/images/gallery/5.jpg', title: 'Destination 5' },
  ];

  const displayImages = images.length > 0 ? images : fallbackImages;

  if (loading) {
    return (
      <section className="py-16 bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="h-48 bg-gray-200 rounded-xl animate-pulse"></div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 bg-[#f7f4ef]">
      <div className="container-custom">
        
        <Swiper
          modules={[Autoplay, Pagination]}
          spaceBetween={20}
          slidesPerView={2}
          breakpoints={{
            640: { slidesPerView: 3 },
            768: { slidesPerView: 4 },
            1024: { slidesPerView: 5 },
          }}
          autoplay={{
            delay: 1000, // 2 seconds
            disableOnInteraction: false,
          }}
          pagination={{
            clickable: true,
            el: '.gallery-pagination',
          }}
          loop={true}
          className="gallery-swiper"
        >
          {displayImages.map((item) => (
            <SwiperSlide key={item._id}>
              <div className="relative group h-48 rounded-xl overflow-hidden shadow-md">
                <img
                  src={item.image}
                  alt={item.title || 'Gallery image'}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                {/* Optional overlay with title */}
                {item.title && (
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="text-white font-semibold text-lg">{item.title}</span>
                  </div>
                )}
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

       
      </div>
    </section>
  );
}