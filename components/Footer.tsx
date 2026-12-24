
import React from 'react';
import { Mail, Phone, MapPin, Facebook, Instagram, Twitter, Linkedin, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ACADEMIC_YEAR } from '../constants';

export const Footer: React.FC = () => {
  const logoUrl = "/assets/images/logo-480.webp";
  const externalMapsLink = "https://www.google.com/maps/place/Karnataka+College+Group+of+Institutions/@13.0860698,77.6355606,17z/data=!3m1!4b1!4m6!3m5!1s0x3bae183352e8af21:0xa842e197d612053f!8m2!3d13.0860698!4d77.6355606!16s%2Fg%2F11l244r1vl?entry=ttu";

  return (
    <footer className="bg-surface text-customText pt-14 pb-8 border-t border-gray-200">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="space-y-5">
            <div className="flex items-center">
              <img 
                src={logoUrl} 
                alt="Karnataka College Group of Institutions"
                width={480}
                height={127}
                loading="lazy"
                className="h-14 w-auto"
              />
            </div>
            <p className="text-mutedText leading-relaxed text-sm">
              Providing world-class education since 1997 across multiple disciplines, fostering innovation and professional excellence.
            </p>
            <div className="flex gap-3">
              {[
                { Icon: Facebook, href: "https://facebook.com/Kcgiedu", label: "KCGI on Facebook" },
                { Icon: Instagram, href: "https://instagram.com/Kcgiedu", label: "KCGI on Instagram" },
                { Icon: Twitter, href: "https://twitter.com/Kcgiedu", label: "KCGI on X (Twitter)" },
                { Icon: Linkedin, href: "https://linkedin.com/company/kcgiedu", label: "KCGI on LinkedIn" },
                { Icon: (props: any) => (
                  <svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.42a2.78 2.78 0 0 0-1.94 2C1 8.14 1 12 1 12s0 3.86.46 5.58a2.78 2.78 0 0 0 1.94 2c1.72.42 8.6.42 8.6.42s6.88 0 8.6-.42a2.78 2.78 0 0 0 1.94-2C23 15.86 23 12 23 12s0-3.86-.46-5.58z" />
                    <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" />
                  </svg>
                ), href: "https://youtube.com/@kcgiedu?si=5nI63pg8UhxbekMg", label: "KCGI on YouTube" }
              ].map(({ Icon, href, label }, i) => (
                <a 
                  key={i} 
                  href={href} 
                  aria-label={label}
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="w-9 h-9 rounded-lg bg-primary/5 flex items-center justify-center hover:bg-secondary text-primary hover:text-white transition-colors"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h2 className="text-primary font-semibold uppercase tracking-wider mb-5 text-xs">Quick Links</h2>
            <ul className="space-y-3 text-sm">
              <li><Link to="/admissions" className="text-gray-700 hover:text-primary transition-colors">Admissions {ACADEMIC_YEAR}</Link></li>
              <li><Link to="/academics" className="text-gray-700 hover:text-primary transition-colors">Courses &amp; Academics</Link></li>
              <li><Link to="/admissions/fees" className="text-gray-700 hover:text-primary transition-colors">Fees Structure</Link></li>
              <li><Link to="/facilities" className="text-gray-700 hover:text-primary transition-colors">Campus Facilities</Link></li>
              <li><Link to="/placements" className="text-gray-700 hover:text-primary transition-colors">Placements</Link></li>
              <li><Link to="/contact" className="text-gray-700 hover:text-primary transition-colors">Contact Us</Link></li>
              <li><Link to="/about" className="text-gray-700 hover:text-primary transition-colors">About KCGI</Link></li>
            </ul>
          </div>

          {/* Academic information */}
          <div>
            <h2 className="text-primary font-semibold uppercase tracking-wider mb-5 text-xs">Academic Information</h2>
            <ul className="space-y-3 text-sm">
              <li className="text-gray-700">11 institutions on one Bengaluru campus</li>
              <li className="text-gray-700">Healthcare, law, management and school education</li>
              <li className="text-gray-700">Programme-specific documents available from Admissions</li>
              <li><Link to="/academics" className="text-primary font-medium hover:underline">Explore courses and institutions</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h2 className="text-primary font-semibold uppercase tracking-wider mb-5 text-xs">Bengaluru Campus</h2>
            <ul className="space-y-3.5 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-secondary flex-shrink-0 mt-1" />
                <div>
                  <a 
                    href={externalMapsLink} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="text-gray-700 hover:text-primary transition-colors leading-relaxed block"
                  >
                    33/2, Hegde Nagar Main Rd, Yelahanka, Thirumenahalli, Bengaluru, Karnataka 560064
                  </a>
                  <a 
                    href={externalMapsLink} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="text-xs font-semibold uppercase tracking-wider text-[#A35400] mt-1.5 inline-flex items-center gap-1 hover:underline"
                  >
                    Get Directions <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-secondary flex-shrink-0" />
                <a href="tel:+918080833000" className="text-gray-700 hover:text-primary transition-colors font-medium">080808 33000</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-secondary flex-shrink-0" />
                <a href="mailto:admissions@kcgiedu.org" className="text-gray-700 hover:text-primary transition-colors font-medium">admissions@kcgiedu.org</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-200 pt-6 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-600">
          <p>© 2026 Karnataka College Group of Institutions (KCGI). All Rights Reserved.</p>
          <div className="flex gap-6 font-medium">
            <Link to="/privacy-policy" className="hover:text-primary transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-primary transition-colors">Terms & Conditions</Link>
            <a href="/sitemap.xml" className="hover:text-primary transition-colors">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
