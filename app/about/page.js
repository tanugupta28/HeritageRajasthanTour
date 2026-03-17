import PageHeader from '@/components/common/PageHeader';
import Image from 'next/image';
import { CheckBadgeIcon } from '@heroicons/react/24/outline';
import Navbar from '@/components/home/Navbar'
export default function AboutPage() {
  return (
    <main>
        <Navbar />
      <PageHeader title="About Us" breadcrumb="About Us" />
      <section className="py-20 bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <img
                src="/images/about/about.jpg"
                alt="About Us"
                className="rounded-2xl shadow-lg"
              />
            </div>
            <div>
              <span className="text-orange-500 font-semibold uppercase tracking-wider">About Company</span>
              <h2 className="text-4xl font-bold text-gray-900 mt-2 mb-6">World Leading Tour Booking Platform</h2>
              <p className="text-gray-600 mb-6">
                There are many variations of passages of available but the majority have suffered alteration in some form, by injected hum randomised words which don't look even slightly.
              </p>
              <div className="space-y-4">
                {['Professional and Certified', 'Get Instant Tour Bookings', '24/7 Customer Support'].map((item, i) => (
                  <div key={i} className="flex items-center">
                    <CheckBadgeIcon className="h-6 w-6 text-orange-500 mr-3" />
                    <span className="text-gray-700">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}