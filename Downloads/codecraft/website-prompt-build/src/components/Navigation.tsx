import React, { useState } from 'react';
import { Button } from '@/components/ui/button';

const Navigation: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="bg-white shadow-sm border-b sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <h1 className="text-2xl font-bold text-slate-900">
              Code<span className="text-emerald-600">Craft</span>
            </h1>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              <a href="#" className="text-slate-700 hover:text-emerald-600 px-3 py-2 text-sm font-medium transition-colors">
                Find Fundi
              </a>
              <a href="#" className="text-slate-700 hover:text-emerald-600 px-3 py-2 text-sm font-medium transition-colors">
                Post Job
              </a>
              <a href="#" className="text-slate-700 hover:text-emerald-600 px-3 py-2 text-sm font-medium transition-colors">
                Pricing
              </a>
              <a href="#" className="text-slate-700 hover:text-emerald-600 px-3 py-2 text-sm font-medium transition-colors">
                About
              </a>
              <a href="#" className="text-slate-700 hover:text-emerald-600 px-3 py-2 text-sm font-medium transition-colors">
                Contact
              </a>
            </div>
          </div>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center space-x-3">
            <Button variant="outline" size="sm">
              Sign In
            </Button>
            <Button size="sm" className="bg-emerald-600 hover:bg-emerald-700">
              Get Started
            </Button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-slate-700 hover:text-emerald-600 p-2"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 border-t">
              <a href="#" className="text-slate-700 hover:text-emerald-600 block px-3 py-2 text-base font-medium">
                Find Fundi
              </a>
              <a href="#" className="text-slate-700 hover:text-emerald-600 block px-3 py-2 text-base font-medium">
                Post Job
              </a>
              <a href="#" className="text-slate-700 hover:text-emerald-600 block px-3 py-2 text-base font-medium">
                Pricing
              </a>
              <a href="#" className="text-slate-700 hover:text-emerald-600 block px-3 py-2 text-base font-medium">
                About
              </a>
              <a href="#" className="text-slate-700 hover:text-emerald-600 block px-3 py-2 text-base font-medium">
                Contact
              </a>
              <div className="flex flex-col space-y-2 px-3 pt-3">
                <Button variant="outline" size="sm">
                  Sign In
                </Button>
                <Button size="sm" className="bg-emerald-600 hover:bg-emerald-700">
                  Get Started
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;