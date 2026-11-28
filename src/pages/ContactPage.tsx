import React, { useState } from 'react';
import { COMPANY_INFO, CATEGORIES } from '../data/products';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Shield,
  Send,
  MessageCircle,
  CheckCircle2,
  FileCheck,
  Building,
  Globe,
  ExternalLink
} from 'lucide-react';

interface ContactPageProps {
  initialSubject?: string;
}

export const ContactPage: React.FC<ContactPageProps> = ({ initialSubject = '' }) => {
  const [formData, setFormData] = useState({
    fullName: '',
    companyName: '',
    email: '',
    phone: '',
    city: '',
    categoryInterest: initialSubject || 'Hydrants & Valves',
    urgency: 'immediate',
    message: '',
  });

  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const refCode = `SF-ENQ-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmittedRef(refCode);

    // Format enquiry details and send directly to WhatsApp 9099092709
    const text = encodeURIComponent(
      `*New Product Enquiry - Shivam Fire (shivamfire.in)*\n\n` +
      `*Ref No:* ${refCode}\n` +
      `*Full Name:* ${formData.fullName}\n` +
      `*Company / Org:* ${formData.companyName || 'N/A'}\n` +
      `*Phone Number:* ${formData.phone}\n` +
      `*Email:* ${formData.email}\n` +
      `*Location / City:* ${formData.city}\n` +
      `*Category of Interest:* ${formData.categoryInterest}\n` +
      `*Delivery Urgency:* ${formData.urgency}\n\n` +
      `*Requirements / Bill of Quantities:*\n${formData.message}`
    );
    window.open(`https://api.whatsapp.com/send?phone=919099092709&text=${text}`, '_blank');
  };

  const handleWhatsApp = () => {
    const refCode = submittedRef || `SF-ENQ-${Math.floor(100000 + Math.random() * 900000)}`;
    const text = encodeURIComponent(
      `*New Product Enquiry - Shivam Fire (shivamfire.in)*\n\n` +
      `*Ref No:* ${refCode}\n` +
      `*Full Name:* ${formData.fullName || 'Customer'}\n` +
      `*Company:* ${formData.companyName || 'N/A'}\n` +
      `*Phone:* ${formData.phone || 'N/A'}\n` +
      `*City:* ${formData.city || 'N/A'}\n` +
      `*Category:* ${formData.categoryInterest}\n` +
      `*Requirements:*\n${formData.message || 'I would like to inquire about fire safety equipment.'}`
    );
    window.open(`https://api.whatsapp.com/send?phone=919099092709&text=${text}`, '_blank');
  };

  return (
    <div className="space-y-16 pb-20 overflow-hidden">
      
      {/* Contact Hero Header */}
      <section className="relative py-14 px-4 sm:px-6 lg:px-8 border-b border-slate-800 bg-slate-950">
        <div className="max-w-7xl mx-auto space-y-4 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-950/70 border border-red-800/50 text-red-300 text-xs font-semibold">
            <Building className="w-3.5 h-3.5 text-red-400" />
            <span>Factory Direct Procurement & Technical Sales</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight font-heading">
            CONTACT & RFQ DESK
          </h1>

          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Submit your Bill of Quantities (BOQ), tender schedule, or urgent product requirements directly to Shivam Fire engineering estimators.
          </p>
        </div>
      </section>

      {/* Main Form & Contact Info Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Left Column: Interactive RFQ Form */}
          <div className="lg:col-span-7 bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-xl">
            {submittedRef ? (
              <div className="py-12 text-center space-y-5">
                <div className="w-16 h-16 rounded-full bg-emerald-950 border border-emerald-600/50 text-emerald-400 flex items-center justify-center mx-auto shadow-lg">
                  <FileCheck className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white font-heading">
                    Enquiry Sent via WhatsApp!
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 mt-2 max-w-md mx-auto">
                    Thank you, <strong className="text-white">{formData.fullName}</strong>. Your enquiry details have been forwarded to our WhatsApp sales desk (<span className="text-emerald-400 font-mono font-semibold">+91 90990 92709</span>).
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 font-mono text-sm max-w-sm mx-auto">
                  <span className="text-xs uppercase text-slate-500 block mb-1">Inquiry Ticket Ref</span>
                  <span className="text-red-400 font-bold text-xl">{submittedRef}</span>
                </div>

                <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3 max-w-sm mx-auto">
                  <button
                    onClick={handleWhatsApp}
                    className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs uppercase tracking-wider transition-colors cursor-pointer"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>WhatsApp Sales Desk</span>
                  </button>

                  <button
                    onClick={() => {
                      setSubmittedRef(null);
                      setFormData({
                        fullName: '',
                        companyName: '',
                        email: '',
                        phone: '',
                        city: '',
                        categoryInterest: 'Hydrants & Valves',
                        urgency: 'immediate',
                        message: '',
                      });
                    }}
                    className="w-full py-3 px-4 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700 transition-colors cursor-pointer"
                  >
                    Submit Another Request
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <h3 className="text-lg font-bold text-white font-heading">
                    Request an Official Technical Quotation
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Fill in your details below and our estimators will provide detailed pricing, datasheets, and delivery terms.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                      Your Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      placeholder="e.g. Vikram Patel"
                      className="w-full text-xs bg-slate-950 border border-slate-800 rounded-lg py-2.5 px-3.5 text-white placeholder:text-slate-600 focus:outline-none focus:border-red-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                      Company / Organization Name
                    </label>
                    <input
                      type="text"
                      value={formData.companyName}
                      onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                      placeholder="e.g. Reliance Projects / L&T"
                      className="w-full text-xs bg-slate-950 border border-slate-800 rounded-lg py-2.5 px-3.5 text-white placeholder:text-slate-600 focus:outline-none focus:border-red-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                      Phone Number (WhatsApp) *
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+91 98250 XXXXX"
                      className="w-full text-xs bg-slate-950 border border-slate-800 rounded-lg py-2.5 px-3.5 text-white placeholder:text-slate-600 focus:outline-none focus:border-red-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                      Corporate / Official Email *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="purchasing@company.com"
                      className="w-full text-xs bg-slate-950 border border-slate-800 rounded-lg py-2.5 px-3.5 text-white placeholder:text-slate-600 focus:outline-none focus:border-red-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                      Primary Product Category
                    </label>
                    <select
                      value={formData.categoryInterest}
                      onChange={(e) => setFormData({ ...formData, categoryInterest: e.target.value })}
                      className="w-full text-xs bg-slate-950 border border-slate-800 rounded-lg py-2.5 px-3.5 text-white focus:outline-none focus:border-red-500 cursor-pointer"
                    >
                      {CATEGORIES.filter(c => c.id !== 'all').map(c => (
                        <option key={c.id} value={c.name}>{c.name}</option>
                      ))}
                      <option value="Turnkey Fire System Package">Turnkey Fire System Package</option>
                      <option value="Annual Maintenance & Spares">Annual Maintenance & Spares</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                      Delivery Location / City *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                      placeholder="e.g. Mumbai, Vadodara, Delhi"
                      className="w-full text-xs bg-slate-950 border border-slate-800 rounded-lg py-2.5 px-3.5 text-white placeholder:text-slate-600 focus:outline-none focus:border-red-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Delivery Urgency
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {[
                      { id: 'immediate', label: 'Immediate' },
                      { id: '1-2 weeks', label: '1–2 Weeks' },
                      { id: 'within a month', label: '1 Month' },
                      { id: 'tender/budgeting', label: 'Tender Stage' },
                    ].map((urg) => (
                      <button
                        key={urg.id}
                        type="button"
                        onClick={() => setFormData({ ...formData, urgency: urg.id as any })}
                        className={`py-2 px-2 text-xs rounded-lg border font-medium transition-colors cursor-pointer text-center ${
                          formData.urgency === urg.id
                            ? 'bg-red-950 text-red-300 border-red-700'
                            : 'bg-slate-950 text-slate-400 border-slate-800 hover:text-white'
                        }`}
                      >
                        {urg.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Project Requirements / Bill of Quantities (BOQ) *
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="List required items (e.g. 20 Nos. 63mm Oblique Landing Valves IS:5290, 5 Nos. Water Monitors 100mm flange, 1000m Type 3 hose)..."
                    className="w-full text-xs bg-slate-950 border border-slate-800 rounded-lg py-2.5 px-3.5 text-white placeholder:text-slate-600 focus:outline-none focus:border-red-500 leading-relaxed"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 px-6 rounded-lg bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white font-bold text-xs uppercase tracking-wider transition-all shadow-xl shadow-red-950/70 cursor-pointer flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  <span>Send Enquiry</span>
                </button>
              </form>
            )}
          </div>

          {/* Right Column: Corporate Contacts & Location */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Quick Contact Cards */}
            <div className="space-y-4">
              {/* Phone Contacts */}
              <div className="p-5 rounded-xl bg-slate-900 border border-slate-800 flex items-start gap-4">
                <div className="p-3 rounded-lg bg-red-950/80 border border-red-800/60 text-red-400 shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white font-heading">Direct Sales & Dispatch</h4>
                  <p className="text-xs text-slate-400 mt-0.5">Mon to Sat: 9:00 AM - 8:00 PM</p>
                  <div className="mt-2 text-xs font-mono space-y-1">
                    <div>
                      <a href="tel:+919099092709" className="text-white hover:text-red-400 font-bold text-sm">
                        +91 90990 92709
                      </a>
                      <span className="text-slate-400 text-[11px] ml-2">(Primary Sales Desk)</span>
                    </div>
                    <div>
                      <a href="tel:+918866800011" className="text-slate-200 hover:text-white font-bold">
                        +91 88668 00011
                      </a>
                      <span className="text-slate-400 text-[11px] ml-2">(Technical Inquiries)</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Email & Website Contacts */}
              <div className="p-5 rounded-xl bg-slate-900 border border-slate-800 flex items-start gap-4">
                <div className="p-3 rounded-lg bg-red-950/80 border border-red-800/60 text-red-400 shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white font-heading">Official Email & Portal</h4>
                  <p className="text-xs text-slate-400 mt-0.5">Instant quotes, tender specs & product catalogs</p>
                  <div className="mt-2 text-xs space-y-1.5">
                    <div>
                      <a href="mailto:shivammarketting7@gmail.com" className="text-white hover:text-red-400 font-medium">
                        shivammarketting7@gmail.com
                      </a>
                    </div>
                    <div className="pt-1 flex items-center gap-1.5 text-slate-400 text-[11px]">
                      <Globe className="w-3.5 h-3.5 text-amber-400" />
                      <span>Official Web:</span>
                      <a href="https://shivamfire.in" target="_blank" rel="noreferrer" className="text-amber-400 hover:underline inline-flex items-center gap-1 font-mono">
                        shivamfire.in
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Office & Showroom Address */}
              <div className="p-5 rounded-xl bg-slate-900 border border-slate-800 flex items-start gap-4">
                <div className="p-3 rounded-lg bg-red-950/80 border border-red-800/60 text-red-400 shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white font-heading">Office & Showroom</h4>
                  <p className="text-xs text-slate-200 mt-1 leading-relaxed">
                    Kim Plaza, 5, Raiya Rd, Mangal Park, Nagrik Bank Society, Nehru Nagar, Rajkot, Gujarat 360007, India
                  </p>
                </div>
              </div>
            </div>

            {/* Direct WhatsApp Action Box */}
            <div className="p-5 rounded-xl bg-emerald-950/40 border border-emerald-800/50 flex items-center justify-between gap-4">
              <div>
                <h4 className="text-sm font-bold text-emerald-300 font-heading">Need Instant Stock Confirmation?</h4>
                <p className="text-xs text-slate-300 mt-0.5">Chat directly on WhatsApp (+91 90990 92709) for live stock and dispatch.</p>
              </div>
              <button
                onClick={handleWhatsApp}
                className="py-2.5 px-4 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs uppercase tracking-wider transition-colors cursor-pointer shrink-0 flex items-center gap-1.5 shadow-lg shadow-emerald-950/50"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp</span>
              </button>
            </div>

            {/* Interactive Location Visual & Google Maps Direction Link */}
            <div className="rounded-xl overflow-hidden border border-slate-800 bg-slate-950 p-4 space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-white">Facility Location & Coordinates</span>
                <span className="font-mono text-slate-400">22.285° N, 70.776° E (Rajkot)</span>
              </div>
              
              <div className="w-full h-36 rounded-lg bg-slate-900 border border-slate-800 relative flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#ef4444_1px,transparent_1px)] [background-size:16px_16px]" />
                <div className="relative z-10 text-center space-y-1.5 px-4">
                  <div className="w-8 h-8 rounded-full bg-red-600 text-white flex items-center justify-center mx-auto animate-bounce shadow-lg">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div className="text-xs font-bold text-white">Shivam Fire (shivamfire.in)</div>
                  <div className="text-[11px] text-slate-300">Kim Plaza, Raiya Road, Rajkot, Gujarat - 360007</div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-between gap-2 pt-1 text-[11px] text-slate-400">
                <span>Location: Raiya Road, Rajkot</span>
                <a
                  href="https://maps.google.com/?q=Kim+Plaza,+5,+Raiya+Rd,+Mangal+Park,+Nehru+Nagar,+Rajkot,+Gujarat+360007"
                  target="_blank"
                  rel="noreferrer"
                  className="text-red-400 hover:text-red-300 font-semibold inline-flex items-center gap-1 transition-colors"
                >
                  <span>Open in Google Maps</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>

          </div>

        </div>
      </div>

    </div>
  );
};
