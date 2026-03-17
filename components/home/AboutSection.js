import Link from 'next/link';
import { CheckBadgeIcon, GlobeAltIcon, UserGroupIcon } from '@heroicons/react/24/outline';

export default function AboutSection() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Image */}
          <div className="relative">
            <div className="relative h-[600px] rounded-2xl overflow-hidden">
              <img
                src="/images/about/about.png"
                alt="About Tevily"
                className="w-full h-full object-cover"
              />
            </div>
            
            {/* Experience Badge */}
            {/* <div className="absolute -bottom-6 -right-6 bg-orange-500 text-white p-8 rounded-2xl">
              <span className="text-5xl font-bold block">15+</span>
              <span className="text-lg">Years of Experience</span>
            </div> */}
          </div>

          {/* Right Column - Content */}
          <div>
            <span className="section-subtitle">Get to know us</span>
            <h2 className="section-title">
              Plan Your Trip with <span className="text-orange-500">Heritage Rajasthan Tour</span>
            </h2>
            
            <p className="text-gray-600 mb-8">
              There are many variations of passages of available but the majority have suffered 
              alteration in some form, by injected hum randomised words which don't look even slightly.
            </p>

            {/* Features List */}
            <div className="space-y-4 mb-8">
              {[
                'Invest in your simply neighborhood',
                'Support people in free text extreme need',
                'Largest global industrial business community'
              ].map((feature, index) => (
                <div key={index} className="flex items-start">
                  <CheckBadgeIcon className="h-6 w-6 text-orange-500 mr-3 flex-shrink-0" />
                  <span className="text-gray-700">{feature}</span>
                </div>
              ))}
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 mb-8">
              <div>
                <div className="flex items-center text-orange-500 mb-2">
                  <GlobeAltIcon className="h-8 w-8" />
                </div>
                <div className="text-2xl font-bold text-gray-900">125+</div>
                <div className="text-sm text-gray-600">Destinations</div>
              </div>
              <div>
                <div className="flex items-center text-orange-500 mb-2">
                  <UserGroupIcon className="h-8 w-8" />
                </div>
                <div className="text-2xl font-bold text-gray-900">15k+</div>
                <div className="text-sm text-gray-600">Happy Customers</div>
              </div>
              <div>
                <div className="flex items-center text-orange-500 mb-2">
                  <svg className="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div className="text-2xl font-bold text-gray-900">250+</div>
                <div className="text-sm text-gray-600">Tour Packages</div>
              </div>
            </div>

            <Link
              href="/about"
              className="inline-block bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 px-8 rounded-full transition-colors"
            >
              Book With Us Now
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}