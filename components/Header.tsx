
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  ChevronDown, 
  Menu, 
  X, 
  School, 
  ChevronRight,
  GraduationCap,
  History,
  Target,
  UserCheck,
  Network,
  ShieldCheck,
  Users,
  TrendingUp,
  Globe,
  LayoutDashboard,
  Pill,
  Briefcase,
  Scale,
  Stethoscope,
  Activity,
  Award,
  BookOpen,
  Layers,
  Cpu,
  Workflow,
  Calendar,
  FileCheck,
  ShieldAlert,
  Microscope,
  Sparkles,
  FileText,
  Send,
  ClipboardCheck
} from 'lucide-react';

interface NavItem {
  title: string;
  path: string;
  mega?: boolean;
  type?: string;
}

export const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const location = useLocation();
  const isHome = location.pathname === '/';
  
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    setActiveMenu(null);
    setMobileExpanded(null);
    window.scrollTo(0, 0);
  }, [location]);

  const getHeaderClasses = () => {
    if (isHome) {
      if (isScrolled) return 'bg-white/95 backdrop-blur-md shadow-sm text-customText border-b border-gray-200/80';
      return 'bg-black/50 backdrop-blur-md text-white border-b border-white/10';
    }
    return 'bg-white/95 backdrop-blur-md shadow-sm text-customText border-b border-gray-200/80';
  };

  const aboutMegaMenu = {
    identity: [
      { label: 'Group Main', path: '/about', icon: LayoutDashboard, desc: 'Group overview & vision.' },
      { label: 'Overview', path: '/about/overview', icon: Globe, desc: 'Academic legacy.' },
      { label: 'History', path: '/about/history', icon: History, desc: 'Journey since 1997.' },
      { label: 'Vision', path: '/about/vision', icon: Target, desc: 'Future roadmap.' },
    ],
    leadership: [
      { label: "Chairman", path: '/about/chairman-message', icon: UserCheck, desc: 'Prof. Basavaraj Ramanal.' },
      { label: 'Governing Body', path: '/about/governing-body', icon: Network, desc: 'Strategic leaders.' },
    ],
    impact: [
      { label: 'Quality', path: '/about/quality', icon: ShieldCheck, desc: 'Global standards.' },
      { label: 'Social Impact', path: '/about/social-responsibility', icon: Users, desc: 'Impacting lives.' },
      { label: 'Future 2030', path: '/about/future-vision', icon: TrendingUp, desc: 'Strategic roadmap.' },
    ]
  };

  const academicsMegaMenu = {
    streams: [
      { label: 'UG Programs', path: '/academics/ug-programs', icon: GraduationCap, desc: 'Degree courses.' },
      { label: 'PG Programs', path: '/academics/pg-programs', icon: Cpu, desc: 'Specializations.' },
      { label: 'Diploma & PU', path: '/academics/diploma-pu-programs', icon: Layers, desc: 'Foundational training.' },
    ],
    excellence: [
      { label: 'Teaching', path: '/academics/teaching-methodology', icon: Workflow, desc: 'Pedagogical approach.' },
      { label: 'Calendar', path: '/academics/academic-calendar', icon: Calendar, desc: 'Academic timelines.' },
      { label: 'Evaluation', path: '/academics/evaluation-system', icon: FileCheck, desc: 'Assessment standards.' },
    ],
    innovation: [
      { label: 'Research', path: '/academics/research', icon: Microscope, desc: 'Innovation & R&D.' },
      { label: 'Rules', path: '/academics/rules-regulations', icon: ShieldAlert, desc: 'Compliance.' },
      { label: 'The Edge', path: '/academics/the-edge', icon: Sparkles, desc: 'What sets us apart.' },
    ]
  };

  const admissionsMegaMenu = {
    guidelines: [
      { label: 'Process', path: '/admissions/process', icon: ClipboardCheck, desc: 'Step-by-step guide.' },
      { label: 'Eligibility', path: '/admissions/eligibility', icon: ShieldCheck, desc: 'Requirements.' },
      { label: 'Documents', path: '/admissions/documents', icon: FileText, desc: 'Checklist.' },
    ],
    enrollment: [
      { label: 'Enquiry', path: '/admissions/enquiry', icon: Send, desc: 'Start today.' },
      { label: 'Prospectus', path: '/admissions/prospectus', icon: BookOpen, desc: 'Brochures.' },
      { label: 'International', path: '/admissions/international', icon: Globe, desc: 'Global applicants.' },
    ],
    scholarships: [
      { label: 'Scholarships', path: '/admissions/scholarships', icon: Award, desc: 'Financial assistance.' },
    ]
  };

  const instMegaMenu = {
    professional: [
      { id: 'pharmacy', label: 'Pharmacy', icon: Pill, desc: 'B.Pharm, Pharm.D, Ph.D' },
      { id: 'management-science', label: 'Management & Sci', icon: LayoutDashboard, desc: 'BCA, BCA AI, B.Com' },
      { id: 'management', label: 'Management (MBA)', icon: Briefcase, desc: 'Corporate MBA & SCM' },
      { id: 'law', label: 'College of Law', icon: Scale, desc: '3 Year LL.B' },
      { id: 'education', label: 'Education', icon: BookOpen, desc: 'B.Ed Program' },
    ],
    healthcare: [
      { id: 'nursing', label: 'Nursing', icon: Stethoscope, desc: 'B.Sc, M.Sc, Ph.D' },
      { id: 'physiotherapy', label: 'Physiotherapy', icon: Activity, desc: 'BPT & MPT' },
      { id: 'allied-health', label: 'Allied Health', icon: Microscope, desc: 'B.Sc MLT, MIT, Dialysis' },
      { id: 'paramedical', label: 'Paramedical', icon: Award, desc: 'Diploma Programs' },
    ],
    foundation: [
      { id: 'pu-college', label: 'Composite PU', icon: Layers, desc: 'Pre-University (Sci & Comm)' },
      { id: 'public-school', label: 'Public School', icon: School, desc: 'School Education (LKG to 10th)' },
    ]
  };

  const navConfig: NavItem[] = [
    { title: 'Home', path: '/' },
    { title: 'About Us', path: '/about', mega: true, type: 'about' },
    { title: 'Institutions', path: '/institutions', mega: true, type: 'institutions' },
    { title: 'Academics', path: '/academics', mega: true, type: 'academics' },
    { title: 'Admissions', path: '/admissions', mega: true, type: 'admissions' },
    { title: 'Facilities', path: '/facilities' },
    { title: 'Contact', path: '/contact' }
  ];

  const renderMegaMenu = (nav: NavItem) => {
    let menuData: any = null;
    let borderColor = 'border-primary';

    if (nav.type === 'about') { menuData = aboutMegaMenu; borderColor = 'border-secondary'; }
    else if (nav.type === 'academics') { menuData = academicsMegaMenu; borderColor = 'border-accent2'; }
    else if (nav.type === 'admissions') { menuData = admissionsMegaMenu; borderColor = 'border-accent1'; }

    if (!menuData && nav.type !== 'institutions') return null;

    const sections = menuData ? Object.keys(menuData) : [];

    return (
      <div 
        className={`absolute top-full left-0 right-0 w-full z-50 pointer-events-none transition-all duration-200 ${activeMenu === nav.title ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible translate-y-2'}`}
        onMouseEnter={() => setActiveMenu(nav.title)}
        onMouseLeave={() => setActiveMenu(null)}
      >
        <div className="container mx-auto px-4 pointer-events-auto">
          <div className={`bg-white text-customText shadow-xl rounded-b-2xl border border-t-2 border-gray-100 ${borderColor} overflow-hidden max-w-6xl mx-auto`}>
            {nav.type === 'institutions' ? (
              <div className="grid grid-cols-3 p-6 md:p-8 gap-8">
                <div>
                  <h4 className="text-primary font-semibold uppercase text-xs tracking-wider mb-4 border-b border-gray-100 pb-2.5 flex items-center gap-2">
                    <Briefcase className="w-3.5 h-3.5 text-secondary"/> Professional
                  </h4>
                  <div className="space-y-1">
                    {instMegaMenu.professional.map(item => (
                      <Link key={item.id} to={`/institution/${item.id}`} className="flex gap-3.5 group/sub hover:bg-primary/5 p-2.5 rounded-lg transition-colors">
                        <item.icon className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                        <div><span className="block font-semibold text-sm text-gray-900 group-hover/sub:text-primary">{item.label}</span><span className="text-xs text-gray-600">{item.desc}</span></div>
                      </Link>
                    ))}
                  </div>
                </div>
                <div>
                  <h4 className="text-primary font-semibold uppercase text-xs tracking-wider mb-4 border-b border-gray-100 pb-2.5 flex items-center gap-2">
                    <Stethoscope className="w-3.5 h-3.5 text-secondary"/> Healthcare
                  </h4>
                  <div className="space-y-1">
                    {instMegaMenu.healthcare.map(item => (
                      <Link key={item.id} to={`/institution/${item.id}`} className="flex gap-3.5 group/sub hover:bg-primary/5 p-2.5 rounded-lg transition-colors">
                        <item.icon className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                        <div><span className="block font-semibold text-sm text-gray-900 group-hover/sub:text-primary">{item.label}</span><span className="text-xs text-gray-600">{item.desc}</span></div>
                      </Link>
                    ))}
                  </div>
                </div>
                <div>
                  <h4 className="text-primary font-semibold uppercase text-xs tracking-wider mb-4 border-b border-gray-100 pb-2.5 flex items-center gap-2">
                    <Layers className="w-3.5 h-3.5 text-secondary"/> Foundation & Schools
                  </h4>
                  <div className="space-y-1">
                    {instMegaMenu.foundation.map(item => (
                      <Link key={item.id} to={`/institution/${item.id}`} className="flex gap-3.5 group/sub hover:bg-primary/5 p-2.5 rounded-lg transition-colors">
                        <item.icon className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                        <div><span className="block font-semibold text-sm text-gray-900 group-hover/sub:text-primary">{item.label}</span><span className="text-xs text-gray-600">{item.desc}</span></div>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-3 p-6 md:p-8 gap-8">
                {sections.map((sectionKey) => (
                  <div key={sectionKey}>
                    <h4 className="text-primary font-semibold uppercase text-xs tracking-wider mb-4 border-b border-gray-100 pb-2.5">
                      {sectionKey.replace(/([A-Z])/g, ' $1').trim()}
                    </h4>
                    <div className="space-y-1">
                      {menuData[sectionKey].map((item: any, i: number) => (
                        <Link key={i} to={item.path} className="flex gap-3.5 group/sub hover:bg-gray-50 p-2.5 rounded-lg transition-colors">
                          <div className="w-9 h-9 bg-primary/5 rounded-lg flex items-center justify-center text-primary group-hover/sub:bg-primary group-hover/sub:text-white transition-colors shrink-0">
                            <item.icon className="w-4 h-4" />
                          </div>
                          <div>
                            <span className="block font-semibold text-sm text-gray-900 group-hover/sub:text-primary leading-tight">{item.label}</span>
                            <span className="text-xs text-gray-600 mt-0.5 block">{item.desc}</span>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  return (
    <header className={`fixed top-0 left-0 w-full z-[100] header-transition ${getHeaderClasses()}`}>
      <div className="container mx-auto px-4 md:px-6 h-16 md:h-20 flex items-center justify-between relative">
        <Link to="/" className="flex items-center relative z-[110]">
          <img 
            src="/assets/images/logo-480.webp"
            alt="Karnataka College Group of Institutions logo"
            width={480}
            height={127}
            fetchPriority="high"
            className="h-10 md:h-12 w-auto transition-all"
          />
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center space-x-1 xl:space-x-2 h-full">
          {navConfig.map((nav, idx) => (
            <div 
              key={idx} 
              className="h-full flex items-center"
              onMouseEnter={() => setActiveMenu(nav.title)}
              onMouseLeave={() => setActiveMenu(null)}
            >
              <div className="px-2 xl:px-2.5">
                {nav.mega ? (
                  <button
                    type="button"
                    aria-expanded={activeMenu === nav.title}
                    className={`py-2 font-semibold text-xs uppercase tracking-wider transition-colors flex items-center gap-1 whitespace-nowrap border-b-2 ${activeMenu === nav.title || location.pathname.startsWith(nav.path) ? 'border-secondary text-secondary' : 'border-transparent hover:text-secondary'}`}
                  >
                    {nav.title} <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${activeMenu === nav.title ? 'rotate-180' : ''}`} />
                  </button>
                ) : (
                  <Link to={nav.path} className={`py-2 font-semibold text-xs uppercase tracking-wider transition-colors whitespace-nowrap border-b-2 ${location.pathname === nav.path ? 'border-secondary text-secondary' : 'border-transparent hover:text-secondary'}`}>
                    {nav.title}
                  </Link>
                )}
              </div>
              {nav.mega && renderMegaMenu(nav)}
            </div>
          ))}
          <div className="pl-3 xl:pl-5 h-full flex items-center">
            <a 
              href="https://admissions.kcgiedu.org/" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="bg-secondary text-white px-5 py-2.5 rounded-lg font-semibold text-xs uppercase tracking-wider hover:bg-primary hover:text-white transition-colors shadow-sm"
            >
              Apply Now
            </a>
          </div>
        </nav>

        {/* Mobile Toggle */}
        <button className="lg:hidden p-2 relative z-[110]" aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'} aria-expanded={isMobileMenuOpen} onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X className="w-6 h-6 text-primary"/> : <Menu className={`w-6 h-6 ${isHome && !isScrolled ? 'text-white' : 'text-primary'}`}/>}
        </button>
      </div>

      {/* Mobile Menu Backdrop */}
      <div 
        className={`fixed inset-0 bg-black/40 lg:hidden transition-opacity duration-300 ${isMobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
        onClick={() => setIsMobileMenuOpen(false)}
      />

      {/* Mobile Menu Panel */}
      <div className={`lg:hidden fixed top-0 right-0 w-[85%] max-w-sm h-full bg-white z-[120] shadow-2xl transition-transform duration-300 ease-out ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex flex-col h-full">
          <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
            <span className="font-semibold text-primary text-xs uppercase tracking-widest">Navigation</span>
            <button onClick={() => setIsMobileMenuOpen(false)} aria-label="Close menu" className="p-1.5 rounded-lg hover:bg-gray-100"><X className="w-5 h-5 text-gray-600"/></button>
          </div>
          
          <div className="flex-grow overflow-y-auto px-5 py-4 custom-scrollbar">
            <nav aria-label="Mobile navigation" className="space-y-1">
              {navConfig.map((nav, i) => (
                <div key={i} className="border-b border-gray-100 last:border-0 pb-1">
                  {nav.mega ? (
                    <div>
                      <button 
                        type="button"
                        onClick={() => setMobileExpanded(mobileExpanded === nav.title ? null : nav.title)}
                        className="w-full flex items-center justify-between py-3 text-sm font-semibold text-primary uppercase tracking-wider"
                      >
                        {nav.title}
                        <ChevronRight className={`w-4 h-4 transition-transform duration-200 ${mobileExpanded === nav.title ? 'rotate-90' : ''}`} />
                      </button>
                      <div className={`overflow-hidden transition-all duration-200 ${mobileExpanded === nav.title ? 'max-h-[1500px] opacity-100' : 'max-h-0 opacity-0'}`}>
                        <div className="pl-3 pb-3 space-y-2">
                          {nav.type === 'institutions' && (
                            [...instMegaMenu.professional, ...instMegaMenu.healthcare, ...instMegaMenu.foundation].map((inst) => (
                              <Link key={inst.id} to={`/institution/${inst.id}`} className="block py-1 text-sm text-gray-600 hover:text-primary font-medium">{inst.label}</Link>
                            ))
                          )}
                          {nav.type === 'about' && (
                            [...aboutMegaMenu.identity, ...aboutMegaMenu.leadership, ...aboutMegaMenu.impact].map((m, si) => (
                              <Link key={si} to={m.path} className="block py-1 text-sm text-gray-600 hover:text-primary font-medium">{m.label}</Link>
                            ))
                          )}
                          {nav.type === 'academics' && (
                            [...academicsMegaMenu.streams, ...academicsMegaMenu.excellence, ...academicsMegaMenu.innovation].map((m, si) => (
                              <Link key={si} to={m.path} className="block py-1 text-sm text-gray-600 hover:text-primary font-medium">{m.label}</Link>
                            ))
                          )}
                          {nav.type === 'admissions' && (
                            [...admissionsMegaMenu.guidelines, ...admissionsMegaMenu.enrollment, ...admissionsMegaMenu.scholarships].map((m, si) => (
                              <Link key={si} to={m.path} className="block py-1 text-sm text-gray-600 hover:text-primary font-medium">{m.label}</Link>
                            ))
                          )}
                        </div>
                      </div>
                    </div>
                  ) : (
                    <Link to={nav.path} className="block py-3 text-sm font-semibold text-primary uppercase tracking-wider">{nav.title}</Link>
                  )}
                </div>
              ))}
              <div className="pt-4 mt-2">
                <a 
                  onClick={() => setIsMobileMenuOpen(false)} 
                  href="https://admissions.kcgiedu.org/" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="block w-full text-center bg-secondary text-white py-3 rounded-lg font-semibold text-sm uppercase tracking-wider hover:bg-primary hover:text-white transition-colors"
                >
                  Apply Now
                </a>
              </div>
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
};
