
import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  Users,
  BookOpen,
  Building2,
  Globe,
  Pill,
  HeartPulse,
  Briefcase,
  Scale,
  Microscope,
  Activity,
  GraduationCap,
  ArrowUpRight
} from 'lucide-react';
import { INSTITUTIONS, ACADEMIC_YEAR, ADMISSION_START_YEAR } from '../constants';
import { HOME_FAQ } from '../seo/config';

export const Home: React.FC = () => {
  const academicSupport = [
    { title: 'Career preparation', text: 'Guidance, skill development and placement support are available through the institution.' },
    { title: 'Programme guidance', text: 'Admissions can share the current eligibility, duration, fee and document requirements for each course.' },
    { title: 'Student support', text: 'Speak with the campus team for verified information before making an admission decision.' },
  ];

  const heroVideoUrl = "/assets/videos/Welcome-to-Karnataka-College-Group-of-Institutions-_-Where-Education-Meets-Excellence_riipez_lvqzli.mp4";
  const [showHeroVideo, setShowHeroVideo] = React.useState(false);
  React.useEffect(() => {
    const conn = (navigator as any).connection;
    const saveData = !!conn?.saveData || /(^|-)2g$/.test(conn?.effectiveType ?? '');
    setShowHeroVideo(window.matchMedia('(min-width: 768px)').matches && !saveData);
  }, []);

  const programCategories = [
    { icon: Pill, title: 'Pharmacy', text: 'D.Pharm, B.Pharm, M.Pharm', color: 'bg-green-50 text-green-600', path: '/institution/pharmacy' },
    { icon: HeartPulse, title: 'Nursing', text: 'GNM, B.Sc Nursing, M.Sc', color: 'bg-blue-50 text-blue-600', path: '/institution/nursing' },
    { icon: Briefcase, title: 'Management', text: 'MBA, BBA, B.Com', color: 'bg-orange-50 text-orange-600', path: '/institution/management-science' },
    { icon: Scale, title: 'Law', text: 'LL.B (3 Years)', color: 'bg-red-50 text-red-700', path: '/institution/law' },
    { icon: Microscope, title: 'Allied Health', text: 'B.Sc MLT, MIT, AT', color: 'bg-indigo-50 text-indigo-600', path: '/institution/allied-health' },
    { icon: Activity, title: 'Physio', text: 'BPT, MPT', color: 'bg-teal-50 text-teal-600', path: '/institution/physiotherapy' },
  ];

  return (
    <div className="relative w-full">
      {/* Hero Section */}
      <section className="relative h-[62vh] md:h-[84vh] min-h-[420px] max-h-[820px] w-full overflow-hidden bg-black">
        {/* The hero video is ~54 MB: only stream it on larger screens without Data Saver. */}
        <img
          src="/assets/images/opt/hero-1200.webp"
          srcSet="/assets/images/opt/hero-640.webp 640w, /assets/images/opt/hero-1200.webp 1200w"
          sizes="100vw"
          alt="Karnataka College Group of Institutions campus gate, Yelahanka, Bengaluru"
          width={1200}
          height={630}
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover opacity-90"
        />
        {showHeroVideo && (
          <video
            autoPlay
            muted
            loop
            playsInline
            preload="none"
            poster="/assets/images/opt/hero-1200.webp"
            className="absolute inset-0 w-full h-full object-cover opacity-90"
          >
            <source src={heroVideoUrl} type="video/mp4" />
          </video>
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/55 pointer-events-none" />
      </section>

      {/* Clickable Scrolling Admissions Strip */}
      <Link to="/admissions/enquiry" className="block bg-secondary py-3.5 overflow-hidden border-y border-primary/10 hover:bg-primary transition-colors cursor-pointer group">
        <div className="flex animate-marquee whitespace-nowrap items-center">
          {[...Array(10)].map((_, i) => (
            <span key={i} className="mx-12 md:mx-20 text-primary group-hover:text-white font-semibold uppercase tracking-[0.18em] text-xs flex items-center gap-4 shrink-0 transition-colors">
              <GraduationCap className="w-4 h-4 shrink-0" />
              Admissions Open for {ACADEMIC_YEAR}
              <ArrowRight className="w-3.5 h-3.5 opacity-60" />
            </span>
          ))}
        </div>
      </Link>

      {/* Intro Stats Section */}
      <section className="py-16 md:py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h1 className="text-primary/80 font-semibold uppercase tracking-widest text-xs mb-3">
              KCGI – Karnataka College Group of Institutions · Yelahanka, Bengaluru
            </h1>
            <h2 className="text-3xl md:text-5xl font-serif font-bold text-primary mb-3 leading-tight">
              Legacy of Excellence
            </h2>
            <p className="text-[#A35400] font-semibold uppercase tracking-widest text-xs mb-5">
              Shaping Minds for Decades
            </p>
            <p className="text-base md:text-lg text-mutedText leading-relaxed">
              Since 1997, KCGI has been a cornerstone of professional education in Bengaluru, combining traditional values with modern academic standards.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-5 md:gap-6">
            {[
              { icon: Users, label: 'Global Alumni', value: '55,000+' },
              { icon: BookOpen, label: 'Modern Courses', value: '45+' },
              { icon: Building2, label: 'Institutions', value: '11' },
              { icon: Award, label: 'Years of Trust', value: '29' }
            ].map((stat, idx) => (
              <div key={idx} className="flex flex-col items-center p-6 md:p-7 bg-surface rounded-2xl border border-gray-200/80 hover:border-primary/20 hover:shadow-md transition-all">
                <div className="w-11 h-11 rounded-xl bg-primary/5 flex items-center justify-center text-primary mb-4">
                  <stat.icon className="w-5 h-5" />
                </div>
                <span className="text-3xl md:text-4xl font-bold text-primary mb-1.5 tabular-nums">{stat.value}</span>
                <span className="text-xs font-semibold uppercase tracking-wider text-mutedText text-center">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Our Group Summary Section */}
      <section className="py-16 md:py-20 bg-surfaceWarm border-y border-gray-100">
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 items-center">
            <div className="lg:w-1/2 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-white border border-gray-200 rounded-lg text-primary font-semibold text-xs uppercase tracking-wider">
                <Globe className="w-3.5 h-3.5 text-secondary" /> About Our Institutions
              </div>
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary leading-tight">Empowering Generations Through Quality Education</h2>
              <div className="text-customText leading-relaxed space-y-4 text-base">
                <p>
                  Managed by the <strong className="font-semibold text-gray-900">Karnataka Educational Trust</strong>, our group has evolved into a multidisciplinary centre across healthcare, law, management, and foundational sciences since its inception in 1997.
                </p>
                <p className="text-mutedText">
                  Our 25-acre integrated campus in Bengaluru hosts dedicated research laboratories, digital classrooms, and extensive library systems serving students from over 20 countries.
                </p>
              </div>
              <div className="pt-2">
                <Link to="/about" className="bg-primary text-white px-7 py-3 rounded-lg font-semibold text-sm inline-flex items-center gap-2.5 hover:bg-secondary transition-colors shadow-sm group">
                  Learn More About Us <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
            <div className="lg:w-1/2">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-lg border border-gray-200/80">
                <img src="/assets/images/opt/homeabout.webp" loading="lazy" decoding="async" width={800} height={600} className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-500" alt="Institutional Campus" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Institutions Grid */}
      <section className="py-16 md:py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-[#A35400] font-semibold uppercase tracking-widest text-xs mb-2">11 Premier Institutions</p>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary mb-3">Our Academic Ecosystem</h2>
            <p className="text-base text-mutedText">Explore our specialized academic units across healthcare, law, management, and schooling.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {INSTITUTIONS.map((inst) => (
              <div
                key={inst.id}
                className="group relative bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl h-[400px] border border-gray-200 flex flex-col transition-shadow duration-300"
              >
                <div className="absolute inset-0 w-full h-full">
                  <img
                    src={inst.image}
                    srcSet={`${inst.image.replace('.webp', '-640.webp')} 640w, ${inst.image} 1300w`}
                    sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                    alt={inst.name}
                    loading="lazy"
                    decoding="async"
                    width={600}
                    height={400}
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/95 via-primary/55 to-black/10" />
                </div>

                <div className="relative z-10 mt-auto p-6 flex flex-col">
                  <span className="inline-block w-fit px-3 py-1 bg-secondary text-white text-[11px] font-semibold uppercase tracking-wider rounded-md mb-3">
                    {inst.category}
                  </span>
                  <h4 className="text-xl font-serif font-bold text-white mb-2 leading-snug">{inst.name}</h4>
                  <p className="text-white/85 text-sm leading-relaxed line-clamp-2 mb-5">{inst.overview}</p>

                  <div className="flex flex-wrap items-center gap-3">
                    <Link to={`/institution/${inst.id}`} className="inline-flex items-center gap-1.5 text-white text-xs font-semibold uppercase tracking-wider hover:text-secondary transition-colors group/btn">
                      <span>Explore</span>
                      <ArrowRight className="w-3.5 h-3.5 transform group-hover/btn:translate-x-1 transition-transform" />
                    </Link>

                    <button type="button" className="apply-trigger ml-auto bg-secondary hover:bg-white text-white hover:text-primary px-4 py-2 rounded-lg font-semibold text-xs uppercase tracking-wider transition-colors flex items-center gap-1.5">
                      Apply Now <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Academic Streams */}
      <section className="py-16 md:py-20 bg-surface border-y border-gray-100">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-[#A35400] font-semibold uppercase tracking-widest text-xs mb-2">Nurturing Professional Talent</p>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary">Academic Streams</h2>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
            {programCategories.map((prog, idx) => (
              <Link to={prog.path} key={idx} className="bg-white p-6 rounded-2xl border border-gray-200/80 hover:border-primary/25 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 flex flex-col items-center text-center group">
                <div className={`w-12 h-12 ${prog.color} rounded-xl flex items-center justify-center mb-4`}>
                  <prog.icon className="w-6 h-6" />
                </div>
                <h4 className="text-lg font-bold text-primary mb-1 group-hover:text-secondary transition-colors">{prog.title}</h4>
                <p className="text-xs md:text-sm text-mutedText leading-relaxed">{prog.text}</p>
              </Link>
            ))}
            <div className="col-span-2 bg-primary p-8 rounded-2xl shadow-md flex flex-col items-center justify-center text-center text-white">
              <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center mb-4">
                <GraduationCap className="w-6 h-6 text-secondary" />
              </div>
              <h4 className="text-xl font-serif font-bold mb-2">Global Recognition</h4>
              <p className="text-sm text-white/85 mb-6 max-w-sm leading-relaxed">Degrees that open doors worldwide. Explore all undergraduate, postgraduate, and diploma programmes.</p>
              <Link to="/academics" className="bg-white text-primary px-6 py-2.5 rounded-lg text-sm font-semibold inline-flex items-center gap-2 hover:bg-secondary hover:text-white transition-colors">
                Full Academic List <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Career and Admission Support */}
      <section className="bg-white py-16 md:py-20">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary">Career and Admission Support</h2>
            <p className="mt-3 text-mutedText">Clear, current information matters when choosing a college. Our team can guide you through the next step.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {academicSupport.map((item) => (
              <div key={item.title} className="bg-surface p-7 rounded-2xl border border-gray-200/80">
                <h3 className="text-lg font-bold text-primary mb-2.5">{item.title}</h3>
                <p className="text-sm md:text-base text-mutedText leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 md:py-16 bg-surfaceWarm border-t border-gray-100">
        <div className="container mx-auto px-6">
          <div className="bg-primary rounded-2xl p-8 md:p-14 text-center shadow-lg">
            <div className="max-w-3xl mx-auto space-y-5 text-white">
              <p className="text-secondary font-semibold uppercase tracking-widest text-xs">Admissions Open {ACADEMIC_YEAR}</p>
              <h2 className="text-3xl md:text-5xl font-serif font-bold leading-tight">Start Your Journey with {ACADEMIC_YEAR} Admissions</h2>
              <p className="text-base md:text-lg text-white/85 max-w-2xl mx-auto">Admissions are open across our professional, healthcare, and foundational programmes. Request official eligibility and fee details directly from our campus desk.</p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center pt-3">
                <Link to="/admissions/enquiry" className="bg-secondary text-white px-8 py-3.5 rounded-lg font-semibold text-sm hover:bg-white hover:text-primary transition-colors uppercase tracking-wider">Enquire Now – {ACADEMIC_YEAR}</Link>
                <Link to="/contact" className="bg-white/10 border border-white/25 text-white px-8 py-3.5 rounded-lg font-semibold text-sm hover:bg-white/20 transition-colors uppercase tracking-wider">Connect Support</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Programme information + FAQ */}
      <section className="py-16 md:py-20 bg-white border-t border-gray-100" aria-labelledby="kcgi-faq">
        <div className="container mx-auto px-6 max-w-4xl">
          <div className="bg-surface rounded-2xl border border-gray-200/80 p-6 md:p-8 mb-14 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="max-w-xl">
              <p className="text-[#A35400] font-semibold uppercase tracking-widest text-xs mb-1.5">Before You Apply</p>
              <h3 className="text-xl md:text-2xl font-serif font-bold text-primary">Programme Information</h3>
              <p className="mt-1.5 text-sm text-mutedText">Approvals, affiliations, eligibility and fees differ by institution and programme. Request the current official document from Admissions.</p>
            </div>
            <Link to="/admissions/enquiry" className="bg-primary text-white px-6 py-3 rounded-lg font-semibold text-sm hover:bg-secondary transition-colors shrink-0">Request programme documents</Link>
          </div>

          <div className="text-center mb-10">
            <p className="text-[#A35400] font-semibold uppercase tracking-widest text-xs mb-2">About KCGI</p>
            <h2 id="kcgi-faq" className="text-3xl md:text-4xl font-serif font-bold text-primary">Frequently Asked Questions</h2>
          </div>
          <div className="space-y-3">
            {HOME_FAQ.map((f) => (
              <details key={f.q} className="group bg-surface rounded-xl border border-gray-200/80 p-5 open:bg-white open:shadow-sm transition-all">
                <summary className="cursor-pointer list-none flex items-center justify-between gap-4 font-semibold text-primary text-base md:text-lg">
                  <h3>{f.q}</h3>
                  <span className="text-secondary text-xl leading-none transition-transform duration-200 group-open:rotate-45 shrink-0" aria-hidden="true">+</span>
                </summary>
                <p className="mt-3 text-sm md:text-base text-mutedText leading-relaxed">{f.a}</p>
              </details>
            ))}
          </div>
          <p className="mt-8 text-center text-sm text-mutedText">
            More questions? <Link to="/contact" className="text-primary font-medium underline hover:text-secondary">Contact KCGI</Link> or <Link to="/admissions/enquiry" className="text-primary font-medium underline hover:text-secondary">send an admission enquiry</Link>.
          </p>
        </div>
      </section>
    </div>
  );
};
