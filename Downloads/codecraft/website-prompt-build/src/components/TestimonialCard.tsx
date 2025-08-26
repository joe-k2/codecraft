import React from 'react';
import { Card } from '@/components/ui/card';
import StarRating from './StarRating';

interface TestimonialCardProps {
  name: string;
  image: string;
  location: string;
  rating: number;
  testimonial: string;
  projectType: string;
}

const TestimonialCard: React.FC<TestimonialCardProps> = ({
  name,
  image,
  location,
  rating,
  testimonial,
  projectType
}) => {
  return (
    <Card className="p-6 bg-white h-full">
      <div className="flex items-start gap-4 mb-4">
        <img
          src={image}
          alt={name}
          className="w-12 h-12 rounded-full object-cover flex-shrink-0"
        />
        <div className="flex-1">
          <h4 className="font-semibold text-slate-900">{name}</h4>
          <p className="text-sm text-slate-600">{location}</p>
          <div className="flex items-center gap-2 mt-1">
            <StarRating rating={rating} size="sm" />
          </div>
        </div>
      </div>
      
      <blockquote className="text-slate-700 mb-3 italic">
        "{testimonial}"
      </blockquote>
      
      <div className="text-sm text-emerald-600 font-medium">
        {projectType}
      </div>
    </Card>
  );
};

export default TestimonialCard;