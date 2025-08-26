import React from 'react';
import FundiCard from './FundiCard';

const FeaturedFundis: React.FC = () => {
  const fundis = [
    {
      name: "John Mwangi",
      image: "https://d64gsuwffb70l.cloudfront.net/68ada497c0f32500f2870767_1756210369302_e96fa82a.webp",
      skills: ["Foundation", "Brick Laying", "Plastering"],
      rating: 4.9,
      reviewCount: 127,
      hourlyRate: 800,
      location: "Nairobi, Kenya",
      verified: true
    },
    {
      name: "Peter Kimani",
      image: "https://d64gsuwffb70l.cloudfront.net/68ada497c0f32500f2870767_1756210369302_e96fa82a.webp",
      skills: ["Tiling", "Stone Work"],
      rating: 4.8,
      reviewCount: 89,
      hourlyRate: 750,
      location: "Mombasa, Kenya",
      verified: true
    },
    {
      name: "Samuel Ochieng",
      image: "https://d64gsuwffb70l.cloudfront.net/68ada497c0f32500f2870767_1756210369302_e96fa82a.webp",
      skills: ["Plastering", "Painting", "Repairs"],
      rating: 4.7,
      reviewCount: 156,
      hourlyRate: 650,
      location: "Kisumu, Kenya",
      verified: false
    },
    {
      name: "David Mutua",
      image: "https://d64gsuwffb70l.cloudfront.net/68ada497c0f32500f2870767_1756210369302_e96fa82a.webp",
      skills: ["Foundation", "Stone Work"],
      rating: 5.0,
      reviewCount: 203,
      hourlyRate: 900,
      location: "Nakuru, Kenya",
      verified: true
    },
    {
      name: "James Kipchoge",
      image: "https://d64gsuwffb70l.cloudfront.net/68ada497c0f32500f2870767_1756210369302_e96fa82a.webp",
      skills: ["Brick Laying", "Tiling"],
      rating: 4.6,
      reviewCount: 74,
      hourlyRate: 700,
      location: "Eldoret, Kenya",
      verified: true
    },
    {
      name: "Francis Wanjiku",
      image: "https://d64gsuwffb70l.cloudfront.net/68ada497c0f32500f2870767_1756210369302_e96fa82a.webp",
      skills: ["Plastering", "Repairs", "Maintenance"],
      rating: 4.8,
      reviewCount: 112,
      hourlyRate: 600,
      location: "Thika, Kenya",
      verified: false
    }
  ];

  return (
    <section className="py-16 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            Featured Fundis
          </h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Meet our top-rated masonry experts ready to bring your construction dreams to life
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {fundis.map((fundi, index) => (
            <FundiCard key={index} {...fundi} />
          ))}
        </div>
        
        <div className="text-center">
          <button className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors">
            View All Fundis
          </button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedFundis;