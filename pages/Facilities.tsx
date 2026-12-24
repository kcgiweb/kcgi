import React, { useEffect } from 'react';
import { 
  Book, 
  FlaskConical, 
  Home, 
  Bus, 
  Trophy, 
  Stethoscope, 
  ChevronRight,
  ShieldCheck,
  Wifi,
  Coffee
} from 'lucide-react';

export const Facilities: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const facilityList = [
    { 
      title: 'Central Library', 
      icon: Book, 
      desc: 'Over 50,000 volumes, e-journals, and high-speed digital research terminals.', 
      img: '/assets/images/opt/central-library.webp'
    },
    { 
      title: 'Advanced Laboratories', 
      icon: FlaskConical, 
      desc: 'CPCSEA approved animal house and industry-standard pharmaceutical & clinical labs.', 
      img: '/assets/images/opt/advanced-laboratories.webp'
    },
    { 
      title: 'Separate Hostels', 
      icon: Home, 
      desc: 'Hygienic, secure, and comfortable accommodation for boys and girls with 24/7 power & Wi-Fi.', 
      img: '/assets/images/opt/separate-hostels.webp'
    },
    { 
      title: 'Transportation', 
      icon: Bus, 
      desc: 'Fleet of buses covering all major parts of Bengaluru for safe commuting.', 
      img: '/assets/images/opt/transportation.webp'
    },
    { 
      title: 'Sports & Fitness', 
      icon: Trophy, 
      desc: 'Indoor and outdoor sports arenas including a pool, gym, and cricket ground.', 
      img: '/assets/images/opt/sports-fitness.webp'
    },
    { 
      title: 'Medical Facilities', 
      icon: Stethoscope, 
      desc: 'On-campus health center with 24/7 ambulance service and nursing staff.', 
      img: '/assets/images/opt/medical-facilities.webp'
    },
  ];

  return (
    <div className="pt-16 md:pt-20 min-h-screen bg-white">
      <div className="bg-primary py-12 md:py-16 border-b border-primary/10">
        <div className="container mx-auto px-6">
          <h1 className="text-3xl md:text-5xl font-serif font-bold text-white mb-3">Campus Facilities</h1>
          <p className="text-base md:text-lg text-white/80 max-w-2xl">Modern infrastructure designed to support academic excellence and holistic student development.</p>
        </div>
      </div>

      <div className="container mx-auto px-6 py-14 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {facilityList.map((f, i) => (
            <div key={i} className="group bg-white rounded-2xl overflow-hidden border border-gray-200/80 shadow-sm hover:shadow-md transition-shadow flex flex-col">
              <div className="h-52 overflow-hidden relative">
                <img src={f.img} alt={f.title} loading="lazy" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                <div className="absolute top-3.5 left-3.5 w-10 h-10 bg-white rounded-lg flex items-center justify-center text-primary shadow-sm">
                  <f.icon className="w-5 h-5" />
                </div>
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-serif font-bold text-primary mb-2">{f.title}</h3>
                <p className="text-sm text-mutedText leading-relaxed mb-5 flex-grow">{f.desc}</p>
                <div className="flex gap-4 border-t border-gray-100 pt-4">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-mutedText uppercase tracking-wider">
                    <ShieldCheck className="w-3.5 h-3.5 text-secondary"/> Secure
                  </div>
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-mutedText uppercase tracking-wider">
                    <Wifi className="w-3.5 h-3.5 text-secondary"/> High-Speed
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-surface rounded-2xl p-6 md:p-10 border border-gray-200/80 text-center">
          <h2 className="text-2xl md:text-3xl font-serif font-bold text-primary mb-6">Campus Glimpse</h2>
          <div className="aspect-video max-w-4xl mx-auto bg-black rounded-xl overflow-hidden shadow-md relative">
             <img src="/assets/images/opt/sla-9058-y5xdri.webp" alt="KCGI campus in Yelahanka, Bengaluru" loading="lazy" className="w-full h-full object-cover opacity-90" />
          </div>
        </div>
      </div>
    </div>
  );
};