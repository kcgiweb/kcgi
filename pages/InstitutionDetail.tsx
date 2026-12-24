
import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { NotFound } from './NotFound';
import { 
  BookOpen, 
  MapPin, 
  Phone, 
  Mail, 
  ArrowRight,
  ChevronRight,
  GraduationCap,
  Microscope,
  Briefcase,
  CheckCircle2,
  Star,
  Zap,
  ChevronRightCircle
} from 'lucide-react';
import { INSTITUTIONS } from '../constants';

export const InstitutionDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const inst = INSTITUTIONS.find(i => i.id === id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!inst) return <NotFound />;

  return (
    <div className="pt-16 md:pt-20 min-h-screen bg-white">
      {/* Banner */}
      <div className="relative h-[32vh] md:h-[44vh] min-h-[260px] overflow-hidden bg-primary">
        <img 
          src={inst.image} 
          srcSet={`${inst.image.replace('.webp', '-640.webp')} 640w, ${inst.image} 1300w`}
          sizes="100vw"
          alt={inst.name} 
          width={1200}
          height={630}
          fetchPriority="high"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/45 to-black/20 flex items-end">
          <div className="container mx-auto px-6 pb-8 md:pb-10">
            <nav aria-label="Breadcrumb" className="hidden md:flex items-center gap-2 text-white/85 text-xs mb-3 uppercase tracking-wider font-semibold">
              <Link to="/" className="hover:text-secondary transition-colors">Home</Link>
              <ChevronRight className="w-3.5 h-3.5" />
              <Link to="/institutions" className="hover:text-secondary transition-colors">Institutions</Link>
              <ChevronRight className="w-3.5 h-3.5" />
              <span className="text-secondary">{inst.name}</span>
            </nav>
            <h1 className="text-2xl md:text-4xl lg:text-5xl font-serif font-bold text-white mb-2 leading-tight">{inst.name}</h1>
            <div className="flex items-center gap-3">
               <div className="w-6 h-0.5 bg-secondary" />
               <p className="text-xs md:text-sm text-secondary font-semibold tracking-widest uppercase">{inst.tagline}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-12 md:py-16">
        <div className="flex flex-col lg:flex-row gap-12">
          
          {/* Main Content Area */}
          <div className="lg:w-2/3 space-y-12 order-2 lg:order-1">
            
            {/* Institution Overview */}
            <section id="overview" className="scroll-mt-28">
              <div className="space-y-4">
                <h2 className="text-2xl md:text-3xl font-serif font-bold text-primary">About the Institution</h2>
                <p className="text-base md:text-lg text-customText leading-relaxed">{inst.overview}</p>
              </div>
            </section>

            {/* Courses Offered Section */}
            <section id="programs" className="scroll-mt-28">
              <h2 className="text-2xl md:text-3xl font-serif font-bold text-primary mb-6">Courses Offered</h2>
              {inst.id === 'pu-college' ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    {inst.courses.filter(c => c.name.startsWith('Science')).map((course, idx) => {
                      const nameParts = course.name.split(': ');
                      return (
                        <div key={`sci-${idx}`} className="p-4 bg-surfaceWarm rounded-xl border border-gray-200/80 flex items-center gap-4 hover:bg-white hover:shadow-sm transition-all">
                          <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center text-primary shrink-0">
                            <GraduationCap className="w-5 h-5" />
                          </div>
                          <div>
                            <span className="block text-xs font-semibold uppercase tracking-wider text-mutedText">{nameParts[0]}</span>
                            <span className="block text-base font-bold text-primary leading-tight">{nameParts[1]}</span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                  <div className="space-y-4">
                    {inst.courses.filter(c => c.name.startsWith('Commerce')).map((course, idx) => {
                      const nameParts = course.name.split(': ');
                      return (
                        <div key={`com-${idx}`} className="p-4 bg-surfaceWarm rounded-xl border border-gray-200/80 flex items-center gap-4 hover:bg-white hover:shadow-sm transition-all">
                          <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center text-primary shrink-0">
                            <GraduationCap className="w-5 h-5" />
                          </div>
                          <div>
                            <span className="block text-xs font-semibold uppercase tracking-wider text-mutedText">{nameParts[0]}</span>
                            <span className="block text-base font-bold text-primary leading-tight">{nameParts[1]}</span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {inst.courses.map((course, idx) => {
                    const nameParts = course.name.split(': ');
                    const hasCategory = nameParts.length === 2;

                    return (
                      <div key={idx} className="p-4 bg-surfaceWarm rounded-xl border border-gray-200/80 flex items-center gap-4 hover:bg-white hover:shadow-sm transition-all">
                        <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center text-primary shrink-0">
                          <GraduationCap className="w-5 h-5" />
                        </div>
                        {hasCategory ? (
                          <div>
                            <span className="block text-xs font-semibold uppercase tracking-wider text-mutedText">{nameParts[0]}</span>
                            <span className="block text-base font-bold text-primary leading-tight">{nameParts[1]}</span>
                          </div>
                        ) : inst.id === 'public-school' ? (
                          <div>
                            <span className="block text-base font-bold text-primary leading-tight">{course.name}</span>
                            <span className="block text-xs font-semibold uppercase tracking-wider text-mutedText mt-0.5">CBSE Syllabus</span>
                          </div>
                        ) : (
                          <span className="text-base font-bold text-primary leading-tight">{course.name}</span>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </section>

            {/* Special Highlight Programs */}
            {inst.specialCourses && inst.specialCourses.length > 0 && (
              <section id="special-courses" className="scroll-mt-28">
                <div className="bg-primary p-7 md:p-8 rounded-2xl text-white shadow-md">
                  <h2 className="text-2xl font-serif font-bold mb-6 flex items-center gap-3">
                    <Zap className="text-secondary w-6 h-6"/> Special Certifications
                  </h2>
                  <div className="grid grid-cols-1 gap-3">
                    {inst.specialCourses.map((spec, idx) => (
                      <div key={idx} className="flex gap-3.5 items-center bg-white/10 p-3.5 rounded-xl border border-white/10">
                        <CheckCircle2 className="w-5 h-5 text-secondary shrink-0" />
                        <p className="text-sm font-medium">{spec}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </section>
            )}

            {/* Why Choose Us Section */}
            <section id="why-choose" className="scroll-mt-28">
              <h2 className="text-2xl md:text-3xl font-serif font-bold text-primary mb-6">Why Choose This Institution?</h2>
              <div className="grid grid-cols-1 gap-3.5">
                {inst.whyChoose.map((point, idx) => (
                  <div key={idx} className="flex gap-4 items-start p-5 bg-surface border border-gray-200/80 rounded-xl">
                    <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center text-green-700 shrink-0 mt-0.5">
                      <CheckCircle2 className="w-4 h-4" />
                    </div>
                    <p className="text-sm md:text-base text-customText leading-relaxed">{point}</p>
                  </div>
                ))}
              </div>
            </section>

          </div>

          {/* Sidebar Area */}
          <div className="lg:w-1/3 order-1 lg:order-2">
            <div className="bg-white p-7 rounded-2xl border border-gray-200 shadow-sm lg:sticky lg:top-28 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-secondary" />
              <h3 className="text-xl font-serif font-bold text-primary mb-6">Admission Desk</h3>
              
              <div className="space-y-5 mb-8">
                <div className="flex gap-3.5">
                   <div className="w-9 h-9 bg-primary/5 rounded-lg flex items-center justify-center text-secondary shrink-0"><MapPin className="w-4 h-4"/></div>
                   <p className="text-xs font-medium text-mutedText leading-relaxed">{inst.contact.address}</p>
                </div>
                <div className="flex gap-3.5">
                   <div className="w-9 h-9 bg-primary/5 rounded-lg flex items-center justify-center text-secondary shrink-0"><Phone className="w-4 h-4"/></div>
                   <div>
                      <a href={`tel:+91${inst.contact.phone.replace(/\D/g, '').replace(/^0/, '')}`} className="text-base font-semibold text-primary hover:underline">{inst.contact.phone}</a>
                      <p className="text-[11px] font-semibold text-mutedText uppercase tracking-wider mt-0.5">Official Hotline</p>
                   </div>
                </div>
                <div className="flex gap-3.5">
                   <div className="w-9 h-9 bg-primary/5 rounded-lg flex items-center justify-center text-secondary shrink-0"><Mail className="w-4 h-4"/></div>
                   <div>
                      <a href={`mailto:${inst.contact.email}`} className="text-sm font-semibold text-primary break-all hover:underline">{inst.contact.email}</a>
                      <p className="text-[11px] font-semibold text-mutedText uppercase tracking-wider mt-0.5">Inquiry Mail</p>
                   </div>
                </div>
              </div>

              <div className="space-y-3">
                <Link to="/admissions/enquiry" className="w-full bg-primary text-white py-3.5 rounded-lg font-semibold text-xs hover:bg-secondary transition-colors flex items-center justify-center gap-2 uppercase tracking-wider">
                   Apply Online <ArrowRight className="w-4 h-4" />
                </Link>
                <Link to="/admissions/enquiry" className="w-full bg-white border border-gray-200 text-primary py-3 rounded-lg font-semibold text-xs hover:bg-primary hover:text-white transition-colors uppercase tracking-wider flex justify-center">
                   Request Course Guide
                </Link>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
