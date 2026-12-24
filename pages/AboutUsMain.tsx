
import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ChevronRight,
  ArrowRight,
  Globe,
  Target,
  Building2,
  UserCheck,
  ShieldCheck,
  Users,
  GraduationCap,
  School,
  Sparkles,
  ArrowUpRight
} from 'lucide-react';
import { INSTITUTIONS, ACADEMIC_YEAR } from '../constants';

export const AboutUsMain: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="pt-16 md:pt-20 min-h-screen bg-white">
      {/* Header & Breadcrumb */}
      <div className="bg-primary py-14 md:py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('/assets/images/opt/homeabout.webp')] bg-cover bg-center opacity-10" />
        <div className="container mx-auto px-6 relative z-10 text-white">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-white/70 text-xs font-semibold uppercase tracking-wider mb-5">
            <Link to="/" className="hover:text-white transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-secondary">About the Group</span>
          </nav>
          <h1 className="text-3xl md:text-5xl font-serif font-bold leading-tight fade-in-left">A Global Academic Conglomerate</h1>
          <p className="text-base md:text-lg text-white/80 max-w-2xl mt-4">
            Pioneering educational standards in India since 1997 with 11 premier institutions dedicated to professional excellence.
          </p>
        </div>
      </div>

      {/* About the Group – Overview */}
      <section className="py-14 md:py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 items-center">
            <div className="lg:w-1/2 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-primary/5 rounded-lg text-primary font-semibold text-xs uppercase tracking-wider">
                <Globe className="w-3.5 h-3.5 text-secondary" /> Academic Legacy
              </div>
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary leading-tight">Nurturing Intellectual Growth Since 1997</h2>
              <div className="text-customText leading-relaxed space-y-4 text-base">
                <p className="text-lg text-primary font-serif italic">"We represent the future of multi-disciplinary professional training in Bengaluru."</p>
                <p>
                  Established by the <strong className="font-semibold text-gray-900">Karnataka Educational Trust</strong>, our group has evolved into a centre of knowledge across healthcare, legal, management, and foundational sciences since its inception in 1997.
                </p>
                <p className="text-mutedText">
                  Our 25-acre integrated campus hosts dedicated research laboratories, digital classrooms, and extensive library systems serving students from over 20 countries.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link to="/about/overview" className="bg-primary text-white px-7 py-3 rounded-lg font-semibold text-sm inline-flex items-center gap-2 hover:bg-secondary transition-colors shadow-sm">Full History <ArrowRight className="w-4 h-4" /></Link>
                <Link to="/contact" className="border border-primary text-primary px-7 py-3 rounded-lg font-semibold text-sm hover:bg-primary/5 transition-colors">Visit Campus</Link>
              </div>
            </div>
            <div className="lg:w-1/2">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-lg border border-gray-200/80">
                <img src="/assets/images/opt/homeabout.webp" className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-500" alt="Institutional Campus" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics Grid */}
      <section className="py-14 md:py-16 bg-surface border-y border-gray-100">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5 md:gap-6">
            {[
              { label: 'Group Institutions', value: '11+' },
              { label: 'Programs & Streams', value: '45+' },
              { label: 'Research Scholars', value: '250+' },
              { label: 'Years of Trust', value: '29' }
            ].map((s, i) => (
              <div key={i} className="bg-white p-6 md:p-7 rounded-2xl border border-gray-200/80 text-center shadow-sm">
                <span className="block text-3xl md:text-4xl font-bold text-primary mb-1.5 tabular-nums">{s.value}</span>
                <span className="text-xs font-semibold uppercase tracking-wider text-mutedText">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* The Academic Universe */}
      <section className="py-14 md:py-20 bg-surfaceWarm border-b border-gray-100">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-[#A35400] font-semibold uppercase tracking-widest text-xs mb-2">11 Specialized Institutions</p>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary mb-3">The Academic Universe</h2>
            <p className="text-mutedText text-base">Explore each institution within Karnataka College Group of Institutions.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {INSTITUTIONS.map((inst) => (
              <Link
                key={inst.id}
                to={`/institution/${inst.id}`}
                className="group bg-white p-6 md:p-7 rounded-2xl border border-gray-200/80 shadow-sm hover:shadow-md hover:border-primary/25 flex flex-col justify-between transition-all"
              >
                <div>
                  <div className="flex justify-between items-start mb-5">
                    <div className="w-11 h-11 bg-primary/5 rounded-xl flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                      {inst.category === 'Higher Education' ? <GraduationCap className="w-5 h-5" /> : <School className="w-5 h-5" />}
                    </div>
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-mutedText bg-surface px-3 py-1 rounded-md border border-gray-200/80">
                      {inst.category}
                    </span>
                  </div>
                  <h4 className="text-xl font-serif font-bold leading-snug mb-2 text-primary group-hover:text-secondary transition-colors">
                    {inst.name}
                  </h4>
                  <p className="text-sm text-mutedText leading-relaxed line-clamp-3 mb-6">
                    {inst.tagline}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-gray-100 mt-auto">
                  <span className="text-xs font-semibold uppercase tracking-wider text-primary flex items-center gap-1.5">
                    Explore Details <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                  </span>
                  <div className="w-8 h-8 rounded-lg bg-secondary/10 flex items-center justify-center text-secondary group-hover:bg-secondary group-hover:text-white transition-colors">
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Snapshot */}
      <section className="py-14 md:py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 items-center">
            <div className="lg:w-1/2 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-primary/5 rounded-lg text-primary font-semibold text-xs uppercase tracking-wider">
                <UserCheck className="w-3.5 h-3.5 text-secondary" /> Chairman’s Message
              </div>
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary leading-tight">Empowering Minds, Shaping Futures</h2>
              <div className="text-customText leading-relaxed space-y-4 text-base">
                <p>
                  "Education is not just about earning degrees; it is about character building and preparing for the challenges of life. At Karnataka College Group, we provide an environment where students are encouraged to think independently and innovate."
                </p>
                <p className="text-mutedText">
                  "Our legacy of nearly three decades is a testament to the trust of thousands of parents. We remain committed to providing strong infrastructure and pedagogical support to our students."
                </p>
              </div>
              <div className="pt-5 border-t border-gray-200">
                <h4 className="text-xl font-bold text-primary">Prof. Basavaraj Ramanal</h4>
                <p className="text-xs font-semibold uppercase text-[#A35400] tracking-widest mt-1">Chairman &amp; Managing Trustee</p>
                <div className="mt-5">
                  <Link to="/about/chairman-message" className="inline-block bg-primary text-white px-6 py-2.5 rounded-lg font-semibold text-xs uppercase tracking-wider hover:bg-secondary transition-colors">Read Full Address</Link>
                </div>
              </div>
            </div>
            <div className="lg:w-1/2">
              <div className="aspect-[3/4] max-w-md mx-auto rounded-2xl overflow-hidden shadow-lg border border-gray-200/80">
                <img src="/assets/images/opt/chairman-dml3ot.webp" className="w-full h-full object-cover object-top" alt="Chairman Prof. Basavaraj Ramanal" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-14 md:py-16 bg-surface border-t border-gray-100">
        <div className="container mx-auto px-6 text-center">
          <div className="max-w-2xl mx-auto space-y-5">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary">Begin Your Journey Today</h2>
            <p className="text-base text-mutedText">Join thousands of successful graduates worldwide. Admissions are open for the {ACADEMIC_YEAR} academic year.</p>
            <div className="flex flex-col sm:flex-row justify-center gap-3 pt-2">
              <Link to="/admissions/enquiry" className="bg-secondary text-white px-8 py-3 rounded-lg font-semibold text-sm hover:bg-primary transition-colors uppercase tracking-wider">Apply for Admission</Link>
              <Link to="/contact" className="border border-primary text-primary px-8 py-3 rounded-lg font-semibold text-sm hover:bg-primary/5 transition-colors uppercase tracking-wider">Connect Support</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
