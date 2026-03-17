import dbConnect from '@/lib/dbConnect';
import Tour from '@/models/Tour';
import Navbar from '@/components/home/Navbar';
import Footer from '@/components/home/Footer'
import PageHeader from '@/components/common/PageHeader';
import Link from 'next/link';
import { MapPinIcon, CalendarIcon, CurrencyRupeeIcon } from '@heroicons/react/24/outline';
import { notFound } from 'next/navigation';

// ✅ SEO ke liye generateMetadata (head issue fix)
export async function generateMetadata({ params }) {
  const { slug } = await params;
  await dbConnect();

  // Case-insensitive search for metadata
  const tour = await Tour.findOne({
    slug: { $regex: new RegExp(`^${slug}$`, 'i') },
    status: 'Active'
  }).lean();

  if (!tour) return { title: 'Tour Not Found' };

  return {
    title: tour.seoTitle || tour.tourName,
    description: tour.seoDescription || tour.tourDescription?.substring(0, 160),
    openGraph: {
      title: tour.tourName,
      description: tour.tourDescription?.substring(0, 160),
      images: [{ url: tour.featuredImage }],
    },
  };
}

export default async function TourDetail({ params }) {
  const { slug } = await params;
  await dbConnect();

  // Debug: development mode mein saare slugs console par print karo
  if (process.env.NODE_ENV === 'development') {
    const allTours = await Tour.find({}, 'slug tourName').lean();
    console.log('All tour slugs:', allTours.map(t => t.slug));
  }

  // ✅ Case-insensitive search with populate
  const tour = await Tour.findOne({
    slug: { $regex: new RegExp(`^${slug}$`, 'i') },
    status: 'Active'
  })
    .populate('destination', 'destinationName slug')
    .lean();

  if (!tour) {
    if (process.env.NODE_ENV === 'development') {
      console.error(`Tour with slug "${slug}" not found (case-insensitive search also failed).`);
    }
    notFound();
  }

  const formattedDate = tour.updatedAt
    ? new Date(tour.updatedAt).toISOString()
    : new Date().toISOString();

  return (
    <>
      <main>
        <Navbar />
        {/* Hero Section */}
        <section className="relative h-[70vh] overflow-hidden">
          <img
            src={tour.featuredImage}
            alt={tour.tourName}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/50"></div>
          <div className="absolute inset-0 flex items-center justify-center text-center text-white">
            <div className="max-w-4xl px-4">
              <h1 className="text-5xl md:text-6xl font-bold mb-4">{tour.tourName}</h1>
              <div className="flex items-center justify-center space-x-6 text-lg">
                <span className="flex items-center">
                  <CalendarIcon className="h-5 w-5 mr-2" />
                  {tour.duration}
                </span>
                <span className="flex items-center">
                  <MapPinIcon className="h-5 w-5 mr-2" />
                  {tour.destination?.destinationName || 'International'}
                </span>
                <span className="flex items-center">
                  <CurrencyRupeeIcon className="h-5 w-5 mr-2" />
                  ₹{tour.price.toLocaleString()} / person
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Tour Details */}
        <section className="py-16 bg-white">
          <div className="container-custom">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Main Content */}
              <div className="lg:col-span-2 space-y-8">
                <div>
                  <h2 className="text-3xl font-bold text-gray-900 mb-4">Tour Description</h2>
                  <div
                    className="prose max-w-none text-gray-600"
                    dangerouslySetInnerHTML={{ __html: tour.tourDescription }}
                  />
                </div>

                {tour.itinerary && (
                  <div>
                    <h2 className="text-3xl font-bold text-gray-900 mb-4">Itinerary</h2>
                    <div
                      className="prose max-w-none text-gray-600"
                      dangerouslySetInnerHTML={{ __html: tour.itinerary }}
                    />
                  </div>
                )}

                {tour.highlights && tour.highlights.length > 0 && (
                  <div>
                    <h2 className="text-3xl font-bold text-gray-900 mb-4">Highlights</h2>
                    <ul className="list-disc pl-5 space-y-2 text-gray-600">
                      {tour.highlights.map((item, i) => (
                        <li key={i}>{item}</li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {tour.inclusions && tour.inclusions.length > 0 && (
                    <div className="bg-green-50 p-6 rounded-xl">
                      <h3 className="text-xl font-bold text-green-700 mb-3">Inclusions</h3>
                      <ul className="space-y-2">
                        {tour.inclusions.map((item, i) => (
                          <li key={i} className="flex items-start">
                            <span className="text-green-500 mr-2">✓</span>
                            <span className="text-gray-700">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {tour.exclusions && tour.exclusions.length > 0 && (
                    <div className="bg-red-50 p-6 rounded-xl">
                      <h3 className="text-xl font-bold text-red-700 mb-3">Exclusions</h3>
                      <ul className="space-y-2">
                        {tour.exclusions.map((item, i) => (
                          <li key={i} className="flex items-start">
                            <span className="text-red-500 mr-2">✗</span>
                            <span className="text-gray-700">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>

              {/* Sidebar */}
              <div className="space-y-6">
                {/* Price Card */}
                <div className="bg-gray-50 rounded-xl p-6 text-center">
                  <span className="text-sm text-gray-500">Price starts from</span>
                  <div className="text-4xl font-bold text-orange-500 my-2">
                    ₹{tour.price.toLocaleString()}
                  </div>
                  <span className="text-sm text-gray-500">per person</span>
                  <Link
                    href={`/enquire?tour=${tour._id}`}
                    className="block w-full mt-4 bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 px-4 rounded-lg"
                  >
                    Book Now
                  </Link>
                </div>

                {/* Quick Info */}
                <div className="bg-gray-50 rounded-xl p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">Quick Info</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between border-b pb-2">
                      <span className="text-gray-600">Duration</span>
                      <span className="font-semibold">{tour.duration}</span>
                    </div>
                    <div className="flex justify-between border-b pb-2">
                      <span className="text-gray-600">Destination</span>
                      <span className="font-semibold">{tour.destination?.destinationName}</span>
                    </div>
                    <div className="flex justify-between border-b pb-2">
                      <span className="text-gray-600">Availability</span>
                      <span className="font-semibold text-green-600">Available</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <Footer/>
      </main>
    </>
  );
}