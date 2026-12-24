
import React, { useEffect } from 'react';
import { 
  MapPin, 
  Phone, 
  Mail, 
  Briefcase, 
  ArrowRight,
  ChevronRight,
  User,
  MailSearch,
  MessageSquare,
  Bookmark,
  ExternalLink
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { NoPaperFormsWidget } from '../components/NoPaperFormsWidget';

export const ContactUs: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Updated to correct institutional location coordinates and CID provided by user
  const googleMapsUrl = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3886.12282255013!2d77.63337197576566!3d13.086074912959635!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae183352e8af21%3A0xa842e197d612053f!2sKarnataka%20College%20Group%20of%20Institutions!5e0!3m2!1sen!2sin!4v1738734812345!5m2!1sen!2sin";
  const externalMapsLink = "https://www.google.com/maps/place/Karnataka+College+Group+of+Institutions/@13.0860698,77.6355606,17z/data=!3m1!4b1!4m6!3m5!1s0x3bae183352e8af21:0xa842e197d612053f!8m2!3d13.0860698!4d77.6355606!16s%2Fg%2F11l244r1vl?entry=ttu";

  return (
    <div className="pt-16 md:pt-20 min-h-screen bg-white">
      {/* Header Section */}
      <div className="bg-primary py-12 md:py-16 border-b border-primary/10">
        <div className="container mx-auto px-6 text-white">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-white/70 text-xs font-semibold uppercase tracking-wider mb-5">
            <Link to="/" className="hover:text-white transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-secondary">Contact Us</span>
          </nav>
          <h1 className="text-3xl md:text-5xl font-serif font-bold leading-tight">Connect with Our Campus</h1>
          <p className="text-base md:text-lg text-white/80 max-w-2xl mt-3">Your gateway to professional education in Bengaluru. Reach out to our admissions or campus office today.</p>
        </div>
      </div>

      <div className="container mx-auto px-6 py-12 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Contact Card */}
          <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm p-6 md:p-10 border border-gray-200/80">
            <h2 className="text-2xl md:text-3xl font-serif font-bold text-primary mb-6">Send us a Message</h2>
            <NoPaperFormsWidget />
          </div>

          {/* Side Info Cards */}
          <div className="space-y-6">
            <div className="bg-primary p-7 md:p-8 rounded-2xl text-white shadow-md">
              <h3 className="text-xl font-serif font-bold text-secondary mb-6">Campus Office</h3>
              <div className="space-y-5">
                <div className="flex gap-3.5">
                   <div className="w-9 h-9 bg-white/10 rounded-lg flex items-center justify-center border border-white/10 shrink-0"><MapPin className="w-4 h-4 text-secondary" /></div>
                   <p className="text-sm leading-relaxed text-white/90">33/2, Hegde Nagar Main Rd, Yelahanka, Bengaluru, Karnataka 560064</p>
                </div>
                <div className="flex gap-3.5">
                   <div className="w-9 h-9 bg-white/10 rounded-lg flex items-center justify-center border border-white/10 shrink-0"><Phone className="w-4 h-4 text-secondary" /></div>
                   <div>
                     <a href="tel:+918080833000" className="text-base font-semibold hover:text-secondary transition-colors">080808 33000</a>
                     <p className="text-[11px] uppercase font-semibold text-white/60 mt-0.5">Helpline</p>
                   </div>
                </div>
                <div className="flex gap-3.5">
                   <div className="w-9 h-9 bg-white/10 rounded-lg flex items-center justify-center border border-white/10 shrink-0"><Mail className="w-4 h-4 text-secondary" /></div>
                   <div>
                     <a href="mailto:admissions@kcgiedu.org" className="text-sm font-semibold break-all hover:text-secondary transition-colors">admissions@kcgiedu.org</a>
                     <p className="text-[11px] uppercase font-semibold text-white/60 mt-0.5">Admissions &amp; Support</p>
                   </div>
                </div>
              </div>
            </div>

            <Link to="/admissions/enquiry" className="bg-surface p-5 rounded-2xl border border-gray-200/80 flex items-center justify-between group hover:border-primary/30 transition-colors">
               <div className="flex items-center gap-3.5">
                 <div className="w-11 h-11 bg-white border border-gray-200/80 rounded-xl flex items-center justify-center text-primary"><Briefcase className="w-5 h-5" /></div>
                 <div>
                   <h4 className="font-semibold text-primary">Careers &amp; Enquiries</h4>
                   <p className="text-xs font-medium text-mutedText">Connect with our office</p>
                 </div>
               </div>
               <ArrowRight className="w-4 h-4 text-secondary group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </div>

      {/* Map Section */}
      <section className="py-12 md:py-16 bg-surface border-t border-gray-100">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-8">
            <div className="max-w-2xl">
              <h2 className="text-2xl md:text-4xl font-serif font-bold text-primary mb-2">Locate Our Campus</h2>
              <p className="text-base text-mutedText leading-relaxed">
                Our main campus is situated at <span className="font-semibold text-primary">33/2, Hegde Nagar Main Rd, Yelahanka</span>.
              </p>
            </div>
            <a 
              href={externalMapsLink} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="px-5 py-2.5 bg-white text-primary border border-gray-200 rounded-lg font-semibold text-xs uppercase tracking-wider inline-flex items-center gap-2 hover:bg-primary hover:text-white transition-colors"
            >
              Open in Google Maps <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="w-full aspect-[21/9] min-h-[380px] bg-gray-100 rounded-2xl overflow-hidden border border-gray-200 shadow-sm relative">
            <iframe 
              src={googleMapsUrl}
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={true} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Campus Location Map"
            />
          </div>
        </div>
      </section>
    </div>
  );
};
