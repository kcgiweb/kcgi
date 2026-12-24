import React, { useEffect } from 'react';
import { CalendarDays, Mail, Newspaper } from 'lucide-react';
import { Link } from 'react-router-dom';

export const NewsEvents: React.FC = () => {
  useEffect(() => window.scrollTo(0, 0), []);
  return <main className="pt-16 md:pt-20 min-h-screen bg-white">
    <section className="bg-primary py-12 md:py-16"><div className="container mx-auto px-6"><h1 className="text-3xl md:text-5xl font-serif font-bold text-white mb-3">News &amp; Updates</h1><p className="text-base md:text-lg text-white/80 max-w-2xl">Verified campus announcements and event information from Karnataka College Group of Institutions.</p></div></section>
    <section className="container mx-auto px-6 py-12 md:py-16 max-w-5xl"><div className="grid md:grid-cols-2 gap-6"><article className="p-7 md:p-8 rounded-2xl bg-surface border border-gray-200/80"><Newspaper className="w-8 h-8 text-secondary mb-4" /><h2 className="text-2xl font-serif font-bold text-primary mb-3">Campus announcements</h2><p className="text-mutedText text-sm md:text-base leading-relaxed">Only confirmed updates are published here. For the latest admission notice or institution announcement, contact KCGI directly.</p><Link to="/admissions/enquiry" className="inline-flex mt-6 bg-primary text-white px-6 py-2.5 rounded-lg font-semibold text-sm hover:bg-secondary transition-colors">Contact Admissions</Link></article><article className="p-7 md:p-8 rounded-2xl bg-primary text-white"><CalendarDays className="w-8 h-8 text-secondary mb-4" /><h2 className="text-2xl font-serif font-bold mb-3">Events</h2><p className="text-white/80 text-sm md:text-base leading-relaxed">Event dates, venues and registration details will be published after they are confirmed by the relevant institution.</p><a href="mailto:admissions@kcgiedu.org" className="inline-flex items-center mt-6 bg-white text-primary px-6 py-2.5 rounded-lg font-semibold text-sm hover:bg-secondary hover:text-white transition-colors"><Mail className="w-4 h-4 mr-2" /> Email KCGI</a></article></div></section>
  </main>;
};
