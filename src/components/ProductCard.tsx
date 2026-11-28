import React from 'react';
import { Product } from '../types';
import { motion } from 'motion/react';
import { Eye, Plus, Shield, Check } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  onSelectProduct: (product: Product) => void;
  onAddToQuote: (product: Product) => void;
  isInQuote?: boolean;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onSelectProduct,
  onAddToQuote,
  isInQuote = false,
}) => {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      className="group relative flex flex-col bg-[#fdfdfd] hover:bg-white rounded-2xl border border-slate-200 hover:border-[#e62f10]/70 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden"
    >
      {/* Product Image Stage - Seamless Safe Pro Fire presentation with mix-blend-multiply */}
      <div
        onClick={() => onSelectProduct(product)}
        className="relative w-full aspect-square p-6 flex items-center justify-center cursor-pointer overflow-hidden bg-[#fdfdfd] border-b border-slate-100"
      >
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-contain mix-blend-multiply transition-transform duration-500 group-hover:scale-108"
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={(e) => {
            const target = e.target as HTMLImageElement;
            if (!target.src.includes('hero-product-2.png')) {
              target.src = '/assets/aistudio/hero-product-2.png';
            }
          }}
        />

        {/* Standard / Model tag badge top right */}
        <div className="absolute top-3 right-3 flex flex-col items-end gap-1 pointer-events-none">
          <span className="text-[11px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-slate-900 text-white shadow-sm">
            {product.standard.split('/')[0]}
          </span>
        </div>

        {/* Hover Quick Overlay */}
        <div className="absolute inset-0 bg-slate-950/20 backdrop-blur-[1px] opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onSelectProduct(product);
            }}
            className="px-4 py-2 rounded-xl bg-[#e62f10] hover:bg-[#c9250b] text-white font-bold text-xs uppercase tracking-wider shadow-lg transform translate-y-2 group-hover:translate-y-0 transition-all cursor-pointer flex items-center gap-1.5"
            title="View Product Specifications"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>View Details</span>
          </button>
        </div>
      </div>

      {/* Product Metadata & Info */}
      <div className="flex-1 p-5 flex flex-col justify-between bg-white">
        <div>
          {/* Category & Model Code */}
          <div className="flex items-center justify-between gap-2 text-xs mb-1.5">
            <span className="uppercase tracking-wider font-bold text-[#e62f10] text-[11px]">
              {product.category}
            </span>
            <span className="font-mono text-[11px] text-slate-500">
              {product.modelNumber}
            </span>
          </div>

          {/* Product Title */}
          <h3
            onClick={() => onSelectProduct(product)}
            className="text-base font-bold text-slate-900 group-hover:text-[#e62f10] transition-colors line-clamp-2 cursor-pointer font-heading"
          >
            {product.name}
          </h3>

          {/* Brief Snippet */}
          <p className="text-xs text-slate-600 mt-2 line-clamp-2 leading-relaxed">
            {product.shortDesc}
          </p>

          {/* Key Specs Pills */}
          <div className="mt-3 pt-3 border-t border-slate-100 flex flex-wrap gap-1.5 text-[11px] text-slate-600">
            {product.specs['Hydrostatic Test Pressure'] && (
              <span className="bg-slate-100 px-2.5 py-0.5 rounded-md font-mono text-slate-700 border border-slate-200">
                Test: {product.specs['Hydrostatic Test Pressure']}
              </span>
            )}
            {product.specs['Body Material'] && (
              <span className="bg-slate-100 px-2.5 py-0.5 rounded-md text-slate-700 border border-slate-200 truncate max-w-[170px]">
                {product.specs['Body Material'].split('/')[0]}
              </span>
            )}
          </div>
        </div>

        {/* Action Controls */}
        <div className="mt-5 pt-3 border-t border-slate-100 flex items-center gap-2">
          <button
            onClick={() => onSelectProduct(product)}
            className="flex-1 py-2.5 px-3 text-xs font-bold text-slate-800 bg-slate-100 hover:bg-[#e62f10] hover:text-white rounded-xl transition-all cursor-pointer text-center"
          >
            Product Specs
          </button>

          <button
            onClick={() => onAddToQuote(product)}
            className={`p-2.5 rounded-xl transition-all cursor-pointer flex items-center justify-center shrink-0 ${
              isInQuote
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'bg-slate-100 hover:bg-slate-200 text-slate-700 hover:text-slate-900'
            }`}
            title={isInQuote ? 'Already in Inquiry List' : 'Add to Inquiry List'}
          >
            {isInQuote ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
          </button>
        </div>
      </div>
    </motion.div>
  );
};
