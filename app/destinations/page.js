import dbConnect from '@/lib/dbConnect';
import Destination from '@/models/Destination';
import PageHeader from '@/components/common/PageHeader';
import Navbar from '@/components/home/Navbar';
import Footer from '@/components/home/Footer';
import Link from 'next/link';
import { MapPinIcon } from '@heroicons/react/24/outline';

export default async function DestinationsPage() {
  await dbConnect();
  const destinations = await Destination.find({ status: 'Active' }).sort({ createdAt: -1 });

  return (
    <main>
        <Navbar />
      <PageHeader title="Destinations" breadcrumb="Destinations" />
      <section className="py-20 bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {destinations.map((dest) => (
              <Link
                key={dest._id}
                href={`/destinations/${dest.slug}`}
                className="group relative block bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
              >
                <div className="relative h-64">
                  <img
                    src={dest.featuredImage}
                    alt={dest.destinationName}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
                  <div className="absolute bottom-4 left-4 text-white">
                    <h3 className="text-2xl font-bold">{dest.destinationName}</h3>
                    <div className="flex items-center text-sm text-gray-200">
                      <MapPinIcon className="h-4 w-4 mr-1" />
                      <span>{dest.state || dest.country || 'India'}</span>
                    </div>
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