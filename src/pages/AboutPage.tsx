import React from 'react';
import { PageType } from '../types';
import { COMPANY_INFO } from '../data/products';
import { motion } from 'motion/react';
import {
  Shield,
  Award,
  CheckCircle2,
  Users,
  Factory,
  Gauge,
  PhoneCall,
  Download,
  Flame,
  ArrowRight
} from 'lucide-react';

interface AboutPageProps {
  onNavigate: (page: PageType) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  const milestones = [
    { year: '1999', title: 'Founding of Shivam Fire', desc: 'Started specialized brass foundry and machining workshop in Rajkot, Gujarat.' },
    { year: '2006', title: 'BIS & ISI Certification', desc: 'Achieved formal BIS license for IS:5290 Hydrant Landing Valves and IS:903 Branch Pipes.' },
    { year: '2014', title: 'Automated Testing Yard', desc: 'Installed continuous digital hydrostatic testing rigs and computerized flow measurement benches.' },
    { year: '2021', title: 'Export & Marine Grade Line', desc: 'Launched specialized SS316 foam monitors and seawater resistant bronze equipment for maritime docks.' },
  ];

  return (
    <div className="space-y-20 pb-20 overflow-hidden">
      
      {/* About Hero Header */}
      <section className="relative py-16 px-4 sm:px-6 lg:px-8 border-b border-slate-800 bg-slate-950">
        <div className="max-w-7xl mx-auto text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-950/70 border border-red-800/50 text-red-300 text-xs font-semibold">
            <Flame className="w-3.5 h-3.5 text-red-500" />
            <span>25+ Years of Dedicated Protection</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight font-heading">
            ABOUT SHIVAM FIRE SAFETY
          </h1>

          <p className="text-sm sm:text-base text-slate-300 max-w-3xl mx-auto leading-relaxed">
            Founded with a vision to protect human lives and industrial infrastructure, Shivam Fire is an established manufacturer of certified fire protection hardware, hydraulic valves, and emergency suppression equipment.
          </p>
        </div>
      </section>

      {/* Main Story & Team Photo Showcase (User uploaded asset fire-safety-about-img_2ef6c074.jpeg) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Real Team Photo */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-2xl overflow-hidden border border-slate-700 shadow-2xl bg-slate-900">
              <img
                src="/assets/aistudio/fire-safety-about-img_2ef6c074.jpeg"
                alt="Shivam Fire Certified Safety Engineers and Technicians"
                className="w-full h-auto object-cover max-h-[460px]"
              />
              <div className="p-4 bg-slate-950/90 border-t border-slate-800 flex items-center justify-between text-xs">
                <div>
                  <div className="font-bold text-white">Shivam Fire Engineering Division</div>
                  <div className="text-slate-400">Certified Safety Engineers & Production Technicians</div>
                </div>
                <span className="font-mono text-red-400 font-bold">Est. 1999</span>
              </div>
            </div>
          </div>

          {/* Story Narrative */}
          <div className="lg:col-span-6 space-y-5">
            <div className="text-xs font-bold uppercase tracking-wider text-red-500">
              Our Industrial Heritage
            </div>

            <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight font-heading">
              Built on Uncompromising Precision & Safety Compliance.
            </h2>

            <p className="text-sm text-slate-300 leading-relaxed">
              In fire emergencies, equipment failure is simply not an option. A sticking landing valve spindle or porous casting can jeopardize an entire firefighting operation. That is why <strong>Shivam Fire</strong> engineers every piece of equipment with premium metallurgy—from leaded tin bronze (LTB-2) to marine-grade SS316 stainless steel.
            </p>

            <p className="text-sm text-slate-400 leading-relaxed">
              Over the last two and a half decades, our equipment has been installed in thousands of residential high-rises, commercial business districts, petroleum refineries, and power generation stations across the country.
            </p>

            <div className="grid grid-cols-2 gap-4 pt-3">
              <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800">
                <div className="text-2xl font-black text-white font-mono-data">100%</div>
                <div className="text-xs text-slate-400 mt-1">Hydrostatic Proof Tested</div>
              </div>
              <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800">
                <div className="text-2xl font-black text-white font-mono-data">18,500+</div>
                <div className="text-xs text-slate-400 mt-1">Industrial Installations</div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Core Engineering Pillars */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="text-xs uppercase font-bold tracking-wider text-red-500 mb-1">
            Manufacturing Standards
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight font-heading">
            Our Four Quality Pillars
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="p-6 rounded-xl bg-slate-900 border border-slate-800 space-y-3">
            <div className="p-3 rounded-lg bg-red-950/60 border border-red-800/50 text-red-400 w-fit">
              <Shield className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-white font-heading">Certified Metallurgy</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              We exclusively pour certified ingot gunmetal (LTB-2), forging brass, and virgin aluminum alloys with batch spectrometer chemical verification.
            </p>
          </div>

          <div className="p-6 rounded-xl bg-slate-900 border border-slate-800 space-y-3">
            <div className="p-3 rounded-lg bg-red-950/60 border border-red-800/50 text-red-400 w-fit">
              <Gauge className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-white font-heading">Rigorous Hydrotesting</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Every valve, riser inlet, and monitor is pressurized to 21+ bar (300 PSI) for zero leakage and zero pressure drop across sealing surfaces.
            </p>
          </div>

          <div className="p-6 rounded-xl bg-slate-900 border border-slate-800 space-y-3">
            <div className="p-3 rounded-lg bg-red-950/60 border border-red-800/50 text-red-400 w-fit">
              <Award className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-white font-heading">BIS / ISI Licensing</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Direct ISI marked product lines with full compliance to National Building Code (NBC) 2016 norms and local Fire Department approvals.
            </p>
          </div>

          <div className="p-6 rounded-xl bg-slate-900 border border-slate-800 space-y-3">
            <div className="p-3 rounded-lg bg-red-950/60 border border-red-800/50 text-red-400 w-fit">
              <Factory className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-white font-heading">OEM Spares Support</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Full lifecycle availability for replacement spindles, washers, blank caps, chains, and coupling adaptors directly from factory stock.
            </p>
          </div>
        </div>
      </section>

      {/* Production & Demonstration Yard (User's live photo) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl bg-slate-900 border border-slate-800 p-8 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          <div className="lg:col-span-6 space-y-4">
            <div className="text-xs font-bold uppercase tracking-wider text-amber-400">
              Live Field Testing
            </div>
            <h3 className="text-2xl font-bold text-white font-heading">
              Extinguisher & Foam Discharge Proving Ground
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              At our testing facility in Vatva GIDC, Ahmedabad, all foam induction units, FB5X branch pipes, and multi-type fire extinguishers undergo live flammable liquid burn simulations. We verify foam blanket durability, expansion ratios (1:8 to 1:12), and knockdown times in realistic weather conditions.
            </p>
            <div className="pt-2">
              <button
                onClick={() => onNavigate('contact')}
                className="py-2.5 px-4 rounded-lg bg-red-600 hover:bg-red-500 text-white text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
              >
                Schedule Facility Visit
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative rounded-xl overflow-hidden border border-slate-700 shadow-xl">
              <img
                src="/assets/aistudio/about-us-section-background-img_b2d9609a.jpg"
                alt="Shivam Fire Live Demonstration Field"
                className="w-full h-auto object-cover max-h-[340px]"
              />
            </div>
          </div>

        </div>
      </section>

      {/* Company Timeline */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight font-heading">
            Our Journey of Growth
          </h2>
        </div>

        <div className="space-y-6">
          {milestones.map((m, idx) => (
            <div
              key={idx}
              className="p-5 rounded-xl bg-slate-900/70 border border-slate-800 flex flex-col sm:flex-row items-start sm:items-center gap-4"
            >
              <div className="px-3.5 py-1.5 rounded-lg bg-red-950 border border-red-800 text-red-400 font-mono font-bold text-sm shrink-0">
                {m.year}
              </div>
              <div className="flex-1">
                <h4 className="text-sm font-bold text-white font-heading">{m.title}</h4>
                <p className="text-xs text-slate-400 mt-0.5">{m.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Box */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl bg-slate-900 border border-slate-800 p-8 sm:p-12 text-center space-y-5">
          <h3 className="text-2xl font-bold text-white font-heading">
            Ready to Equip Your Facility with Certified Fire Safety Systems?
          </h3>
          <p className="text-xs sm:text-sm text-slate-300 max-w-xl mx-auto leading-relaxed">
            Our technical engineers review project drawings, bill of quantities (BOQ), and supply complete turnkey packages with test reports.
          </p>
          <div className="flex justify-center gap-4 pt-2">
            <button
              onClick={() => onNavigate('products')}
              className="py-3 px-6 rounded-lg bg-red-600 hover:bg-red-500 text-white text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
            >
              Explore Equipment Catalog
            </button>
            <button
              onClick={() => onNavigate('contact')}
              className="py-3 px-6 rounded-lg bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold uppercase tracking-wider transition-colors border border-slate-700 cursor-pointer"
            >
              Contact Sales Office
            </button>
          </div>
        </div>
      </section>

    </div>
  );
};
