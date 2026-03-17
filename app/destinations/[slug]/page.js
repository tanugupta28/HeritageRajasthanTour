import dbConnect from '@/lib/dbConnect';
import Destination from '@/models/Destination';
import Navbar from '@/components/home/Navbar';
import Tour from '@/models/Tour';
import Footer from '@/components/home/Footer';
import PageHeader from '@/components/common/PageHeader';
import Link from 'next/link';
import { MapPinIcon } from '@heroicons/react/24/outline';
import { notFound } from 'next/navigation';

// ✅ SEO Metadata
export async function generateMetadata({ params }) {
  const { slug } = await params;
  await dbConnect();

  // Case-insensitive search for metadata
  const destination = await Destination.findOne({
    slug: { $regex: new RegExp(`^${slug}$`, 'i') },
    // status: 'Active'   // agar status field ho to add karein
  }).lean();

  if (!destination) return { title: 'Destination Not Found' };

  return {
    title: destination.seoTitle || destination.destinationName,
    description: destination.seoDescription || destination.shortTagline || `Explore ${destination.destinationName} with our exclusive tours.`,
    openGraph: {
      title: destination.destinationName,
      description: destination.shortTagline || `Discover ${destination.destinationName}`,
      images: [{ url: destination.featuredImage || '/images/default.jpg' }],
    },
  };
}

export default async function DestinationDetail({ params }) {
  const { slug } = await params;
  await dbConnect();

  // Debug: development mode mein saare slugs console par print karo
  if (process.env.NODE_ENV === 'development') {
    const allDests = await Destination.find({}, 'slug destinationName').lean();
    console.log('All destination slugs:', allDests.map(d => d.slug));
  }

  // ✅ Case-insensitive search with optional status filter
  const destination = await Destination.findOne({
    slug: { $regex: new RegExp(`^${slug}$`, 'i') },
    // status: 'Active'   // agar status field ho to uncomment karein
  }).lean();

  if (!destination) {
    if (process.env.NODE_ENV === 'development') {
      console.error(`Destination with slug "${slug}" not found.`);
    }
    notFound();
  }

  // Fetch tours for this destination
  const tours = await Tour.find({ destination: destination._id, status: 'Active' })
    .populate('destination', 'destinationName slug')
    .lean();

  return (
    <>
      <main>
        <Navbar />
        {/* Hero Section with Image */}
        <section className="relative h-[60vh] overflow-hidden">
          <img
            src={destination.bannerImage || destination.featuredImage}
            alt={destination.destinationName}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/50"></div>
          <div className="absolute inset-0 flex items-center justify-center text-center text-white">
            <div className="max-w-4xl px-4">
              <h1 className="text-5xl md:text-6xl font-bold mb-4">{destination.destinationName}</h1>
              {destination.shortTagline && (
                <p className="text-xl text-gray-200 mb-6">{destination.shortTagline}</p>
              )}
              <div className="flex items-center justify-center space-x-6">
                <span className="flex items-center">
                  <MapPinIcon className="h-5 w-5 mr-1" />
                  {[destination.city, destination.state, destination.country].filter(Boolean).join(', ')}
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Description Section */}
        <section className="py-16 bg-white">
          <div className="container-custom">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2">
                <h2 className="text-3xl font-bold text-gray-900 mb-6">About {destination.destinationName}</h2>
                <div
                  className="prose max-w-none text-gray-600"
                  dangerouslySetInnerHTML={{ __html: destination.description }}
                />
              </div>
              <div className="space-y-6">
                {/* Quick Info Card */}
                <div className="bg-gray-50 rounded-xl p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">Quick Info</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between border-b pb-2">
                      <span className="text-gray-600">Country</span>
                      <span className="font-semibold">{destination.country || 'India'}</span>
                    </div>
                    <div className="flex justify-between border-b pb-2">
                      <span className="text-gray-600">State</span>
                      <span className="font-semibold">{destination.state || 'N/A'}</span>
                    </div>
                    <div className="flex justify-between border-b pb-2">
                      <span className="text-gray-600">City</span>
                      <span className="font-semibold">{destination.city || 'N/A'}</span>
                    </div>
                  </div>
                </div>
                {/* Enquiry Card */}
                <div className="bg-orange-50 rounded-xl p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">Interested in this destination?</h3>
                  <Link
                    href={`/enquire?destination=${destination._id}`}
                    className="block w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 px-4 rounded-lg text-center transition-colors"
                  >
                    Enquire Now
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Tours in this destination */}
        {tours.length > 0 && (
          <section className="py-16 bg-gray-50">
            <div className="container-custom">
              <h2 className="text-3xl font-bold text-gray-900 mb-8">
                Tours in {destination.destinationName}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {tours.map((tour) => (
                  <Link
                    key={tour._id}
                    href={`/tours/${tour.slug}`}
                    className="group bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow"
                  >
                    <div className="relative h-48 overflow-hidden">
                      <img
                        src={tour.featuredImage}
                        alt={tour.tourName}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute top-4 left-4 bg-orange-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                        {tour.duration}
                      </div>
                    </div>
                    <div className="p-5">
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">{tour.tourName}</h3>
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
        )}
        <Footer />
      </main>
    </>
  );
}