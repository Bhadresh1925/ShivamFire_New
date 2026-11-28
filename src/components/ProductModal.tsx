import React, { useState } from 'react';
import { Product } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  Shield,
  CheckCircle2,
  Download,
  Plus,
  MessageCircle,
  FileText,
  Share2,
  Check,
  ChevronRight,
  Sparkles
} from 'lucide-react';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToQuote: (product: Product, quantity: number) => void;
  onQuickQuoteRequest: (product: Product) => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({
  product,
  onClose,
  onAddToQuote,
  onQuickQuoteRequest,
}) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'specs' | 'standards' | 'applications'>('overview');
  const [addedNotice, setAddedNotice] = useState(false);
  const [isZoomed, setIsZoomed] = useState(false);

  if (!product) return null;

  const handleAdd = () => {
    onAddToQuote(product, 1);
    setAddedNotice(true);
    setTimeout(() => setAddedNotice(false), 2200);
  };

  const handleDownloadDatasheet = () => {
    // Generate clean text-based datasheet for download
    const content = `========================================================
SHIVAM FIRE SAFETY SYSTEMS - TECHNICAL DATA SHEET
========================================================
PRODUCT: ${product.name}
MODEL NO: ${product.modelNumber}
STANDARD: ${product.standard}
CATEGORY: ${product.category}
DATE: ${new Date().toLocaleDateString()}
WEBSITE: www.shivamfire.com

DESCRIPTION:
${product.description}

TECHNICAL SPECIFICATIONS:
${Object.entries(product.specs)
  .map(([k, v]) => `• ${k.padEnd(28)}: ${v}`)
  .join('\n')}

CERTIFICATIONS & APPROVALS:
${product.certifications.map((c) => `[✓] ${c}`).join('\n')}

APPLICATIONS:
${product.applications.map((a) => `• ${a}`).join('\n')}

KEY FEATURES:
${product.features.map((f) => `• ${f}`).join('\n')}

CONTACT FOR PROCUREMENT & TENDERS:
Email: sales@shivamfire.com | Phone: +91 98250 12345
Factory: Vatva GIDC, Ahmedabad, Gujarat, India
========================================================`;

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${product.modelNumber}_Technical_Datasheet.txt`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleWhatsApp = () => {
    const text = encodeURIComponent(
      `Hello Shivam Fire, I am interested in inquiring about: ${product.name} (Model: ${product.modelNumber}). Please share the technical catalog and best quotation.`
    );
    window.open(`https://api.whatsapp.com/send?phone=919825012345&text=${text}`, '_blank');
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 lg:p-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
          className="relative w-full max-w-5xl bg-slate-900 border border-slate-700/80 rounded-2xl shadow-2xl shadow-black overflow-hidden flex flex-col max-h-[92vh]"
        >
          {/* Header Bar */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-950/70">
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <span>Catalog</span>
              <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
              <span className="text-red-400 font-medium">{product.category}</span>
              <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
              <span className="font-mono text-slate-300 font-semibold">{product.modelNumber}</span>
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Modal Body - 2 Columns (Image left, Specs right) like high-end E-Commerce PDP */}
          <div className="flex-1 overflow-y-auto p-6 lg:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* Left Column: Product Image Gallery & Trust Highlights */}
            <div className="lg:col-span-5 flex flex-col gap-4">
              <div
                onClick={() => setIsZoomed(!isZoomed)}
                className="relative aspect-square w-full rounded-2xl bg-[#fdfdfd] border border-slate-200 p-8 flex items-center justify-center cursor-zoom-in overflow-hidden group shadow-sm"
              >
                <img
                  src={product.image}
                  alt={product.name}
                  className={`max-h-full max-w-full object-contain mix-blend-multiply transition-transform duration-300 ${
                    isZoomed ? 'scale-150 cursor-zoom-out' : 'group-hover:scale-105'
                  }`}
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    if (!target.src.includes('hero-product-2.png')) {
                      target.src = '/assets/aistudio/hero-product-2.png';
                    }
                  }}
                />

                <div className="absolute bottom-3 right-3 text-[11px] font-mono bg-slate-900/80 text-white px-2.5 py-1 rounded-md pointer-events-none">
                  {isZoomed ? 'Click to minimize' : 'Click to zoom'}
                </div>
              </div>

              {/* Certification badges list */}
              <div className="p-4 rounded-xl bg-slate-950/50 border border-slate-800/80 space-y-2.5">
                <div className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                  <Shield className="w-4 h-4 text-amber-500" />
                  <span>Compliance & Certifications</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {product.certifications.map((cert) => (
                    <span
                      key={cert}
                      className="text-xs font-medium px-2.5 py-1 rounded bg-slate-900 border border-slate-700 text-slate-200 flex items-center gap-1"
                    >
                      <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                      {cert}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons for download & direct contact */}
              <div className="grid grid-cols-2 gap-3 pt-1">
                <button
                  onClick={handleDownloadDatasheet}
                  className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700 transition-colors cursor-pointer"
                >
                  <Download className="w-4 h-4 text-amber-400" />
                  <span>Download Specs</span>
                </button>

                <button
                  onClick={handleWhatsApp}
                  className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg bg-emerald-950/80 hover:bg-emerald-900 border border-emerald-700/60 text-emerald-300 text-xs font-semibold transition-colors cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4 text-emerald-400" />
                  <span>WhatsApp RFQ</span>
                </button>
              </div>
            </div>

            {/* Right Column: E-Commerce Product Specifications & Details */}
            <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
              <div>
                <div className="flex items-center gap-2 text-xs mb-2">
                  <span className="font-mono text-amber-400 font-bold bg-amber-950/40 border border-amber-800/60 px-2 py-0.5 rounded">
                    {product.standard}
                  </span>
                  <span className="text-emerald-400 font-medium flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                    In Stock / Factory Ready
                  </span>
                </div>

                <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight font-heading">
                  {product.name}
                </h2>

                <p className="text-sm text-slate-300 mt-3 leading-relaxed">
                  {product.description}
                </p>

                {/* Tabbed Navigation */}
                <div className="mt-6 border-b border-slate-800 flex items-center gap-2 overflow-x-auto">
                  <button
                    onClick={() => setActiveTab('overview')}
                    className={`py-2 px-3 text-xs font-semibold transition-colors border-b-2 whitespace-nowrap cursor-pointer ${
                      activeTab === 'overview'
                        ? 'border-red-500 text-white'
                        : 'border-transparent text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    Key Features
                  </button>
                  <button
                    onClick={() => setActiveTab('specs')}
                    className={`py-2 px-3 text-xs font-semibold transition-colors border-b-2 whitespace-nowrap cursor-pointer ${
                      activeTab === 'specs'
                        ? 'border-red-500 text-white'
                        : 'border-transparent text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    Technical Specifications
                  </button>
                  <button
                    onClick={() => setActiveTab('applications')}
                    className={`py-2 px-3 text-xs font-semibold transition-colors border-b-2 whitespace-nowrap cursor-pointer ${
                      activeTab === 'applications'
                        ? 'border-red-500 text-white'
                        : 'border-transparent text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    Target Applications
                  </button>
                </div>

                {/* Tab Contents */}
                <div className="py-4">
                  {activeTab === 'overview' && (
                    <ul className="space-y-2.5 text-xs text-slate-300">
                      {product.features.map((feat, idx) => (
                        <li key={idx} className="flex items-start gap-2.5">
                          <CheckCircle2 className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                          <span className="leading-relaxed">{feat}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {activeTab === 'specs' && (
                    <div className="rounded-lg border border-slate-800 overflow-hidden bg-slate-950/60">
                      <table className="w-full text-xs text-left">
                        <tbody>
                          {Object.entries(product.specs).map(([label, val], idx) => (
                            <tr
                              key={label}
                              className={idx % 2 === 0 ? 'bg-slate-900/40' : 'bg-transparent'}
                            >
                              <td className="py-2.5 px-3.5 font-medium text-slate-400 border-b border-slate-800/80 w-1/3">
                                {label}
                              </td>
                              <td className="py-2.5 px-3.5 font-semibold text-slate-200 border-b border-slate-800/80 font-mono-data">
                                {val}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}

                  {activeTab === 'applications' && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-300">
                      {product.applications.map((app, idx) => (
                        <div
                          key={idx}
                          className="p-2.5 rounded-lg bg-slate-950/60 border border-slate-800 flex items-center gap-2"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                          <span>{app}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Purchase / Quotation Module (E-Commerce style direct actions) */}
              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-4">
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="text-white font-bold">OEM Direct Factory Pricing</span>
                  </div>
                  <span className="text-slate-400">Taxes & shipping calculated upon RFQ</span>
                </div>

                {/* Primary Action Buttons */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    onClick={handleAdd}
                    className="flex items-center justify-center gap-2 py-3 px-4 rounded-lg bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs uppercase tracking-wider transition-all cursor-pointer border border-slate-700"
                  >
                    {addedNotice ? (
                      <>
                        <Check className="w-4 h-4 text-emerald-400" />
                        <span className="text-emerald-300">Added to RFQ Cart!</span>
                      </>
                    ) : (
                      <>
                        <Plus className="w-4 h-4" />
                        <span>Add to Inquiry List</span>
                      </>
                    )}
                  </button>

                  <button
                    onClick={() => {
                      onClose();
                      onQuickQuoteRequest(product);
                    }}
                    className="flex items-center justify-center gap-2 py-3 px-4 rounded-lg bg-red-600 hover:bg-red-500 text-white font-bold text-xs uppercase tracking-wider transition-all cursor-pointer shadow-lg shadow-red-950/50"
                  >
                    <FileText className="w-4 h-4" />
                    <span>Instant Price Quote</span>
                  </button>
                </div>
              </div>
            </div>

          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
