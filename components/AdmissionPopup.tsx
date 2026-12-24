import React, { useState, useEffect } from 'react';
import { X, GraduationCap } from 'lucide-react';
import { NoPaperFormsWidget } from './NoPaperFormsWidget';
import { ACADEMIC_YEAR } from '../constants';

export const AdmissionPopup: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    const alreadyDismissed = typeof window !== 'undefined' && sessionStorage.getItem('kcgi_popup_dismissed') === '1';

    if (!alreadyDismissed) {
      timer = setTimeout(() => {
        setIsVisible(true);
      }, 6000);
    }

    // Global listener for apply-trigger clicks
    const handleGlobalTrigger = (e: MouseEvent) => {
      const target = e.target as Element;
      if (target.closest('.apply-trigger')) {
        e.preventDefault();
        setIsVisible(true);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closePopup();
      }
    };

    document.addEventListener('click', handleGlobalTrigger);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      if (timer) clearTimeout(timer);
      document.removeEventListener('click', handleGlobalTrigger);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const closePopup = () => {
    setIsVisible(false);
    try {
      sessionStorage.setItem('kcgi_popup_dismissed', '1');
    } catch {
      // ignore storage errors
    }
  };

  if (!isVisible) return null;

  return (
    <div role="dialog" aria-modal="true" aria-labelledby="admission-popup-title" className="fixed inset-0 z-[200] flex items-center justify-center bg-black/60 backdrop-blur-sm px-4 fade-in-simple">
      <div className="bg-white max-w-4xl w-full rounded-2xl shadow-2xl overflow-hidden relative flex flex-col md:flex-row border border-gray-200">
        <button 
          onClick={closePopup}
          aria-label="Close admissions popup"
          className="absolute top-4 right-4 p-2 text-gray-600 hover:text-primary hover:bg-gray-100 rounded-lg transition-colors z-20"
        >
          <X className="w-5 h-5" />
        </button>
        
        {/* Left Side: Visual/Branding */}
        <div className="hidden md:block w-5/12 bg-primary relative overflow-hidden">
          <img 
            src="/assets/images/opt/homeabout.webp" 
            alt="KCGI Campus" 
            className="w-full h-full object-cover opacity-25"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/70 to-transparent p-8 flex flex-col justify-end text-white">
            <div className="w-11 h-11 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center mb-5">
              <GraduationCap className="w-6 h-6 text-secondary" />
            </div>
            <h2 id="admission-popup-title" className="text-2xl font-serif font-bold leading-snug">Admissions Open {ACADEMIC_YEAR}</h2>
            <p className="mt-3 text-sm text-white/80 leading-relaxed">Speak with our Bengaluru campus admissions desk for course eligibility, fees, and scholarships.</p>
          </div>
        </div>

        {/* Right Side: Form */}
        <div className="flex-1 p-6 md:p-10 overflow-y-auto max-h-[90vh]">
          <div className="mb-6 pr-8">
            <h3 className="text-2xl font-serif font-bold text-primary">Admission Enquiry {ACADEMIC_YEAR}</h3>
            <p className="text-mutedText text-sm mt-1">Request programme guidance for the {ACADEMIC_YEAR} academic session.</p>
          </div>

          <NoPaperFormsWidget />
        </div>
      </div>
    </div>
  );
};
