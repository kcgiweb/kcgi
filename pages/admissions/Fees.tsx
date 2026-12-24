
import React from 'react';
import { Link } from 'react-router-dom';
import { AdmissionsLayout } from '../../components/AdmissionsLayout';
import { Wallet, Info, AlertTriangle } from 'lucide-react';

export const FeesStructure: React.FC = () => (
  <AdmissionsLayout 
    title="Fees Structure" 
    subtitle="Transparent financial guidelines and institutional fee policies." 
    icon={Wallet}
  >
    <div className="space-y-8">
      <div className="p-7 md:p-8 bg-surface rounded-2xl border border-gray-200/80">
        <h3 className="text-xl font-serif font-bold text-primary mb-3 flex items-center gap-2.5"><Info className="w-5 h-5 text-secondary" /> Fee Policy Overview</h3>
        <p className="text-sm md:text-base text-mutedText leading-relaxed">The fee structure is determined based on the course, university affiliation, and government mandates. It typically includes Tuition Fee, Lab/Clinical Fee, Library Fee, and Examination Fee.</p>
      </div>

      <div className="bg-white border border-gray-200 rounded-2xl p-8 md:p-10 text-center shadow-sm">
        <p className="text-xl font-serif font-bold text-primary mb-3">Request Detailed Course-wise Fee Breakup</p>
        <p className="text-sm md:text-base text-mutedText mb-7 max-w-xl mx-auto">As fees may vary based on quota (Merit/Management) and scholarship eligibility, we recommend contacting our admissions office for a personalized quote.</p>
        <Link to="/admissions/enquiry" className="inline-block bg-primary text-white px-8 py-3.5 rounded-lg font-semibold text-xs uppercase tracking-wider hover:bg-secondary transition-colors shadow-sm">Request Fee Details</Link>
        <p className="mt-5 text-sm font-semibold text-primary">Or call <a href="tel:+918080833000" className="underline hover:text-secondary">080808 33000</a></p>
        <p className="mt-2.5 text-sm text-mutedText">See also <Link to="/admissions/scholarships" className="text-primary font-medium underline">scholarships</Link> and <Link to="/admissions/eligibility" className="text-primary font-medium underline">eligibility</Link>.</p>
      </div>

      <div className="p-6 bg-red-50 rounded-2xl border border-red-200/70 flex gap-4 items-start">
        <AlertTriangle className="text-red-600 shrink-0 w-6 h-6 mt-0.5" />
        <div>
          <h4 className="font-semibold text-red-900 text-sm">Cautionary Note</h4>
          <p className="text-xs md:text-sm text-red-800/80 leading-relaxed mt-1">Please be aware that the institution does not collect any cash payments outside of the authorized bank counters. Always insist on an official stamped receipt for every transaction.</p>
        </div>
      </div>
    </div>
  </AdmissionsLayout>
);
