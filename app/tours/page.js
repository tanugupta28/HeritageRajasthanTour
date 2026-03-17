import dbConnect from '@/lib/dbConnect';
import Tour from '@/models/Tour';
import PageHeader from '@/components/common/PageHeader';
import Navbar from '@/components/home/Navbar';
import Footer from '@/components/home/Footer';
import Link from 'next/link';
import { MapPinIcon, ClockIcon } from '@heroicons/react/24/outline';
import { StarIcon } from '@heroicons/react/24/solid';

export default async function ToursPage() {
  await dbConnect();
  const tours = await Tour.find({ status: 'Active' })
    .populate('destination', 'destinationName slug')
    .sort({ createdAt: -1 });

  return (
    <main>
        <Navbar />
      <PageHeader title="Tours" breadcrumb="Tours" />
      <section className="py-20 bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {tours.map((tour) => (
              <Link
                key={tour._id}
                href={`/tours/${tour.slug}`}
                className="group bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={tour.featuredImage}
                    alt={tour.tourName}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute top-4 left-4 bg-orange-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                    {tour.duration}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{tour.tourName}</h3>
                  <div className="flex items-center text-gray-500 text-sm mb-3">
                    <MapPinIcon className="h-4 w-4 mr-1" />
                    <span>{tour.destination?.destinationName || 'International'}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-orange-500">₹{tour.price.toLocaleString()}</span>
                    <span className="text-sm text-gray-500">/ person</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}