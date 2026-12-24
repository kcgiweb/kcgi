
import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  BookOpen, 
  GraduationCap, 
  Layers, 
  Workflow, 
  Calendar, 
  FileCheck, 
  Microscope, 
  ShieldAlert, 
  Sparkles,
  ChevronRight,
  ArrowRight
} from 'lucide-react';

export const Academics: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const categories = [
    { 
      title: 'Academic Streams', 
      items: [
        { label: 'UG Programs', path: '/academics/ug-programs', icon: GraduationCap, desc: 'Bachelor degrees in Pharmacy, Nursing, Law & more.' },
        { label: 'PG Programs', path: '/academics/pg-programs', icon: BookOpen, desc: 'Master specializations and advanced research tracks.' },
        { label: 'Diploma & PU', path: '/academics/diploma-pu-programs', icon: Layers, desc: 'Foundation courses and pre-university certificates.' },
      ]
    },
    { 
      title: 'Academic Excellence', 
      items: [
        { label: 'Teaching Methodology', path: '/academics/teaching-methodology', icon: Workflow, desc: 'Our unique outcome-based education model.' },
        { label: 'Academic Calendar', path: '/academics/academic-calendar', icon: Calendar, desc: 'Schedules, timelines, and event planning.' },
        { label: 'Evaluation System', path: '/academics/evaluation-system', icon: FileCheck, desc: 'Continuous assessment and merit-based grading.' },
      ]
    },
    { 
      title: 'Innovation & Rules', 
      items: [
        { label: 'Research & R&D', path: '/academics/research', icon: Microscope, desc: 'Discoveries, publications, and our innovation cell.' },
        { label: 'Rules & Regulations', path: '/academics/rules-regulations', icon: ShieldAlert, desc: 'Sanctity, discipline, and code of conduct.' },
        { label: 'The Academic Edge', path: '/academics/the-edge', icon: Sparkles, desc: 'What makes us a premier educational destination.' },
      ]
    }
  ];

  return (
    <div className="pt-16 md:pt-20 min-h-screen bg-white">
      {/* Banner */}
      <div className="relative py-14 md:py-20 bg-primary overflow-hidden flex items-center">
        <div className="absolute inset-0">
          <img 
            src="/assets/images/opt/central-library.webp" 
            className="w-full h-full object-cover opacity-20" 
            alt="Library" 
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/85 to-primary/60" />
        </div>
        <div className="container mx-auto px-6 relative z-10">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-white/70 text-xs font-semibold uppercase tracking-wider mb-5">
            <Link to="/" className="hover:text-white transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-secondary">Academics</span>
          </nav>
          <h1 className="text-3xl md:text-5xl font-serif font-bold text-white mb-3 leading-tight">Centre of Academic Excellence</h1>
          <p className="text-base md:text-lg text-white/85 max-w-2xl leading-relaxed">
            Nurturing intellectual growth through structured programs, innovative pedagogy, and a legacy of success.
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
                       Explore Details <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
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
