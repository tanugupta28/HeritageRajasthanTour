'use client';
import { useState } from 'react';
import PageHeader from '@/components/common/PageHeader';
import Navbar from '@/components/home/Navbar';
import Footer from '@/components/home/Footer';
import { ChevronDownIcon } from '@heroicons/react/24/outline';

const faqs = [
  {
    question: 'How do I book a tour?',
    answer: 'You can book a tour by visiting our tours page, selecting your preferred package, and clicking on "Book Now". Follow the simple steps to complete your booking.'
  },
  {
    question: 'What is your cancellation policy?',
    answer: 'Cancellations made 30 days before the tour start date are fully refundable. Cancellations within 15-30 days incur a 50% charge, and within 15 days are non-refundable.'
  },
  {
    question: 'Do you offer customized packages?',
    answer: 'Yes, we offer customized tour packages. Please contact us with your requirements and we will create a personalized itinerary for you.'
  },
  {
    question: 'Is travel insurance included?',
    answer: 'Travel insurance is not included in the package price but we strongly recommend purchasing it separately for your safety.'
  },
];

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <main>
        <Navbar />
      <PageHeader title="FAQ" breadcrumb="FAQ" />
      <section className="py-20 bg-white">
        <div className="container-custom max-w-3xl">
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="border border-gray-200 rounded-lg">
                <button
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  className="w-full flex justify-between items-center p-5 text-left"
                >
                  <span className="font-semibold text-gray-900">{faq.question}</span>
                  <ChevronDownIcon className={`h-5 w-5 transition-transform ${openIndex === index ? 'rotate-180' : ''}`} />
                </button>
                {openIndex === index && (
                  <div className="px-5 pb-5 text-gray-600">{faq.answer}</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}