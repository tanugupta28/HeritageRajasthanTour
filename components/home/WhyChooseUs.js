import { 
  GlobeAltIcon, 
  PhoneIcon, 
  ShieldCheckIcon,
  MapIcon,
  CurrencyRupeeIcon,
  HeartIcon 
} from '@heroicons/react/24/outline';

export default function WhyChooseUs() {
  const benefits = [
    {
      icon: GlobeAltIcon,
      title: 'Professional and Certified',
      description: 'Lorem ipsum is simply free text dolor sit amet, consectetur notted.'
    },
    {
      icon: MapIcon,
      title: 'Get Instant Tour Bookings',
      description: 'Lorem ipsum is simply free text dolor sit amet, consectetur notted.'
    },
    {
      icon: ShieldCheckIcon,
      title: '100% Safety & Security',
      description: 'Lorem ipsum is simply free text dolor sit amet, consectetur notted.'
    },
    {
      icon: CurrencyRupeeIcon,
      title: 'Best Price Guarantee',
      description: 'Lorem ipsum is simply free text dolor sit amet, consectetur notted.'
    },
    {
      icon: PhoneIcon,
      title: '24/7 Customer Support',
      description: 'Lorem ipsum is simply free text dolor sit amet, consectetur notted.'
    },
    {
      icon: HeartIcon,
      title: 'Memorable Experiences',
      description: 'Lorem ipsum is simply free text dolor sit amet, consectetur notted.'
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="container-custom">
        <div className="text-center mb-12">
          <span className="section-subtitle">Our benefit lists</span>
          <h2 className="section-title">
            Why Choose <span className="text-orange-500">Heritage Rajasthan Tour ?</span>
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            There are many variations of passages of Lorem Ipsum is simply free text available 
            in the market for you, but the majority have suffered alteration in some form.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <div
                key={index}
                className="bg-white p-8 rounded-2xl shadow-md hover:shadow-lg transition-shadow"
              >
                <div className="w-16 h-16 bg-orange-100 rounded-2xl flex items-center justify-center mb-6">
                  <Icon className="h-8 w-8 text-orange-500" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {benefit.title}
                </h3>
                <p className="text-gray-600">
                  {benefit.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}