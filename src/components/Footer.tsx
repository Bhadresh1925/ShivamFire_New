import React from 'react';
import { PageType } from '../types';
import { COMPANY_INFO } from '../data/products';
import { Phone, Mail, MapPin, Shield, CheckCircle2, Award, Clock, Flame } from 'lucide-react';

interface FooterProps {
  onNavigate: (page: PageType) => void;
  onFilterCategory?: (categoryId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onFilterCategory }) => {
  return (
    <footer className="bg-slate-950 border-t border-slate-800 text-slate-400">
      {/* Upper Certified Engineering Strip */}
      <div className="border-b border-slate-800/80 bg-slate-900/50 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="flex items-start gap-3">
            <div className="p-2.5 rounded-lg bg-red-950/60 border border-red-800/50 text-red-400 shrink-0">
              <Shield className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-white font-semibold text-sm">BIS & ISI Certified</h4>
              <p className="text-xs text-slate-400 mt-0.5">Strict adherence to Indian & International fire safety codes (IS:5290, IS:903, IS:884).</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="p-2.5 rounded-lg bg-red-950/60 border border-red-800/50 text-red-400 shrink-0">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-white font-semibold text-sm">100% Hydrostatic Tested</h4>
              <p className="text-xs text-slate-400 mt-0.5">Every valve and body tested at 21+ bar prior to factory dispatch.</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="p-2.5 rounded-lg bg-red-950/60 border border-red-800/50 text-red-400 shrink-0">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-white font-semibold text-sm">Turnkey Supply & Spares</h4>
              <p className="text-xs text-slate-400 mt-0.5">Direct OEM manufacturing with guaranteed replacement components.</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="p-2.5 rounded-lg bg-red-950/60 border border-red-800/50 text-red-400 shrink-0">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-white font-semibold text-sm">24x7 Emergency Line</h4>
              <p className="text-xs text-slate-400 mt-0.5">Dedicated rapid response dispatch for urgent industrial requirements.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Directory */}
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-red-600 to-amber-500 flex items-center justify-center text-white shadow-md shadow-red-950/50 shrink-0">
                <Flame className="w-5 h-5 fill-white text-white" />
              </div>
              <div>
                <span className="text-2xl font-black text-white font-heading">SHIVAM</span>{' '}
                <span className="text-2xl font-black text-red-500 font-heading">FIRE</span>
              </div>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed pr-4">
              Shivam Fire is an established manufacturer, exporter, and turnkey contractor of premium fire fighting equipment, landing valves, water monitors, mobile foam units, and integrated life safety systems protecting industrial installations nationwide.
            </p>
            <div className="pt-2 text-xs text-slate-400 space-y-1">
              <div><strong className="text-slate-300">GSTIN:</strong> <span className="font-mono">{COMPANY_INFO.gstin}</span></div>
              <div><strong className="text-slate-300">Quality Standard:</strong> ISO 9001:2015 Accredited</div>
            </div>
          </div>

          {/* Quick Navigation */}
          <div>
            <h4 className="text-white font-bold text-sm tracking-wider uppercase mb-4 font-heading">
              Company
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button
                  onClick={() => onNavigate('home')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Home Overview
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('about')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  About Our Legacy
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('products')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Equipment Catalog
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('contact')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Contact & RFQ
                </button>
              </li>
            </ul>
          </div>

          {/* Product Categories */}
          <div>
            <h4 className="text-white font-bold text-sm tracking-wider uppercase mb-4 font-heading">
              Equipment Lines
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button
                  onClick={() => {
                    onNavigate('products');
                    if (onFilterCategory) onFilterCategory('hydrants');
                  }}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  Hydrant Valves & Breechings
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    onNavigate('products');
                    if (onFilterCategory) onFilterCategory('nozzles');
                  }}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  Water Monitors & Nozzles
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    onNavigate('products');
                    if (onFilterCategory) onFilterCategory('hoses');
                  }}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  Hose Reels & Delivery Hoses
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    onNavigate('products');
                    if (onFilterCategory) onFilterCategory('foam');
                  }}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  Mobile Foam Trolleys & Inductors
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    onNavigate('products');
                    if (onFilterCategory) onFilterCategory('extinguishers');
                  }}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  Certified Extinguishers
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    onNavigate('products');
                    if (onFilterCategory) onFilterCategory('alarms');
                  }}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  Fire Alarms & Detection
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Dispatch Info */}
          <div>
            <h4 className="text-white font-bold text-sm tracking-wider uppercase mb-4 font-heading">
              Headquarters
            </h4>
            <div className="space-y-3 text-xs leading-relaxed">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                <span>{COMPANY_INFO.address}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-red-500 shrink-0" />
                <a href={`tel:${COMPANY_INFO.phone}`} className="hover:text-white font-mono">
                  {COMPANY_INFO.phone}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-red-500 shrink-0" />
                <a href={`mailto:${COMPANY_INFO.email}`} className="hover:text-white">
                  {COMPANY_INFO.email}
                </a>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Bottom Copyright */}
      <div className="border-t border-slate-900 py-6 px-4 sm:px-6 lg:px-8 text-xs text-slate-400">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© {new Date().getFullYear()} Shivam Fire Safety Systems. All rights reserved.</p>
          <div className="flex items-center gap-4 text-slate-400">
            <span>IS: 5290 / IS: 903 Compliant</span>
            <span>·</span>
            <span>National Building Code 2016</span>
            <span>·</span>
            <span>ISO 9001:2015</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
