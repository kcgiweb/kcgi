
import React from 'react';
/* Fix: Import from the correct layout component file and fix the path */
import { AdmissionsLayout } from '../../components/AdmissionsLayout';
import { Send, Phone, Mail, MapPin, ArrowRight, User, PhoneCall, MailSearch, GraduationCap, MessageSquare } from 'lucide-react';
import { INSTITUTIONS, ACADEMIC_YEAR } from '../../constants';
import { NoPaperFormsWidget } from '../../components/NoPaperFormsWidget';

export const AdmissionEnquiry: React.FC = () => (
  <AdmissionsLayout 
    title={`Admission Enquiry ${ACADEMIC_YEAR}`} 
    subtitle={`Connect with our counselors to start your journey with ${ACADEMIC_YEAR} admissions.`} 
    icon={Send}
  >
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-10">
      <div className="lg:col-span-2">
        <div className="bg-white p-6 md:p-10 rounded-2xl border border-gray-200/80 shadow-sm">
          <h3 className="text-2xl font-serif font-bold text-primary mb-6 flex items-center gap-3">
             <div className="w-1 h-7 bg-secondary rounded-full" /> Personal Information
          </h3>
          <NoPaperFormsWidget />
        </div>
      </div>

      <div className="space-y-6">
        <div className="bg-primary p-7 md:p-8 rounded-2xl text-white shadow-md flex flex-col">
           <h3 className="text-xl font-serif font-bold text-secondary mb-5">Campus Info</h3>
           
           <div className="h-px bg-white/15 w-full mb-6" />

           <div className="space-y-6">
              <div className="flex gap-3.5 items-start">
                <MapPin className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
                <p className="text-sm leading-relaxed text-white/90">
                  33/2, Hegde Nagar Main Rd,<br />
                  Yelahanka, Thirumenahalli,<br />
                  Bengaluru, 560064
                </p>
              </div>

              <div className="flex gap-3.5 items-start">
                <Phone className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
                <div>
                  <a href="tel:+918080833000" className="text-lg font-semibold tracking-tight text-white hover:text-secondary transition-colors">080808 33000</a>
                  <p className="text-[11px] font-semibold uppercase text-white/60 tracking-wider mt-0.5">Direct Admissions</p>
                </div>
              </div>

              <div className="flex gap-3.5 items-start">
                <Mail className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
                <div>
                  <a href="mailto:admissions@kcgiedu.org" className="text-sm font-semibold text-white break-all hover:text-secondary transition-colors">admissions@kcgiedu.org</a>
                  <p className="text-[11px] font-semibold uppercase text-white/60 tracking-wider mt-0.5">Official Helpdesk</p>
                </div>
              </div>
           </div>
        </div>
        
        <div className="p-6 bg-surface rounded-2xl border border-gray-200/80 flex flex-col items-center text-center">
           <div className="w-12 h-12 bg-white border border-gray-200/80 rounded-xl flex items-center justify-center text-primary mb-4">
             <GraduationCap className="w-6 h-6"/>
           </div>
           <h4 className="font-bold text-primary mb-1.5 text-base">Academic Visit</h4>
           <p className="text-xs text-mutedText leading-relaxed">Book a personalized campus tour of our clinical laboratories and smart classrooms.</p>
        </div>
      </div>
    </div>
  </AdmissionsLayout>
);
