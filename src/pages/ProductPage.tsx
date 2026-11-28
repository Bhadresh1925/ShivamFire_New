import React, { useState, useMemo } from 'react';
import { Product } from '../types';
import { CATEGORIES, PRODUCTS } from '../data/products';
import { ProductCard } from '../components/ProductCard';
import { Search, SlidersHorizontal, Grid, List, X, Shield, Check, Flame } from 'lucide-react';

interface ProductPageProps {
  selectedCategory: string;
  onSelectCategory: (categoryId: string) => void;
  onSelectProduct: (product: Product) => void;
  onAddToQuote: (product: Product) => void;
  quoteItemIds: string[];
}

export const ProductPage: React.FC<ProductPageProps> = ({
  selectedCategory,
  onSelectCategory,
  onSelectProduct,
  onAddToQuote,
  quoteItemIds,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStandard, setSelectedStandard] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'featured' | 'name-asc' | 'model'>('featured');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  // Available unique standards for quick filtering
  const standards = useMemo(() => {
    return ['all', 'IS: 5290', 'IS: 903', 'IS: 884', 'IS: 8442', 'IS: 15683', 'EN / CE'];
  }, []);

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((product) => {
      // Category match
      const matchesCategory =
        selectedCategory === 'all' || product.categorySlug === selectedCategory;

      // Search match
      const query = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !query ||
        product.name.toLowerCase().includes(query) ||
        product.modelNumber.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query) ||
        product.standard.toLowerCase().includes(query) ||
        product.shortDesc.toLowerCase().includes(query);

      // Standard match
      const matchesStandard =
        selectedStandard === 'all' ||
        product.standard.toLowerCase().includes(selectedStandard.toLowerCase());

      return matchesCategory && matchesSearch && matchesStandard;
    }).sort((a, b) => {
      if (sortBy === 'name-asc') return a.name.localeCompare(b.name);
      if (sortBy === 'model') return a.modelNumber.localeCompare(b.modelNumber);
      return (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0);
    });
  }, [selectedCategory, searchQuery, selectedStandard, sortBy]);

  return (
    <div className="space-y-10 pb-20 overflow-hidden">
      
      {/* Header Banner */}
      <section className="relative py-12 px-4 sm:px-6 lg:px-8 border-b border-slate-800 bg-slate-950">
        <div className="max-w-7xl mx-auto space-y-4">
          <div className="flex items-center gap-2 text-xs text-red-400 font-semibold uppercase tracking-wider">
            <Flame className="w-4 h-4 text-red-500" />
            <span>Industrial Equipment Catalog</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight font-heading">
            FIRE SAFETY EQUIPMENT STOREFRONT
          </h1>

          <p className="text-sm text-slate-300 max-w-2xl leading-relaxed">
            Browse our complete line of certified fire protection appliances, landing valves, monitor cannons, and foam suppression hardware. Click any product to review comprehensive technical specifications and request an instant quotation.
          </p>
        </div>
      </section>

      {/* Main E-Commerce Catalog Layout */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Top Filter Bar: Search, Category Chips & Controls */}
        <div className="space-y-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            
            {/* Search Input */}
            <div className="relative w-full md:w-96">
              <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search equipment, model, standard (e.g., Landing Valve, IS:5290)..."
                className="w-full text-xs bg-slate-900 border border-slate-800 rounded-lg py-2.5 pl-10 pr-10 text-white placeholder:text-slate-500 focus:outline-none focus:border-red-500 transition-colors"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Sorting & View Controls */}
            <div className="flex items-center justify-between w-full md:w-auto gap-3 text-xs">
              <div className="flex items-center gap-2">
                <span className="text-slate-400 hidden sm:inline">Sort:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as any)}
                  className="bg-slate-900 border border-slate-800 rounded-lg py-2 px-3 text-slate-200 focus:outline-none focus:border-red-500 cursor-pointer"
                >
                  <option value="featured">Featured First</option>
                  <option value="name-asc">Product Name (A-Z)</option>
                  <option value="model">Model Number</option>
                </select>
              </div>

              {/* View Toggle */}
              <div className="flex items-center rounded-lg border border-slate-800 bg-slate-900 p-0.5">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-1.5 rounded transition-colors cursor-pointer ${
                    viewMode === 'grid' ? 'bg-slate-800 text-white' : 'text-slate-400 hover:text-white'
                  }`}
                  title="Grid View"
                >
                  <Grid className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-1.5 rounded transition-colors cursor-pointer ${
                    viewMode === 'list' ? 'bg-slate-800 text-white' : 'text-slate-400 hover:text-white'
                  }`}
                  title="List View"
                >
                  <List className="w-4 h-4" />
                </button>
              </div>
            </div>

          </div>

          {/* Category Filter Pills (complying with clean interactive filter controls) */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => onSelectCategory(cat.id)}
                className={`py-2 px-3.5 text-xs font-semibold rounded-lg whitespace-nowrap transition-all cursor-pointer border ${
                  selectedCategory === cat.id
                    ? 'bg-red-600 text-white border-red-500 shadow-md shadow-red-950/40'
                    : 'bg-slate-900/90 text-slate-300 hover:text-white hover:bg-slate-800 border-slate-800'
                }`}
              >
                <span>{cat.name}</span>
                {cat.id !== 'all' && (
                  <span className={`ml-2 text-[10px] font-mono px-1.5 py-0.2 rounded ${
                    selectedCategory === cat.id ? 'bg-red-700 text-white' : 'bg-slate-800 text-slate-400'
                  }`}>
                    {cat.count}
                  </span>
                )}
              </button>
            ))}
          </div>

          {/* Secondary Standard Filters */}
          <div className="flex items-center gap-2 text-xs text-slate-400 overflow-x-auto">
            <span className="font-semibold text-slate-400 whitespace-nowrap">Standard:</span>
            {standards.map((std) => (
              <button
                key={std}
                onClick={() => setSelectedStandard(std)}
                className={`py-1 px-2.5 rounded-md text-[11px] font-mono transition-colors cursor-pointer ${
                  selectedStandard === std
                    ? 'bg-amber-950 text-amber-300 border border-amber-800/80 font-bold'
                    : 'bg-slate-950 text-slate-400 hover:text-slate-200 border border-slate-800'
                }`}
              >
                {std === 'all' ? 'All Standards' : std}
              </button>
            ))}
          </div>
        </div>

        {/* Results Counter Bar */}
        <div className="flex items-center justify-between text-xs text-slate-400 py-2 border-b border-slate-800">
          <div>
            Showing <strong className="text-white">{filteredProducts.length}</strong> equipment models
            {selectedCategory !== 'all' && (
              <span> in <span className="text-red-400 font-medium">{CATEGORIES.find(c => c.id === selectedCategory)?.name}</span></span>
            )}
            {searchQuery && <span> matching "<span className="text-amber-400">{searchQuery}</span>"</span>}
          </div>

          {(selectedCategory !== 'all' || searchQuery || selectedStandard !== 'all') && (
            <button
              onClick={() => {
                onSelectCategory('all');
                setSearchQuery('');
                setSelectedStandard('all');
              }}
              className="text-red-400 hover:text-red-300 font-medium cursor-pointer"
            >
              Reset Filters
            </button>
          )}
        </div>

        {/* Products Grid / List View */}
        {filteredProducts.length === 0 ? (
          <div className="py-20 text-center space-y-4 rounded-xl bg-slate-900 border border-slate-800 p-8">
            <div className="w-12 h-12 rounded-full bg-slate-950 border border-slate-800 flex items-center justify-center mx-auto text-slate-600">
              <Search className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white font-heading">No matching equipment found</h3>
              <p className="text-xs text-slate-400 mt-1 max-w-sm mx-auto">
                Try clearing your search query or switching to "All Equipment" to browse our complete product library.
              </p>
            </div>
            <button
              onClick={() => {
                onSelectCategory('all');
                setSearchQuery('');
                setSelectedStandard('all');
              }}
              className="py-2 px-4 rounded-lg bg-red-600 hover:bg-red-500 text-white text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
            >
              Clear All Filters
            </button>
          </div>
        ) : viewMode === 'grid' ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onSelectProduct={onSelectProduct}
                onAddToQuote={onAddToQuote}
                isInQuote={quoteItemIds.includes(product.id)}
              />
            ))}
          </div>
        ) : (
          /* List View for fast procurement browsing */
          <div className="space-y-4">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                onClick={() => onSelectProduct(product)}
                className="group p-4 rounded-2xl bg-[#fdfdfd] hover:bg-white border border-slate-200 hover:border-[#e62f10]/60 transition-all flex flex-col md:flex-row items-center gap-5 cursor-pointer shadow-sm hover:shadow-md"
              >
                <div className="w-24 h-24 rounded-xl bg-[#fdfdfd] p-2 flex items-center justify-center shrink-0 border border-slate-100 overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="max-h-full max-w-full object-contain mix-blend-multiply"
                  />
                </div>

                <div className="flex-1 min-w-0 text-center md:text-left">
                  <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 text-xs mb-1">
                    <span className="text-[#e62f10] font-bold uppercase">{product.category}</span>
                    <span className="text-slate-400">·</span>
                    <span className="font-mono text-slate-500">{product.modelNumber}</span>
                    <span className="text-slate-400">·</span>
                    <span className="font-mono text-slate-800 font-semibold">{product.standard}</span>
                  </div>

                  <h3 className="text-base font-bold text-slate-900 group-hover:text-[#e62f10] transition-colors font-heading truncate">
                    {product.name}
                  </h3>

                  <p className="text-xs text-slate-600 mt-1 line-clamp-1">
                    {product.shortDesc}
                  </p>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectProduct(product);
                    }}
                    className="py-2 px-4 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-white border border-slate-700 transition-colors"
                  >
                    View Details
                  </button>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onAddToQuote(product);
                    }}
                    className={`py-2 px-4 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors ${
                      quoteItemIds.includes(product.id)
                        ? 'bg-emerald-950 text-emerald-300 border border-emerald-700'
                        : 'bg-red-600 hover:bg-red-500 text-white'
                    }`}
                  >
                    {quoteItemIds.includes(product.id) ? 'In RFQ List' : 'Add to RFQ'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
};
