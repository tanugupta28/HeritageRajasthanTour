'use client';
import { useState, useEffect } from 'react';
import PageHeader from '@/components/common/PageHeader';
import Navbar from '@/components/home/Navbar';
import Footer from '@/components/home/Footer'
import { XMarkIcon } from '@heroicons/react/24/outline';

export default function GalleryPage() {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(null);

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

  const fallbackImages = [
    { _id: '1', image: '/images/gallery/1.jpg', title: 'Gallery 1' },
    { _id: '2', image: '/images/gallery/2.jpg', title: 'Gallery 2' },
    { _id: '3', image: '/images/gallery/3.jpg', title: 'Gallery 3' },
    { _id: '4', image: '/images/gallery/4.jpg', title: 'Gallery 4' },
    { _id: '5', image: '/images/gallery/5.jpg', title: 'Gallery 5' },
    { _id: '6', image: '/images/gallery/6.jpg', title: 'Gallery 6' },
  ];

  const displayImages = images.length > 0 ? images : fallbackImages;

  if (loading) {
    return (
      <main>
        <PageHeader title="Gallery" breadcrumb="Gallery" />
        <section className="py-20 bg-white">
          <div className="container-custom">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="h-48 bg-gray-200 rounded-xl animate-pulse"></div>
              ))}
            </div>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main>
      <PageHeader title="Gallery" breadcrumb="Gallery" />
      <section className="py-20 bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {displayImages.map((item) => (
              <div
                key={item._id}
                onClick={() => setSelectedImage(item)}
                className="relative h-48 cursor-pointer group overflow-hidden rounded-xl"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="text-white text-lg font-semibold">View</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4">
          <button
            onClick={() => setSelectedImage(null)}
            className="absolute top-4 right-4 text-white hover:text-orange-500"
          >
            <XMarkIcon className="h-8 w-8" />
          </button>
          <img src={selectedImage.image} alt={selectedImage.title} className="max-h-full max-w-full object-contain" />
        </div>
      )}
      <Footer/>
    </main>
  );
}