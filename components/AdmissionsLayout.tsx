import React, { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

interface AdmissionsLayoutProps {
  title: string;
  subtitle: string;
  icon: any;
  children: React.ReactNode;
}

export const AdmissionsLayout: React.FC<AdmissionsLayoutProps> = ({ title, subtitle, icon: Icon, children }) => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [title]);

  return (
    <div className="pt-16 md:pt-20 min-h-screen bg-white">
      {/* Dynamic Admission Banner */}
      <div className="bg-primary py-12 md:py-16 border-b border-primary/10">
        <div className="container mx-auto px-6 text-white">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-white/70 text-xs font-semibold uppercase tracking-wider mb-5">
            <Link to="/" className="hover:text-white transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <Link to="/admissions" className="hover:text-white transition-colors">Admissions</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-secondary">{title}</span>
          </nav>
          <div className="flex flex-col md:flex-row items-start md:items-center gap-5">
            <div className="w-12 h-12 md:w-14 md:h-14 bg-white/10 rounded-xl flex items-center justify-center text-secondary border border-white/15 shrink-0">
              <Icon className="w-6 h-6 md:w-7 md:h-7" />
            </div>
            <div className="space-y-1.5">
              <h1 className="text-3xl md:text-5xl font-serif font-bold leading-tight">{title}</h1>
              <p className="text-base md:text-lg text-white/80 max-w-2xl">{subtitle}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Centered Content Section */}
      <div className="container mx-auto px-6 py-12 md:py-16">
        <div className="max-w-5xl mx-auto">
          <div className="fade-in-up">
            {children}
          </div>
          
          <div className="mt-14 pt-8 border-t border-gray-200 flex flex-col sm:flex-row justify-between items-center gap-4">
            <Link 
              to="/admissions" 
              className="inline-flex items-center gap-2 text-primary font-semibold text-xs uppercase tracking-wider hover:text-secondary transition-colors"
            >
              <ChevronRight className="w-4 h-4 rotate-180" /> Admission Overview
            </Link>
            <Link 
              to="/admissions/enquiry" 
              className="bg-primary text-white px-7 py-3 rounded-lg font-semibold text-xs uppercase tracking-wider hover:bg-secondary transition-colors shadow-sm"
            >
              Start Your Application
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};