'use client';
import { useState, useEffect } from 'react';
import { StarIcon } from '@heroicons/react/24/solid';

export default function Testimonials() {

  const [testimonials, setTestimonials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [slide, setSlide] = useState(0);

  useEffect(() => {
    fetchTestimonials();
  }, []);

  useEffect(() => {

    if (testimonials.length === 0) return;

    const totalSlides = Math.ceil(testimonials.length / 3);

    const interval = setInterval(() => {
      setSlide((prev) => (prev + 1) % totalSlides);
    }, 2000);

    return () => clearInterval(interval);

  }, [testimonials]);

  const fetchTestimonials = async () => {
    try {
      const res = await fetch('/api/web/testimonials');
      const data = await res.json();
      setTestimonials(data);
    } catch (error) {
      console.log("Fetch error", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="text-center py-20">Loading Testimonials...</div>;
  }

  const start = slide * 3;
  const visible = testimonials.slice(start, start + 3);

  return (
    <section className="py-24 bg-[#f7f4ef]">
      <div className="max-w-6xl mx-auto px-6">

        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-orange-500 font-semibold uppercase tracking-widest">
            TESTIMONIALS & REVIEWS
          </span>

          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-3">
            What They're Saying
          </h2>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-10">

          {visible.map((testimonial) => (

            <div key={testimonial._id} className="relative text-center">

              {/* Image */}
              <div className="absolute -top-12 left-1/2 -translate-x-1/2">
                <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-white shadow-lg">

                  <img
                    src={testimonial.photo}
                    alt={testimonial.clientName}
                    className="w-full h-full object-cover"
                  />

                </div>
              </div>

              {/* Card */}
              <div className="bg-white rounded-xl shadow-lg pt-16 pb-10 px-8">

                {/* Stars */}
                <div className="flex justify-center mb-4">
                  {[...Array(testimonial.rating || 5)].map((_, i) => (
                    <StarIcon key={i} className="h-5 w-5 text-yellow-400" />
                  ))}
                </div>

                {/* Review */}
                <p className="text-gray-600 leading-relaxed mb-6">
                  {testimonial.review}
                </p>

                {/* Name */}
                <h4 className="text-lg font-bold text-gray-900">
                  {testimonial.clientName}
                </h4>

                {/* Role */}
                <p className="text-orange-500 text-sm font-semibold tracking-wider">
                  {testimonial.role || "CUSTOMER"}
                </p>

              </div>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
}