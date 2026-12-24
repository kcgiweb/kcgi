import React from 'react';
import { AboutLayout } from '../../components/AboutLayout';
import { UserCheck } from 'lucide-react';
import { Link } from 'react-router-dom';

export const AboutChairman: React.FC = () => (
  <AboutLayout
    title="Chairman’s Message"
    subtitle="A word from our visionary leader, Prof. Basavaraj Ramanal"
    icon={UserCheck}
  >
    <div className="flex flex-col lg:flex-row gap-10 lg:gap-14 items-center">
      <div className="lg:w-3/5 space-y-6">
        <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary leading-tight">Empowering Minds, Shaping Futures</h2>
        <div className="text-customText leading-relaxed space-y-4 text-base md:text-lg">
          <p>
            "Education is not just about earning degrees; it is about character building and preparing for the challenges of life. At Karnataka College Group, we provide an environment where students are encouraged to think independently and innovate."
          </p>
          <p className="text-mutedText">
            "Our legacy of nearly three decades is a testament to the trust of thousands of parents. We remain committed to providing strong infrastructure and pedagogical support to our students."
          </p>
        </div>
        <div className="pt-6 border-t border-gray-200">
          <h4 className="text-xl font-bold text-primary">Prof. Basavaraj Ramanal</h4>
          <p className="text-xs font-semibold uppercase text-[#A35400] tracking-widest mt-1">Chairman of KCGI</p>
        </div>
      </div>
      <div className="lg:w-2/5">
        <div className="aspect-[3/4] rounded-2xl overflow-hidden shadow-lg border border-gray-200/80">
          <img src="/assets/images/opt/chairman-dml3ot.webp" className="w-full h-full object-cover object-top" alt="Chairman Prof. Basavaraj Ramanal" />
        </div>
      </div>
    </div>
  </AboutLayout>
);
