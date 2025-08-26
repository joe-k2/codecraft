import React from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const PricingSection: React.FC = () => {
  const plans = [
    {
      name: "Free",
      price: "0",
      period: "forever",
      description: "Perfect for occasional projects",
      features: [
        "Post up to 2 jobs per month",
        "Basic fundi search",
        "Standard support",
        "Basic profile visibility"
      ],
      buttonText: "Get Started",
      popular: false
    },
    {
      name: "Pro",
      price: "2,500",
      period: "month",
      description: "Best for regular construction needs",
      features: [
        "Unlimited job postings",
        "Priority fundi matching",
        "24/7 premium support",
        "Verified badge",
        "Featured listing",
        "Advanced analytics",
        "Direct messaging",
        "Project management tools"
      ],
      buttonText: "Start Free Trial",
      popular: true
    }
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            Simple, Transparent Pricing
          </h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Choose the plan that works best for your construction projects
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {plans.map((plan, index) => (
            <Card key={index} className={`p-8 relative ${plan.popular ? 'ring-2 ring-emerald-500 shadow-lg' : 'shadow-sm'}`}>
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-emerald-500 text-white px-4 py-1 rounded-full text-sm font-medium">
                    Most Popular
                  </span>
                </div>
              )}
              
              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-slate-900 mb-2">{plan.name}</h3>
                <div className="mb-2">
                  <span className="text-4xl font-bold text-slate-900">KSh {plan.price}</span>
                  <span className="text-slate-600">/{plan.period}</span>
                </div>
                <p className="text-slate-600">{plan.description}</p>
              </div>
              
              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start gap-3">
                    <svg className="w-5 h-5 text-emerald-500 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span className="text-slate-700">{feature}</span>
                  </li>
                ))}
              </ul>
              
              <Button 
                className={`w-full ${plan.popular ? 'bg-emerald-600 hover:bg-emerald-700' : 'bg-slate-900 hover:bg-slate-800'}`}
              >
                {plan.buttonText}
              </Button>
            </Card>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <p className="text-slate-600 mb-4">
            All plans include our satisfaction guarantee and secure payment processing
          </p>
          <div className="flex justify-center items-center gap-6 text-sm text-slate-500">
            <span>✓ No setup fees</span>
            <span>✓ Cancel anytime</span>
            <span>✓ 14-day free trial</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PricingSection;