import PageHeader from '@/components/common/PageHeader';
import Image from 'next/image';
import Navbar from '@/components/home/Navbar';
import Footer from '@/components/home/Footer'

const teamMembers = [
  { name: 'John Doe', role: 'CEO & Founder', image: '/images/team/1.jpg' },
  { name: 'Jane Smith', role: 'Tour Manager', image: '/images/team/2.jpg' },
  { name: 'Mike Johnson', role: 'Travel Consultant', image: '/images/team/3.jpg' },
  { name: 'Sarah Williams', role: 'Customer Support', image: '/images/team/4.jpg' },
];

export default function TeamPage() {
  return (
    <main>
        <Navbar />
      <PageHeader title="Our Team" breadcrumb="Our Team" />
      <section className="py-20 bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, i) => (
              <div key={i} className="text-center">
                <div className="w-48 h-48 mx-auto mb-4 rounded-full overflow-hidden border-4 border-orange-100">
                  <img src={member.image} alt={member.name} className="w-full h-full object-cover" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">{member.name}</h3>
                <p className="text-orange-500">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}