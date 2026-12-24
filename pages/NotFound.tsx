import React from 'react';
import { Link } from 'react-router-dom';
import { INSTITUTIONS, ACADEMIC_YEAR } from '../constants';

/** Real "not found" page (noindex is set by seo/config.ts for unknown paths). */
export const NotFound: React.FC = () => (
  <div className="pt-28 pb-20 min-h-screen bg-white">
    <div className="container mx-auto px-6 max-w-3xl text-center">
      <p className="text-[#A35400] font-semibold uppercase tracking-widest text-xs mb-3">Error 404</p>
      <h1 className="text-3xl md:text-5xl font-serif font-bold text-primary mb-4">Page not found</h1>
      <p className="text-base md:text-lg text-mutedText mb-8">
        The page you are looking for has moved or no longer exists. Try one of these instead:
      </p>
      <div className="flex flex-wrap justify-center gap-3 mb-12">
        <Link to="/" className="px-6 py-2.5 bg-primary text-white rounded-lg font-semibold text-sm hover:bg-secondary transition-colors">Home</Link>
        <Link to="/admissions" className="px-6 py-2.5 bg-secondary text-white rounded-lg font-semibold text-sm hover:bg-primary transition-colors">Admissions {ACADEMIC_YEAR}</Link>
        <Link to="/contact" className="px-6 py-2.5 border border-primary text-primary rounded-lg font-semibold text-sm hover:bg-primary/5 transition-colors">Contact</Link>
      </div>
      <h2 className="text-xl font-serif font-bold text-primary mb-4">Our institutions</h2>
      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-left text-sm">
        {INSTITUTIONS.map(i => (
          <li key={i.id}>
            <Link to={`/institution/${i.id}`} className="text-customText hover:text-primary underline">{i.name}</Link>
          </li>
        ))}
      </ul>
    </div>
  </div>
);
