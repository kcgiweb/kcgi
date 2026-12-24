import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  ClipboardCheck, 
  ShieldCheck, 
  FileText, 
  Send, 
  BookOpen,
  ChevronRight,
  ArrowRight,
  Globe,
  Award
} from 'lucide-react';
import { ACADEMIC_YEAR } from '../constants';

export const Admissions: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const categories = [
    {
      title: 'Guidelines',
      items: [
        { label: 'Admission Process', path: '/admissions/process', icon: ClipboardCheck, desc: 'Detailed step-by-step guidance for applicants.' },
        { label: 'Eligibility Criteria', path: '/admissions/eligibility', icon: ShieldCheck, desc: 'Academic requirements for all group institutions.' },
        { label: 'Required Documents', path: '/admissions/documents', icon: FileText, desc: 'A checklist for a valid and complete enrollment.' },
      ]
    },
    {
      title: 'Enrollment',
      items: [
        { label: 'Enquiry', path: '/admissions/enquiry', icon: Send, desc: 'Start your professional journey with our counselors.' },
        { label: 'Prospectus', path: '/admissions/prospectus', icon: BookOpen, desc: `Download our comprehensive ${ACADEMIC_YEAR} digital guides.` },
        { label: 'International', path: '/admissions/international', icon: Globe, desc: 'Dedicated support for global academic applicants.' },
      ]
    },
    {
      title: 'Opportunities',
      items: [
        { label: 'Fees Structure', path: '/admissions/fees', icon: Award, desc: 'Fee policy and how to get a course-wise fee breakup.' },
        { label: 'Scholarships', path: '/admissions/scholarships', icon: Award, desc: 'Merit and need-based financial assistance programs.' },
      ]
    }
  ];

  return (
    <div className="pt-16 md:pt-20 min-h-screen bg-white">
      {/* Banner */}
      <div className="relative py-14 md:py-20 bg-primary overflow-hidden flex items-center">
        <div className="absolute inset-0">
          <img 
            src="/assets/images/opt/sla-8705-ccmafe.webp" 
            className="w-full h-full object-cover opacity-20" 
            alt="Campus Admission" 
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/85 to-primary/60" />
        </div>
        <div className="container mx-auto px-6 relative z-10">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-white/70 text-xs font-semibold uppercase tracking-wider mb-5">
            <Link to="/" className="hover:text-white transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-secondary">Admissions</span>
          </nav>
          <h1 className="text-3xl md:text-5xl font-serif font-bold text-white mb-3 leading-tight">Admissions {ACADEMIC_YEAR}</h1>
          <p className="text-base md:text-lg text-white/85 max-w-2xl leading-relaxed">
            Choose from over 45+ programs across healthcare, law, management, and schooling. Your journey to professional excellence starts here.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-6 py-14 md:py-20">
        <div className="space-y-14">
          {categories.map((cat, i) => (
            <div key={i} className="space-y-6">
              <div className="flex items-center gap-3">
                 <div className="w-8 h-0.5 bg-secondary rounded-full" />
                 <h2 className="text-2xl md:text-3xl font-serif font-bold text-primary">{cat.title}</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {cat.items.map((item, j) => (
                  <Link 
                    key={j} 
                    to={item.path}
                    className="group p-7 bg-surface rounded-2xl border border-gray-200/80 hover:bg-white hover:shadow-md hover:border-primary/25 transition-all flex flex-col"
                  >
                    <div className="w-11 h-11 bg-white border border-gray-200/80 rounded-xl flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white group-hover:border-primary transition-colors mb-5">
                      <item.icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-lg font-bold text-primary mb-2 group-hover:text-secondary transition-colors">{item.label}</h3>
                    <p className="text-sm text-mutedText leading-relaxed flex-grow">{item.desc}</p>
                    <div className="mt-5 pt-4 border-t border-gray-200/60 flex items-center gap-2 text-primary font-semibold text-xs uppercase tracking-wider">
                       Explore Section <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};