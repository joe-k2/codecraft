import React from 'react';
import TestimonialCard from './TestimonialCard';

const TestimonialsSection: React.FC = () => {
  const testimonials = [
    {
      name: "Mary Wanjiku",
      image: "https://d64gsuwffb70l.cloudfront.net/68ada497c0f32500f2870767_1756210372585_bad7d83c.webp",
      location: "Kiambu, Kenya",
      rating: 5,
      testimonial: "John did an amazing job on our foundation. Professional, punctual, and the quality exceeded our expectations. Highly recommend!",
      projectType: "Foundation Work"
    },
    {
      name: "Robert Kamau",
      image: "https://d64gsuwffb70l.cloudfront.net/68ada497c0f32500f2870767_1756210374510_9718401d.webp",
      location: "Nairobi, Kenya",
      rating: 5,
      testimonial: "Found the perfect fundi through CodeCraft. The tiling work was flawless and completed on time. Great platform!",
      projectType: "Bathroom Tiling"
    },
    {
      name: "Grace Akinyi",
      image: "https://d64gsuwffb70l.cloudfront.net/68ada497c0f32500f2870767_1756210376270_19e2f64b.webp",
      location: "Mombasa, Kenya",
      rating: 5,
      testimonial: "Excellent service! The fundi was skilled, honest about pricing, and delivered beautiful stonework for our garden wall.",
      projectType: "Stone Wall Construction"
    },
    {
      name: "Michael Otieno",
      image: "https://d64gsuwffb70l.cloudfront.net/68ada497c0f32500f2870767_1756210378001_16c8102b.webp",
      location: "Kisumu, Kenya",
      rating: 5,
      testimonial: "CodeCraft made it so easy to find a reliable fundi. The plastering work was done perfectly and within budget.",
      projectType: "House Plastering"
    }
  ];

  return (
    <section className="py-16 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            What Our Clients Say
          </h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Join thousands of satisfied customers who found their perfect fundi through CodeCraft
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard key={index} {...testimonial} />
          ))}
        </div>
        
        <div className="text-center mt-12">
          <div className="inline-flex items-center gap-4 bg-white rounded-lg p-6 shadow-sm">
            <div className="text-3xl font-bold text-emerald-600">4.9</div>
            <div>
              <div className="flex text-yellow-400 mb-1">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-5 h-5 fill-current" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <div className="text-sm text-slate-600">Average rating from 2,500+ reviews</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;