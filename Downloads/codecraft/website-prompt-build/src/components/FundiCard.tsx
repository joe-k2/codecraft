import React from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import StarRating from './StarRating';

interface FundiCardProps {
  name: string;
  image: string;
  skills: string[];
  rating: number;
  reviewCount: number;
  hourlyRate: number;
  location: string;
  verified?: boolean;
}

const FundiCard: React.FC<FundiCardProps> = ({
  name,
  image,
  skills,
  rating,
  reviewCount,
  hourlyRate,
  location,
  verified = false
}) => {
  return (
    <Card className="p-6 hover:shadow-lg transition-shadow duration-300 bg-white">
      <div className="flex flex-col items-center text-center">
        <div className="relative mb-4">
          <img
            src={image}
            alt={name}
            className="w-20 h-20 rounded-full object-cover"
          />
          {verified && (
            <div className="absolute -top-1 -right-1 bg-emerald-500 rounded-full p-1">
              <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
            </div>
          )}
        </div>
        
        <h3 className="font-semibold text-lg text-slate-900 mb-1">{name}</h3>
        <p className="text-sm text-slate-600 mb-3">{location}</p>
        
        <div className="flex items-center gap-2 mb-3">
          <StarRating rating={rating} size="sm" />
          <span className="text-sm text-slate-600">({reviewCount})</span>
        </div>
        
        <div className="flex flex-wrap gap-1 mb-4 justify-center">
          {skills.slice(0, 2).map((skill, index) => (
            <Badge key={index} variant="secondary" className="text-xs">
              {skill}
            </Badge>
          ))}
          {skills.length > 2 && (
            <Badge variant="outline" className="text-xs">
              +{skills.length - 2}
            </Badge>
          )}
        </div>
        
        <div className="text-center mb-4">
          <span className="text-2xl font-bold text-emerald-600">KSh {hourlyRate}</span>
          <span className="text-sm text-slate-600">/hour</span>
        </div>
        
        <Button className="w-full bg-emerald-600 hover:bg-emerald-700">
          Request Quote
        </Button>
      </div>
    </Card>
  );
};

export default FundiCard;