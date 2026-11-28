import React, { useState } from 'react';
import { QuoteItem, RFQFormData } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  Trash2,
  Plus,
  Minus,
  FileCheck,
  Send,
  MessageCircle,
  Copy,
  Check,
  Building,
  Shield,
  ShoppingBag
} from 'lucide-react';

interface QuoteCartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: QuoteItem[];
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
  onSubmitInquiry: (data: RFQFormData) => void;
}

export const QuoteCartDrawer: React.FC<QuoteCartDrawerProps> = ({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onSubmitInquiry,
}) => {
  const [formData, setFormData] = useState<RFQFormData>({
    fullName: '',
    companyName: '',
    email: '',
    phone: '',
    city: '',
    categoryInterest: 'Bulk Purchase / Turnkey Supply',
    urgency: 'immediate',
    message: '',
  });

  const [submittedReference, setSubmittedReference] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const refCode = `SF-RFQ-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmittedReference(refCode);

    onSubmitInquiry({
      ...formData,
      items: items.map((i) => ({
        id: i.product.id,
        name: i.product.name,
        quantity: i.quantity,
      })),
    });
  };

  const copySummary = () => {
    const text = `SHIVAM FIRE - RFQ INQUIRY SUMMARY
Reference: ${submittedReference || 'Pending'}
Customer: ${formData.fullName} (${formData.companyName || 'Individual'})
Phone: ${formData.phone} | Email: ${formData.email}
Location: ${formData.city}

EQUIPMENT REQUESTED:
${items.map((i, idx) => `${idx + 1}. ${i.product.name} (Model: ${i.product.modelNumber}) - Qty: ${i.quantity}`).join('\n')}

Notes: ${formData.message || 'Standard technical quotation requested'}`;

    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleWhatsAppSend = () => {
    const text = encodeURIComponent(
      `*SHIVAM FIRE EQUIPMENT RFQ*\nRef: ${submittedReference || 'Direct Inquiry'}\nName: ${formData.fullName} (${formData.companyName})\nPhone: ${formData.phone}\nCity: ${formData.city}\n\n*Equipment List:*\n${items
        .map((i) => `• ${i.product.name} (Qty: ${i.quantity})`)
        .join('\n')}\n\nPlease share official pricing & technical datasheet.`
    );
    window.open(`https://api.whatsapp.com/send?phone=919825012345&text=${text}`, '_blank');
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-hidden bg-slate-950/80 backdrop-blur-sm flex justify-end">
        <motion.div
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
          className="relative w-full max-w-xl bg-slate-900 border-l border-slate-800 shadow-2xl flex flex-col h-full overflow-hidden"
        >
          {/* Drawer Header */}
          <div className="p-5 border-b border-slate-800 flex items-center justify-between bg-slate-950/80">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-lg bg-red-950/80 border border-red-800/60 text-red-400">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-white font-heading">Equipment Inquiry List</h3>
                <p className="text-xs text-slate-400">
                  {items.length} {items.length === 1 ? 'equipment item' : 'equipment items'} selected
                </p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Drawer Content */}
          <div className="flex-1 overflow-y-auto p-5 space-y-6">
            {submittedReference ? (
              <div className="py-8 px-4 text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-emerald-950 border border-emerald-600/50 text-emerald-400 flex items-center justify-center mx-auto shadow-lg">
                  <FileCheck className="w-8 h-8" />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-white font-heading">
                    Quotation Request Dispatched!
                  </h4>
                  <p className="text-xs text-slate-300 mt-1 max-w-sm mx-auto">
                    Your formal requirement has been logged with Shivam Fire sales engineering division.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 font-mono text-sm text-center">
                  <span className="text-xs uppercase text-slate-500 block mb-1">Inquiry Tracking Code</span>
                  <span className="text-red-400 font-bold text-lg">{submittedReference}</span>
                </div>

                <div className="space-y-2 pt-2">
                  <button
                    onClick={handleWhatsAppSend}
                    className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs uppercase tracking-wider transition-colors cursor-pointer"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Send directly via WhatsApp</span>
                  </button>

                  <button
                    onClick={copySummary}
                    className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700 transition-colors cursor-pointer"
                  >
                    {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                    <span>{copied ? 'Copied to Clipboard!' : 'Copy Inquiry Summary'}</span>
                  </button>

                  <button
                    onClick={() => {
                      setSubmittedReference(null);
                      onClearCart();
                      onClose();
                    }}
                    className="text-xs text-slate-400 hover:text-white pt-2 inline-block cursor-pointer"
                  >
                    Back to Product Catalog
                  </button>
                </div>
              </div>
            ) : items.length === 0 ? (
              <div className="py-16 text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-slate-950 border border-slate-800 flex items-center justify-center mx-auto text-slate-600">
                  <ShoppingBag className="w-8 h-8" />
                </div>
                <div>
                  <h4 className="text-base font-bold text-white font-heading">Your RFQ List is Empty</h4>
                  <p className="text-xs text-slate-400 mt-1 max-w-xs mx-auto">
                    Browse our fire safety equipment catalog and click "Add to Inquiry List" to generate a custom quote.
                  </p>
                </div>
                <button
                  onClick={onClose}
                  className="py-2.5 px-5 rounded-lg bg-red-600 hover:bg-red-500 text-white text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
                >
                  Explore Equipment
                </button>
              </div>
            ) : (
              <>
                {/* List of items */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs text-slate-400">
                    <span>Selected Equipment</span>
                    <button
                      onClick={onClearCart}
                      className="text-red-400 hover:text-red-300 text-xs transition-colors cursor-pointer"
                    >
                      Clear All
                    </button>
                  </div>

                  {items.map((item) => (
                    <div
                      key={item.product.id}
                      className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 flex items-center gap-3.5"
                    >
                      <div className="w-16 h-16 rounded-lg bg-slate-900 border border-slate-800 p-1 flex items-center justify-center shrink-0">
                        <img
                          src={item.product.image}
                          alt={item.product.name}
                          className="max-h-full max-w-full object-contain"
                        />
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="text-[10px] font-mono text-red-400 truncate">
                          {item.product.modelNumber} · {item.product.standard.split('/')[0]}
                        </div>
                        <h4 className="text-xs font-bold text-white truncate font-heading">
                          {item.product.name}
                        </h4>

                        {/* Quantity Counter */}
                        <div className="flex items-center gap-2 mt-2">
                          <button
                            onClick={() =>
                              onUpdateQuantity(item.product.id, Math.max(1, item.quantity - 1))
                            }
                            className="p-1 rounded bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 cursor-pointer"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="text-xs font-mono font-bold text-white px-2">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => onUpdateQuantity(item.product.id, item.quantity + 1)}
                            className="p-1 rounded bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 cursor-pointer"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                      </div>

                      <button
                        onClick={() => onRemoveItem(item.product.id)}
                        className="p-2 text-slate-500 hover:text-red-400 transition-colors cursor-pointer"
                        title="Remove item"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>

                {/* RFQ Form */}
                <form onSubmit={handleSubmit} className="pt-4 border-t border-slate-800 space-y-4">
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-2">
                    <Building className="w-4 h-4 text-amber-500" />
                    <span>Procurement & Contact Details</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-400 mb-1">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.fullName}
                        onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                        placeholder="e.g. Rajesh Sharma"
                        className="w-full text-xs bg-slate-950 border border-slate-800 rounded-lg py-2 px-3 text-white placeholder:text-slate-600 focus:outline-none focus:border-red-500"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-semibold text-slate-400 mb-1">
                        Company / Contractor Name
                      </label>
                      <input
                        type="text"
                        value={formData.companyName}
                        onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                        placeholder="e.g. Apex Industries Ltd"
                        className="w-full text-xs bg-slate-950 border border-slate-800 rounded-lg py-2 px-3 text-white placeholder:text-slate-600 focus:outline-none focus:border-red-500"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-400 mb-1">
                        Phone / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+91 98765 43210"
                        className="w-full text-xs bg-slate-950 border border-slate-800 rounded-lg py-2 px-3 text-white placeholder:text-slate-600 focus:outline-none focus:border-red-500"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-semibold text-slate-400 mb-1">
                        Official Email *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="name@company.com"
                        className="w-full text-xs bg-slate-950 border border-slate-800 rounded-lg py-2 px-3 text-white placeholder:text-slate-600 focus:outline-none focus:border-red-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold text-slate-400 mb-1">
                      Delivery Location / City *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                      placeholder="e.g. Ahmedabad, Gujarat"
                      className="w-full text-xs bg-slate-950 border border-slate-800 rounded-lg py-2 px-3 text-white placeholder:text-slate-600 focus:outline-none focus:border-red-500"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold text-slate-400 mb-1">
                      Project Specifications / Remarks
                    </label>
                    <textarea
                      rows={2}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Specify pipe diameter, flange drilling, or special testing requirements..."
                      className="w-full text-xs bg-slate-950 border border-slate-800 rounded-lg py-2 px-3 text-white placeholder:text-slate-600 focus:outline-none focus:border-red-500"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 px-4 rounded-lg bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white font-bold text-xs uppercase tracking-wider transition-all shadow-lg shadow-red-950/60 cursor-pointer flex items-center justify-center gap-2"
                  >
                    <Send className="w-4 h-4" />
                    <span>Submit Formal RFQ to Factory</span>
                  </button>
                </form>
              </>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
