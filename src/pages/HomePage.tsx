import React, { useState, useEffect } from 'react';
import { PageType, Product } from '../types';
import { CATEGORIES, PRODUCTS, COMPANY_INFO } from '../data/products';
import { ProductCard } from '../components/ProductCard';
import { motion, AnimatePresence } from 'motion/react';
import {
  Flame,
  Shield,
  ArrowRight,
  Gauge,
  Award,
  CheckCircle2,
  PhoneCall,
  FileText,
  Boxes,
  Factory,
  Check,
  ChevronRight,
  ChevronLeft,
  Eye,
  Sparkles,
  Star,
  Quote,
  Building2,
  ShieldCheck,
  MessageCircle,
  Play,
  Pause,
  ExternalLink
} from 'lucide-react';

interface HomePageProps {
  onNavigate: (page: PageType) => void;
  onFilterCategory: (categoryId: string) => void;
  onSelectProduct: (product: Product) => void;
  onAddToQuote: (product: Product) => void;
  quoteItemIds: string[];
}

export const HomePage: React.FC<HomePageProps> = ({
  onNavigate,
  onFilterCategory,
  onSelectProduct,
  onAddToQuote,
  quoteItemIds,
}) => {
  const featuredProducts = PRODUCTS.filter((p) => p.isFeatured).slice(0, 6);

  // Hero Animated Showcase Slides - Featuring High-Resolution Transparent 3D Product Renders
  const heroSlides = [
    {
      id: 'fire-extinguisher-suite',
      name: 'ABC Multipurpose Stored Pressure Fire Extinguisher',
      modelNumber: 'SF-ABC-6KG-IS',
      standard: 'IS: 15683 / CE Certified',
      tag: 'Triple Class A·B·C Protection',
      specs: 'MAP Dry Chemical Powder · Dual-Zone Pressure Gauge · Helium Leak Tested',
      image: '/assets/aistudio/hero-product-2.png',
      badge: 'ISI & BIS Accredited',
    },
    {
      id: 'fire-hose-reel-drum',
      name: 'Heavy-Duty Wall Swinging Drum Fire Hose Reel',
      modelNumber: 'SF-FHR-30-SW',
      standard: 'IS: 884 Certified',
      tag: 'Immediate First-Aid Response',
      specs: '30-Meter Braided High-Pressure Hose · Precision Solid Brass Dual Jet/Spray Nozzle',
      image: '/assets/aistudio/hero-hose-reel-final.png',
      badge: 'Heavy-Duty ISO Certified',
    },
    {
      id: 'standpipe-pillar-hydrant',
      name: 'Standpipe Pillar Fire Hydrant (Twin Outlet Valve)',
      modelNumber: 'SF-PFH-100-2W',
      standard: 'IS: 908 / BS 750',
      tag: 'High-Volume Municipal Flow',
      specs: 'Twin 63mm Bronze Landing Valves · Seamless Steel Column · Bolted Duckfoot Flange',
      image: '/assets/aistudio/hero-hydrant-post-clean.png',
      badge: 'Municipal Ready',
    },
    {
      id: 'fire-alarm-detection-system',
      name: 'Microprocessor Addressable Fire Alarm Control Panel',
      modelNumber: 'SF-FAP-4Z-LCD',
      standard: 'IS: 2189 / EN 54-2',
      tag: 'Intelligent Early Warning',
      specs: 'Multi-Zone Status LCD · Dual Sounder Circuits · 24-Hour Battery Standby Backup',
      image: '/assets/aistudio/hero-alarm-panel-final.png',
      badge: 'Smart Multi-Zone Alarm',
    },
  ];

  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Auto-play slideshow every 3.5 seconds with pause-on-hover
  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 3600);
    return () => clearInterval(interval);
  }, [isPaused, heroSlides.length]);

  const handleNextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  };

  const handlePrevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  };

  const handleSlideProductClick = (slide: typeof heroSlides[0]) => {
    const matchedProduct = PRODUCTS.find((p) => p.id === slide.id);
    if (matchedProduct) {
      onSelectProduct(matchedProduct);
    } else {
      onNavigate('products');
    }
  };

  // Continuous Moving Carousel State & Controls
  const [isCarouselPaused, setIsCarouselPaused] = useState(false);

  // Customer Testimonial State & Auto-play
  const [selectedClientIndex, setSelectedClientIndex] = useState(0);
  const [isTestimonialPaused, setIsTestimonialPaused] = useState(false);

  // Enterprise Petroleum & Energy Clients requested by User:
  // IOCL, HPCL, BPCL, JioBP, Nyara Energy
  const clientsTestimonials = [
    {
      id: 'iocl',
      shortName: 'IOCL',
      fullName: 'Indian Oil Corporation Limited',
      refinery: 'Panipat Mega Refinery & Mathura Petrochemical Complex',
      division: 'Refineries Division · Fire & Safety Engineering Directorate',
      person: 'Er. Rajesh K. Mukherjee',
      designation: 'Chief Fire & Safety Superintendent',
      rating: 5,
      auditBadge: 'OISD-116 & OISD-117 Certified',
      deployedScope: '450+ IS:5290 Type A Landing Valves & 2,500 LPM Geared Water Monitors',
      quote:
        'Shivam Fire supplied over 450 units of IS:5290 Type A landing valves and 2,500 LPM geared water monitors for our hydrocarbon process loops. During strict 21 bar hydrostatic audits and continuous emergency fire drills, their zero-porosity bronze castings performed without a single pressure drop.',
      metrics: {
        highlight: 'Zero Pressure Drop in 21-Bar Audit',
        testPressure: '21 Bar Hydrostatic Tested',
        deployment: 'Panipat Hydrocarbon Loops'
      },
      tagColor: 'border-amber-500/40 text-amber-400 bg-amber-950/40',
      brandGradient: 'from-blue-600 via-indigo-600 to-amber-500',
      badgeLetter: 'IOCL',
      themeBg: 'bg-blue-950/40 border-blue-800/60'
    },
    {
      id: 'hpcl',
      shortName: 'HPCL',
      fullName: 'Hindustan Petroleum Corporation Limited',
      refinery: 'Mumbai Refinery & Visakh Dispatch Terminal',
      division: 'Refining & Terminal Logistics · HSE Directorate',
      person: 'Sanjeev S. Kulkarni',
      designation: 'DGM - Fire Protection & Asset Integrity',
      rating: 5,
      auditBadge: 'Bureau Veritas Third-Party Inspected',
      deployedScope: 'High-Pressure Riser Assemblies & 30m Braided Swinging Reels',
      quote:
        'Critical turnaround shutdowns require rapid delivery without sacrificing BIS test certs. Shivam Fire provided instant dispatch of heavy-duty swinging hose reels and oblique valves with customized ANSI Class 150# flanges. Every consignment arrived with stamped Manufacturer Test Certificates (MTC).',
      metrics: {
        highlight: '100% Stamped MTC Records',
        testPressure: 'ANSI 150# Flanged Castings',
        deployment: 'Mumbai Turnaround Loop'
      },
      tagColor: 'border-red-500/40 text-red-400 bg-red-950/40',
      brandGradient: 'from-blue-700 via-red-600 to-red-500',
      badgeLetter: 'HPCL',
      themeBg: 'bg-red-950/40 border-red-800/60'
    },
    {
      id: 'bpcl',
      shortName: 'BPCL',
      fullName: 'Bharat Petroleum Corporation Limited',
      refinery: 'Kochi Mega Refinery & Bina Dispatch Hub',
      division: 'Process Safety & Loss Prevention Directorate',
      person: 'Ananya Banerjee',
      designation: 'Lead Process Safety & Loss Prevention',
      rating: 5,
      auditBadge: 'IS: 14951 & EN 15182 Certified',
      deployedScope: '150L Mobile Foam Crash Units & Controlled Foam Branchpipes',
      quote:
        'The 150L mobile AFFF foam units and stainless steel controlled branch pipes performed with superior foam expansion and rapid knockdown during mandatory safety drills. Shivam Fire engineering team deeply understands petrochemical fire dynamics and delivered flawless gear.',
      metrics: {
        highlight: '6:1 Foam Expansion Ratio',
        testPressure: 'Instant 60s Deployment',
        deployment: 'Kochi Tank Farm'
      },
      tagColor: 'border-yellow-500/40 text-yellow-400 bg-yellow-950/40',
      brandGradient: 'from-blue-600 via-sky-600 to-yellow-500',
      badgeLetter: 'BPCL',
      themeBg: 'bg-yellow-950/30 border-yellow-800/60'
    },
    {
      id: 'jiobp',
      shortName: 'JioBP',
      fullName: 'Reliance BP Mobility Limited (Jio-bp)',
      refinery: 'Pan-India Highway Retail Plazas & EV Mobility Hubs',
      division: 'National HSE & Retail Infrastructure Division',
      person: 'Vikramaditya Solanki',
      designation: 'National HSE & Infrastructure Lead',
      rating: 5,
      auditBadge: 'PESO Certified & Batch Traceable',
      deployedScope: '1,800+ ISI Stored Pressure Extinguishers across 320 Stations',
      quote:
        'Standardizing fire safety across hundreds of high-throughput fuel stations requires absolute manufacturing consistency. Shivam Fire stored-pressure ABC powder and clean agent cylinders feature helium-leak-tested valves that remain fully pressurized under harsh highway heat.',
      metrics: {
        highlight: 'Helium Leak Audited',
        testPressure: 'Zero Bleed Guarantee',
        deployment: '320+ Highway Outlets'
      },
      tagColor: 'border-emerald-500/40 text-emerald-400 bg-emerald-950/40',
      brandGradient: 'from-emerald-600 via-teal-600 to-blue-600',
      badgeLetter: 'Jio-bp',
      themeBg: 'bg-emerald-950/30 border-emerald-800/60'
    },
    {
      id: 'nyara',
      shortName: 'Nyara Energy',
      fullName: 'Nayara Energy Limited (Vadinar Refinery)',
      refinery: 'Vadinar Mega Refinery & Marine Crude Oil Jetty, Gujarat',
      division: 'Marine Operations & Petrochemical Safety',
      person: 'Capt. Harishwar Rathore',
      designation: 'Head of Marine Terminal Safety & Port Operations',
      rating: 5,
      auditBadge: 'Lloyds Register Seawater Rated',
      deployedScope: 'Marine Jetty High-Pressure Wet Risers & 4-Way Breeching Inlets',
      quote:
        'Marine jetty conditions subject equipment to relentless saline corrosion. Shivam Fire LTB-2 gunmetal landing valves and heavy-duty 4-way breeching inlets have withstood rigorous coastal exposure for over 3 years with zero spindle binding or galvanic pitting.',
      metrics: {
        highlight: 'Saline Corrosion Proof',
        testPressure: 'LTB-2 Naval Gunmetal',
        deployment: 'Vadinar Deep-Water Jetty'
      },
      tagColor: 'border-cyan-500/40 text-cyan-400 bg-cyan-950/40',
      brandGradient: 'from-teal-600 via-cyan-600 to-sky-500',
      badgeLetter: 'NYARA',
      themeBg: 'bg-teal-950/30 border-teal-800/60'
    },
  ];

  // Auto-cycle testimonials every 6 seconds
  useEffect(() => {
    if (isTestimonialPaused) return;
    const interval = setInterval(() => {
      setSelectedClientIndex((prev) => (prev + 1) % clientsTestimonials.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [isTestimonialPaused, clientsTestimonials.length]);

  const activeClient = clientsTestimonials[selectedClientIndex] || clientsTestimonials[0];

  // Direct WhatsApp Enquiry Trigger for individual featured products (to 9099092709)
  const handleWhatsAppProductEnquiry = (product: Product) => {
    const text = encodeURIComponent(
      `Hello Shivam Fire Team, I am interested in technical details, MTC test certificates, and a formal quotation for:\n\n*Product:* ${product.name}\n*Model:* ${product.modelNumber}\n*Standard:* ${product.standard}\n\nPlease share price, bulk MOQ, and dispatch schedule.`
    );
    window.open(`https://wa.me/919099092709?text=${text}`, '_blank');
  };

  // Curated list of high-visibility flagship products for continuous moving carousel
  const carouselProducts: Product[] = [
    // 1. ABC Fire Extinguisher
    PRODUCTS.find((p) => p.modelNumber === 'SF-ABC-6KG-IS') || {
      id: 'sf-abc-6kg',
      name: 'ABC Multipurpose Stored Pressure Fire Extinguisher',
      modelNumber: 'SF-ABC-6KG-IS',
      category: 'Fire Extinguishers',
      categorySlug: 'extinguishers',
      image: '/assets/aistudio/hero-product-2.png',
      shortDesc: 'IS:15683 approved ABC dry powder cylinder with forged brass squeeze-grip valve.',
      description: 'IS:15683 certified ABC powder extinguisher.',
      standard: 'IS: 15683 / CE',
      certifications: ['ISI Marked', 'BIS Approved'],
      specs: { 'Hydrostatic Test Pressure': '30 Bar', 'Capacity': '6 KG' },
      applications: ['Offices', 'Industrial Warehouses'],
      features: ['MAP 50% powder', 'Leak tested'],
      isFeatured: true,
      inStock: true,
      leadTime: 'Immediate'
    },
    // 2. Heavy-Duty Wall Swinging Drum Fire Hose Reel
    PRODUCTS.find((p) => p.modelNumber === 'SF-FHR-30-SW') || PRODUCTS[0],
    // 3. Standpipe Pillar Hydrant
    PRODUCTS.find((p) => p.modelNumber === 'SF-PFH-100-2W') || {
      id: 'sf-pfh-100',
      name: 'Standpipe Pillar Fire Hydrant (Twin Outlet)',
      modelNumber: 'SF-PFH-100-2W',
      category: 'Hydrants & Valves',
      categorySlug: 'hydrants',
      image: '/assets/aistudio/hero-hydrant-post-clean.png',
      shortDesc: 'IS:908 twin 63mm gunmetal landing valve outdoor pillar hydrant with duckfoot bend.',
      description: 'IS:908 certified outdoor pillar hydrant.',
      standard: 'IS: 908 / BS 750',
      certifications: ['BIS Approved', 'Municipal Ready'],
      specs: { 'Working Pressure': '14 Bar', 'Hydrostatic Test Pressure': '21 Bar' },
      applications: ['Municipal Loops', 'Refineries'],
      features: ['Dual 63mm valves', 'Cast iron duckfoot'],
      isFeatured: true,
      inStock: true,
      leadTime: 'Immediate'
    },
    // 4. Addressable Alarm Panel
    PRODUCTS.find((p) => p.modelNumber === 'SF-FAP-4Z-LCD') || {
      id: 'sf-fap-4z',
      name: 'Microprocessor Addressable Fire Alarm Control Panel',
      modelNumber: 'SF-FAP-4Z-LCD',
      category: 'Fire Alarms & Detection',
      categorySlug: 'alarms',
      image: '/assets/aistudio/hero-alarm-panel-final.png',
      shortDesc: 'IS:2189 / EN54-2 micro-controller multi-zone intelligent fire alarm control panel.',
      description: 'IS:2189 certified fire alarm panel.',
      standard: 'IS: 2189 / EN 54-2',
      certifications: ['CE Certified', 'ISO 9001:2015'],
      specs: { 'Zones': '4-Zone LCD', 'Battery Standby': '24 Hours' },
      applications: ['Commercial Towers', 'Factories'],
      features: ['LCD display', 'Dual sounder'],
      isFeatured: true,
      inStock: true,
      leadTime: 'Immediate'
    },
    // 5. Oblique Landing Valve
    PRODUCTS.find((p) => p.modelNumber === 'SF-HLV-65-OB') || PRODUCTS[0],
    // 6. Geared Fire Water Monitor
    PRODUCTS.find((p) => p.modelNumber === 'SF-FWM-100-HD') || PRODUCTS[1],
    // 7. Mobile Foam Unit
    PRODUCTS.find((p) => p.modelNumber === 'SF-MFU-150-FRP') || PRODUCTS[3],
    // 8. Tactical Pistol Grip Nozzle
    PRODUCTS.find((p) => p.modelNumber === 'SF-PGN-38-FOG') || PRODUCTS[2],
    // 9. Triple Purpose Brass Nozzle
    PRODUCTS.find((p) => p.modelNumber === 'SF-TPN-63') || PRODUCTS[2],
    // 10. 2-Way Dry Riser Inlet
    PRODUCTS.find((p) => p.modelNumber === 'SF-DRI-100-2W') || PRODUCTS[0],
  ].filter(Boolean) as Product[];


  const categoryHighlights = [
    {
      id: 'hydrants',
      title: 'Hydrant Valves & Risers',
      desc: 'IS:5290 Type A oblique landing valves, dry riser breeching inlets, and outdoor pillar hydrants.',
      img: '/assets/aistudio/hero-hydrant-post-clean.png',
      count: '5 Items',
    },
    {
      id: 'nozzles',
      title: 'Water Monitors & Nozzles',
      desc: 'High-volume geared water monitors, pistol grip fog nozzles, and curtain sprayers.',
      img: '/assets/aistudio/hero-branch-pipe-nobg.png',
      count: '5 Items',
    },
    {
      id: 'hoses',
      title: 'Hose Reels & Cabinets',
      desc: 'IS:884 swinging drum reels, Type 3 synthetic hoses, and double door weatherproof boxes.',
      img: '/assets/aistudio/hero-hose-reel-final.png',
      count: '3 Items',
    },
    {
      id: 'foam',
      title: 'Mobile Foam Systems',
      desc: '150L FRP trolley units, FB5X/FB10X foam branch pipes, and inline inductors.',
      img: '/assets/aistudio/hero-foam-unit-nobg.png',
      count: '2 Items',
    },
    {
      id: 'extinguishers',
      title: 'Certified Extinguishers',
      desc: 'IS:15683 certified ABC powder, CO2, clean agent, and mechanical foam cylinders.',
      img: '/assets/aistudio/hero-product-2.png',
      count: '1 Line',
    },
    {
      id: 'alarms',
      title: 'Fire Alarms & Detection',
      desc: 'Intelligent multi-loop addressable panels, optical smoke sensors, and hooters.',
      img: '/assets/aistudio/hero-alarm-panel-final.png',
      count: '1 System',
    },
  ];

  return (
    <div className="space-y-20 pb-20 overflow-hidden">
      
      {/* Safe Pro Fire Inspired Hero Section */}
      <section className="relative min-h-[85vh] lg:min-h-[88vh] flex items-center justify-center pt-12 pb-20 px-4 sm:px-6 lg:px-8 border-b border-slate-800/80 bg-[#0a0a0a] overflow-hidden">
        {/* Safe Pro Fire Signature Radial Flare */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-10 left-1/2 size-full -translate-x-1/2 bg-[radial-gradient(ellipse_at_center,rgba(230,47,16,0.18),transparent_60%)] blur-[35px] z-0"
        />

        <div className="relative max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center z-10">
          
          {/* Left Hero Content - Safe Pro Fire Structure */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="lg:col-span-6 space-y-7 text-center lg:text-left"
          >
            {/* Top Kicker / Certification Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-950/70 border border-red-800/50 text-red-400 text-xs font-semibold uppercase tracking-wider">
              <Flame className="w-3.5 h-3.5 text-[#e62f10] animate-pulse" />
              <span>All Fire Protection Solutions · BIS & ISI Accredited</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-[1.08] font-heading">
              All Fire Solutions <br />
              Under One <span className="text-[#e62f10]">Roof</span>
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-lg text-slate-300 max-w-xl mx-auto lg:mx-0 leading-relaxed font-normal">
              Providing comprehensive, state-of-the-art fire safety system designs, installations, and certified equipment for absolute peace of mind.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2">
              <button
                onClick={() => onNavigate('products')}
                className="py-3.5 px-8 rounded-xl bg-[#e62f10] hover:bg-[#c9250b] text-white font-bold text-xs uppercase tracking-wider transition-all shadow-xl shadow-red-950/70 cursor-pointer flex items-center gap-2.5"
              >
                <span>Explore Equipment</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => onNavigate('contact')}
                className="py-3.5 px-7 rounded-xl bg-slate-900/90 hover:bg-slate-800 text-slate-200 hover:text-white font-bold text-xs uppercase tracking-wider transition-all border border-slate-700/80 cursor-pointer flex items-center gap-2.5"
              >
                <FileText className="w-4 h-4 text-amber-400" />
                <span>Send Enquiry</span>
              </button>
            </div>

            {/* Safe Pro Fire Trust Stats Strip */}
            <div className="pt-8 grid grid-cols-2 sm:grid-cols-4 gap-4 border-t border-slate-800/80">
              {COMPANY_INFO.stats.map((stat, idx) => (
                <div key={idx} className="text-left">
                  <div className="text-xl sm:text-2xl font-black text-white font-mono-data">
                    {stat.value}
                  </div>
                  <div className="text-[11px] text-slate-400 font-medium">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Hero Visual: Large High-Impact Floating Equipment Showcase (Transparent, no-background) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: 'easeOut' }}
            className="lg:col-span-6 relative flex flex-col items-center justify-center w-full"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            {/* Ambient Radial Fire Stage Glow */}
            <div className="absolute w-[440px] h-[440px] sm:w-[540px] sm:h-[540px] lg:w-[620px] lg:h-[620px] bg-[radial-gradient(circle_at_center,rgba(230,47,16,0.26),transparent_65%)] rounded-full blur-3xl pointer-events-none" />

            {/* Seamless Floating Equipment Presentation (Expanded Dimensions) */}
            <div className="relative w-full max-w-[620px] flex flex-col justify-between items-center">
              
              {/* Floating Slide Canvas */}
              <div className="relative w-full min-h-[420px] sm:min-h-[480px] lg:min-h-[520px] flex items-center justify-center">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentSlide}
                    initial={{ opacity: 0, scale: 0.92, y: 18 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 1.05, y: -18 }}
                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    className="flex flex-col items-center justify-center w-full"
                  >
                    {/* Floating Product Image - significantly enlarged without any background */}
                    <div
                      onClick={() => handleSlideProductClick(heroSlides[currentSlide])}
                      className="relative w-full aspect-[4/3] sm:aspect-square max-h-[380px] sm:max-h-[460px] lg:max-h-[500px] flex items-center justify-center cursor-pointer group"
                    >
                      <img
                        src={heroSlides[currentSlide].image}
                        alt={heroSlides[currentSlide].name}
                        className="max-h-full max-w-full w-auto h-auto object-contain drop-shadow-[0_28px_55px_rgba(0,0,0,0.95)] filter brightness-105 contrast-105 transition-transform duration-500 group-hover:scale-108"
                        loading="eager"
                        onError={(e) => {
                          const target = e.target as HTMLImageElement;
                          if (!target.src.includes('hero-product-2.png')) {
                            target.src = '/assets/aistudio/hero-product-2.png';
                          }
                        }}
                      />

                      {/* Floating Spec Tag Badge */}
                      <div className="absolute top-2 right-2 sm:right-6 flex flex-col items-end gap-1.5 pointer-events-none">
                        <span className="text-[11px] font-semibold px-3 py-1 rounded-full bg-slate-900/90 text-red-400 border border-slate-700 shadow-2xl inline-flex items-center gap-1.5 backdrop-blur-md">
                          <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                          {heroSlides[currentSlide].badge}
                        </span>
                        <span className="text-[11px] font-mono font-bold text-slate-200 bg-slate-950/90 px-2.5 py-0.5 rounded border border-slate-800 shadow">
                          {heroSlides[currentSlide].standard}
                        </span>
                      </div>

                      {/* Interactive Hover Overlay */}
                      <div className="absolute inset-0 bg-slate-950/20 backdrop-blur-[1px] opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <span className="px-5 py-2.5 rounded-xl bg-[#e62f10] text-white font-bold text-xs uppercase tracking-wider flex items-center gap-2 shadow-2xl">
                          <Eye className="w-4 h-4" />
                          <span>View Technical Specs</span>
                        </span>
                      </div>
                    </div>

                    {/* Product Name & Specs beneath floating item */}
                    <div className="mt-4 text-center px-4">
                      <div className="text-xs font-bold text-[#e62f10] uppercase tracking-wider mb-1">
                        {heroSlides[currentSlide].tag} · {heroSlides[currentSlide].modelNumber}
                      </div>
                      <h3
                        onClick={() => handleSlideProductClick(heroSlides[currentSlide])}
                        className="text-xl sm:text-2xl font-bold text-white hover:text-red-400 transition-colors cursor-pointer font-heading"
                      >
                        {heroSlides[currentSlide].name}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-400 mt-1 max-w-lg mx-auto font-mono-data line-clamp-1">
                        {heroSlides[currentSlide].specs}
                      </p>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Slide Navigation Controls & Indicator Dots */}
              <div className="mt-6 flex items-center justify-between w-full max-w-md px-5 py-2.5 rounded-full bg-slate-900/70 border border-slate-800/90 backdrop-blur-md">
                <button
                  onClick={handlePrevSlide}
                  className="p-1.5 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors cursor-pointer"
                  title="Previous Product"
                  aria-label="Previous Product"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>

                <div className="flex items-center gap-1.5">
                  {heroSlides.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setCurrentSlide(idx)}
                      className={`h-2 rounded-full transition-all cursor-pointer ${
                        currentSlide === idx
                          ? 'w-7 bg-gradient-to-r from-[#e62f10] to-amber-500'
                          : 'w-2 bg-slate-700 hover:bg-slate-600'
                      }`}
                      aria-label={`Go to slide ${idx + 1}`}
                    />
                  ))}
                </div>

                <button
                  onClick={handleNextSlide}
                  className="p-1.5 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors cursor-pointer"
                  title="Next Product"
                  aria-label="Next Product"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

            </div>
          </motion.div>

        </div>
      </section>

      {/* Certification & Standards Marquee Strip */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl bg-gradient-to-r from-slate-900 via-slate-900/90 to-slate-900 p-4 sm:p-6 border border-slate-800 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="flex items-center gap-4">
            <img
              src="/assets/aistudio/reliable-trust-experianced_085ad830.png"
              alt="Reliable, Trust, Experienced"
              className="h-14 sm:h-16 w-auto object-contain shrink-0"
              onError={(e) => {
                (e.target as HTMLElement).style.display = 'none';
              }}
            />
            <div>
              <h3 className="text-base sm:text-lg font-bold text-white font-heading">
                Reliable · Trusted · Experienced Manufacturing
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">
                Supplying verified fire protection hardware to major Indian infrastructure projects, public sector undertakings, and private corporations.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={() => onNavigate('about')}
              className="py-2.5 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white text-xs font-semibold border border-slate-700 transition-colors cursor-pointer whitespace-nowrap"
            >
              Our Engineering Standards
            </button>
          </div>
        </div>
      </section>

      {/* Product Categories Section - Styled like Safe Pro Fire cards without white boxes */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <div className="text-xs uppercase font-bold tracking-wider text-[#e62f10] mb-1">
              Comprehensive Portfolio
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight font-heading">
              Browse Equipment Categories
            </h2>
          </div>

          <button
            onClick={() => onNavigate('products')}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#e62f10] hover:text-red-400 transition-colors cursor-pointer"
          >
            <span>View Full 18+ Product Catalog</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Category Grid - Safe Pro Fire styled clean cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categoryHighlights.map((cat, idx) => (
            <motion.div
              key={cat.id}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.2 }}
              onClick={() => {
                onFilterCategory(cat.id);
                onNavigate('products');
              }}
              className="group relative rounded-2xl bg-[#fdfdfd] hover:bg-white border border-slate-200 hover:border-[#e62f10]/70 p-6 flex flex-col justify-between cursor-pointer transition-all shadow-sm hover:shadow-xl overflow-hidden"
            >
              {/* Seamless Safe Pro Fire image canvas with mix-blend-multiply (No white square bounding box) */}
              <div className="relative aspect-[4/3] w-full rounded-xl bg-[#fdfdfd] p-4 mb-4 flex items-center justify-center overflow-hidden border-b border-slate-100 group/img">
                <img
                  src={cat.img}
                  alt={cat.title}
                  className="max-h-full max-w-full object-contain mix-blend-multiply transition-transform duration-500 group-hover:scale-108"
                  loading="lazy"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    if (!target.src.includes('hero-product-2.png')) {
                      target.src = '/assets/aistudio/hero-product-2.png';
                    }
                  }}
                />
                <span className="absolute top-2.5 right-2.5 text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-slate-900 text-white shadow-sm">
                  {cat.count}
                </span>
              </div>

              <div>
                <h3 className="text-base font-bold text-slate-900 group-hover:text-[#e62f10] transition-colors font-heading">
                  {cat.title}
                </h3>
                <p className="text-xs text-slate-600 mt-1.5 line-clamp-2 leading-relaxed">
                  {cat.desc}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-700 group-hover:text-[#e62f10] transition-colors">
                <span className="font-bold">Explore Line</span>
                <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Featured Products Continuous Moving Image Carousel Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <div className="inline-flex items-center gap-2 text-xs uppercase font-bold tracking-wider text-red-500 mb-1">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Continuous Engineering Showcase</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight font-heading">
              Featured Fire Safety Equipment
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 mt-1 max-w-2xl leading-relaxed">
              Continuous moving precision lineup. Hover over any product to pause the carousel, inspect hydrostatic test specifications, and zoom in on high-resolution details.
            </p>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              onClick={() => setIsCarouselPaused((prev) => !prev)}
              className={`py-2 px-3.5 rounded-lg text-xs font-semibold flex items-center gap-2 border transition-all cursor-pointer ${
                isCarouselPaused
                  ? 'bg-red-600/20 text-red-400 border-red-500/50'
                  : 'bg-slate-900 text-slate-300 border-slate-700 hover:text-white hover:border-slate-600'
              }`}
              title={isCarouselPaused ? 'Resume Continuous Carousel' : 'Pause Carousel Motion'}
            >
              {isCarouselPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
              <span>{isCarouselPaused ? 'Resume Motion' : 'Pause Carousel'}</span>
            </button>

            <button
              onClick={() => onNavigate('products')}
              className="py-2 px-4 rounded-lg bg-slate-900 hover:bg-slate-800 text-xs font-semibold text-white border border-slate-700 transition-colors cursor-pointer flex items-center gap-1.5"
            >
              <span>Full Catalog</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Continuous Moving Carousel Container with Edge Shadows */}
        <div
          className="relative overflow-hidden w-full py-4 rounded-2xl bg-slate-950/70 border border-slate-800 shadow-2xl"
          onMouseEnter={() => setIsCarouselPaused(true)}
          onMouseLeave={() => setIsCarouselPaused(false)}
        >
          {/* Subtle edge masks for professional fade-in/fade-out */}
          <div className="absolute top-0 bottom-0 left-0 w-8 sm:w-16 bg-gradient-to-r from-slate-950 via-slate-950/80 to-transparent z-10 pointer-events-none" />
          <div className="absolute top-0 bottom-0 right-0 w-8 sm:w-16 bg-gradient-to-l from-slate-950 via-slate-950/80 to-transparent z-10 pointer-events-none" />

          {/* Marquee Track: Seamlessly looped with duplicated product entries */}
          <div
            className="animate-marquee flex gap-6"
            style={{
              animationPlayState: isCarouselPaused ? 'paused' : 'running',
            }}
          >
            {[...carouselProducts, ...carouselProducts].map((product, idx) => (
              <div
                key={`${product.id}-${idx}`}
                className="group relative w-[300px] sm:w-[330px] shrink-0 rounded-2xl bg-[#0f172a] hover:bg-[#142037] border border-slate-800 hover:border-red-500/70 shadow-lg hover:shadow-2xl hover:shadow-red-950/50 transition-all duration-300 flex flex-col overflow-hidden"
              >
                {/* Product Image Stage with smooth hover zoom */}
                <div
                  onClick={() => onSelectProduct(product)}
                  className="relative w-full h-56 sm:h-64 flex items-center justify-center p-6 overflow-hidden bg-gradient-to-b from-slate-900/60 via-slate-900/90 to-slate-950/90 border-b border-slate-800/80 cursor-pointer"
                >
                  {/* High-Resolution Product Image with Smooth Zoom Effect on Hover */}
                  <img
                    src={product.image}
                    alt={product.name}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-contain filter drop-shadow-[0_12px_24px_rgba(0,0,0,0.8)] transition-transform duration-500 ease-out group-hover:scale-125 group-hover:rotate-1"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      if (!target.src.includes('hero-product-2.png')) {
                        target.src = '/assets/aistudio/hero-product-2.png';
                      }
                    }}
                  />

                  {/* Standard / Model tag badge top left */}
                  <div className="absolute top-3 left-3 pointer-events-none">
                    <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-red-600/90 text-white shadow-sm border border-red-500/30">
                      {product.standard.split('/')[0]}
                    </span>
                  </div>

                  {/* Stock Availability indicator top right */}
                  <div className="absolute top-3 right-3 pointer-events-none">
                    <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded-full bg-slate-900/90 text-emerald-400 border border-slate-700 shadow-sm">
                      Ready Stock
                    </span>
                  </div>

                  {/* Center Quick Inspect Overlay on Hover */}
                  <div className="absolute inset-0 bg-slate-950/40 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none">
                    <div className="px-3.5 py-1.5 rounded-lg bg-red-600 text-white font-bold text-xs uppercase tracking-wider shadow-lg flex items-center gap-1.5 transform translate-y-2 group-hover:translate-y-0 transition-all">
                      <Eye className="w-3.5 h-3.5" />
                      <span>Inspect Specs</span>
                    </div>
                  </div>
                </div>

                {/* Product Metadata & Info */}
                <div className="p-5 flex-1 flex flex-col justify-between bg-slate-900/95">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs mb-1.5">
                      <span className="uppercase tracking-wider font-bold text-red-400 text-[11px]">
                        {product.category}
                      </span>
                      <span className="font-mono text-[11px] text-slate-400">
                        {product.modelNumber}
                      </span>
                    </div>

                    <h3
                      onClick={() => onSelectProduct(product)}
                      className="text-sm font-bold text-white group-hover:text-red-400 transition-colors line-clamp-2 cursor-pointer font-heading"
                    >
                      {product.name}
                    </h3>

                    {/* Key Technical Metric */}
                    <div className="mt-2.5 pt-2 border-t border-slate-800/80 flex items-center gap-2 text-[11px] text-slate-300">
                      <span className="text-slate-400">Rating:</span>
                      <span className="font-mono text-amber-300 truncate">
                        {product.specs['Hydrostatic Test Pressure']
                          ? `Test: ${product.specs['Hydrostatic Test Pressure']}`
                          : product.specs['Flow Rate']
                          ? `Flow: ${product.specs['Flow Rate']}`
                          : product.specs['Body Material'] || product.shortDesc}
                      </span>
                    </div>
                  </div>

                  {/* Action Controls */}
                  <div className="mt-4 pt-3 border-t border-slate-800 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onSelectProduct(product)}
                      className="flex-1 py-2 px-2 text-xs font-semibold text-slate-200 bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors cursor-pointer text-center"
                    >
                      Tech Specs
                    </button>

                    <button
                      type="button"
                      onClick={() => handleWhatsAppProductEnquiry(product)}
                      className="py-2 px-3 text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-500 rounded-lg transition-colors cursor-pointer flex items-center gap-1.5 shadow-sm"
                      title="Send Direct Enquiry to WhatsApp (+91 9099092709)"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>Enquire</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => onAddToQuote(product)}
                      className={`p-2 rounded-lg transition-colors cursor-pointer flex items-center justify-center shrink-0 ${
                        quoteItemIds.includes(product.id)
                          ? 'bg-red-600 text-white'
                          : 'bg-slate-800 hover:bg-slate-700 text-slate-300'
                      }`}
                      title={quoteItemIds.includes(product.id) ? 'In RFQ List' : 'Add to RFQ List'}
                    >
                      {quoteItemIds.includes(product.id) ? (
                        <Check className="w-3.5 h-3.5 text-white" />
                      ) : (
                        <FileText className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick helper tip */}
        <div className="mt-3 flex items-center justify-between text-xs text-slate-500 px-2">
          <span>Move mouse cursor over the carousel to pause motion & zoom into equipment details</span>
          <span className="font-mono">10 Flagship Units In Continuous Loop</span>
        </div>
      </section>

      {/* Industrial Testing & Manufacturing Rigor Bento Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl bg-slate-900 border border-slate-800 p-6 sm:p-10 lg:p-12 relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-6 space-y-5">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-400">
                <Factory className="w-4 h-4" />
                <span>Manufacturing & Testing Rigor</span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight font-heading">
                Zero-Tolerance Quality Control. Tested at 21+ Bar Pressure.
              </h2>

              <p className="text-sm text-slate-300 leading-relaxed">
                Fire safety hardware operates when life and property are at stake. Every single landing valve, water monitor, and hose coupling manufactured by Shivam Fire undergoes hydrostatic pressure testing to ensure zero porosity, seat leakage, or pressure drop.
              </p>

              <div className="space-y-3 pt-2 text-xs text-slate-300">
                <div className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span><strong>Hydrostatic Test Rigs:</strong> Pressure tested at 21 kgf/cm² (300 PSI) for 2 minutes continuous duration.</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span><strong>Material Composition:</strong> Leaded Tin Bronze (LTB-2) and SS304 spectrometer verified for zero impurities.</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span><strong>Flow Testing:</strong> Minimum 900 LPM discharge rate verified under 7 bar operational head.</span>
                </div>
              </div>

              <div className="pt-2">
                <button
                  onClick={() => onNavigate('about')}
                  className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-red-400 hover:text-red-300 cursor-pointer"
                >
                  <span>Learn More About Our Quality Infrastructure</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Right side live training & demonstration image */}
            <div className="lg:col-span-6">
              <div className="relative rounded-xl overflow-hidden border border-slate-700 shadow-xl">
                <img
                  src="/assets/aistudio/about-us-section-background-img_b2d9609a.jpg"
                  alt="Shivam Fire Field Testing and Demonstration"
                  className="w-full h-auto object-cover max-h-[380px]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent flex items-end p-4">
                  <span className="text-xs text-slate-200 font-medium">
                    Live Extinguisher & Hydrant Testing Demonstration at Facility Yard
                  </span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Target Sectors Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="text-xs uppercase font-bold tracking-wider text-red-500 mb-1">
            Proven Industrial Deployments
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight font-heading">
            Securing Key Infrastructure Sectors
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { name: 'Chemical & Refineries', desc: 'Foam monitors, deluge valves, and hazardous storage protection.' },
            { name: 'Commercial Towers', desc: 'Wet riser systems, automatic sprinklers, and hose reel drums.' },
            { name: 'Warehousing & Logistics', desc: 'High-density dry risers, hydrants, and perimeter water cannons.' },
            { name: 'Marine & Offshore Jetties', desc: 'Seawater corrosion resistant bronze nozzles and monitor assemblies.' },
          ].map((sector, i) => (
            <div
              key={i}
              className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 text-left"
            >
              <h4 className="text-sm font-bold text-white font-heading">{sector.name}</h4>
              <p className="text-xs text-slate-400 mt-1 leading-relaxed">{sector.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Customer Testimonial Section - Major Energy & Petroleum Clients (IOCL, HPCL, BPCL, JioBP, Nyara Energy) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 text-xs uppercase font-bold tracking-wider text-amber-400 mb-2">
            <Award className="w-4 h-4" />
            <span>Industrial Field Testimonials & OISD Audits</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-black text-white tracking-tight font-heading">
            Trusted by India's Energy & Petroleum Titans
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 mt-2 leading-relaxed">
            Leading oil refineries, offshore terminals, and national fuel distribution networks rely on Shivam Fire equipment to meet zero-tolerance OISD-116 and PESO safety mandates.
          </p>
        </div>

        {/* Client Selection Nav Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-8">
          {clientsTestimonials.map((client, index) => {
            const isActive = selectedClientIndex === index;
            return (
              <button
                key={client.id}
                onClick={() => {
                  setSelectedClientIndex(index);
                  setIsTestimonialPaused(true);
                }}
                className={`py-2.5 px-4 sm:px-5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-2.5 border ${
                  isActive
                    ? 'bg-slate-800 text-white border-red-500 shadow-lg shadow-red-950/40 ring-1 ring-red-500/50'
                    : 'bg-slate-900/80 text-slate-400 border-slate-800 hover:text-slate-200 hover:border-slate-700'
                }`}
              >
                <div
                  className={`w-2 h-2 rounded-full ${
                    isActive ? 'bg-red-500 animate-pulse' : 'bg-slate-600'
                  }`}
                />
                <span className="font-heading tracking-wide text-sm">{client.shortName}</span>
                {isActive && (
                  <span className="text-[10px] font-mono uppercase text-amber-400 bg-amber-950/60 px-1.5 py-0.5 rounded border border-amber-500/30">
                    Active
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Spotlight Featured Testimonial Card */}
        <div
          className="relative rounded-2xl bg-gradient-to-br from-slate-900 via-slate-900/95 to-slate-950 border border-slate-800 p-6 sm:p-10 lg:p-12 shadow-2xl overflow-hidden mb-8"
          onMouseEnter={() => setIsTestimonialPaused(true)}
          onMouseLeave={() => setIsTestimonialPaused(false)}
        >
          {/* Subtle Ambient Brand Glow */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-red-600/10 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-blue-600/10 rounded-full blur-3xl pointer-events-none -ml-20 -mb-20" />

          <AnimatePresence mode="wait">
            <motion.div
              key={activeClient.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
              className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
            >
              {/* Left Column: Quote and Validation */}
              <div className="lg:col-span-8 space-y-5">
                <div className="flex flex-wrap items-center gap-3">
                  {/* Star Rating */}
                  <div className="flex items-center gap-1 text-amber-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>

                  <span className="text-slate-500 text-xs">·</span>

                  {/* Audit Badge */}
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-semibold px-2.5 py-1 rounded-md bg-emerald-950/60 text-emerald-400 border border-emerald-500/30">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>{activeClient.auditBadge}</span>
                  </span>
                </div>

                {/* Big Quote with Quotation mark */}
                <div className="relative">
                  <Quote className="w-10 h-10 text-red-500/30 absolute -top-4 -left-3 pointer-events-none" />
                  <p className="text-base sm:text-xl text-slate-100 font-medium leading-relaxed pl-6 sm:pl-8 italic">
                    "{activeClient.quote}"
                  </p>
                </div>

                {/* Client Profile */}
                <div className="pt-2 border-t border-slate-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-red-600 to-amber-600 text-white font-black text-sm flex items-center justify-center font-heading shadow-md shadow-red-950/50">
                      {activeClient.badgeLetter.slice(0, 4)}
                    </div>
                    <div>
                      <div className="text-sm sm:text-base font-bold text-white font-heading">
                        {activeClient.person}
                      </div>
                      <div className="text-xs text-red-400 font-medium">
                        {activeClient.designation}
                      </div>
                      <div className="text-xs text-slate-400">
                        {activeClient.refinery}
                      </div>
                    </div>
                  </div>

                  {/* Deployed Hardware Tag */}
                  <div className="sm:text-right">
                    <div className="text-[11px] uppercase tracking-wider text-slate-500 font-semibold">
                      Deployed Hardware
                    </div>
                    <div className="text-xs font-bold text-slate-200 mt-0.5">
                      {activeClient.deployedScope}
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: Corporate Highlights & Metrics */}
              <div className="lg:col-span-4 rounded-xl bg-slate-950/70 border border-slate-800 p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono text-slate-400">Client Enterprise</span>
                  <span className="text-xs font-mono font-bold text-emerald-400 bg-emerald-950/40 px-2 py-0.5 rounded border border-emerald-500/20">
                    Verified Partner
                  </span>
                </div>

                <div className="text-xl font-black text-white font-heading">
                  {activeClient.fullName}
                </div>

                <div className="text-xs text-slate-400 leading-relaxed">
                  {activeClient.division}
                </div>

                <div className="space-y-2 pt-2 border-t border-slate-800/80 text-xs">
                  <div className="flex justify-between items-center text-slate-300">
                    <span className="text-slate-400">Performance Metric:</span>
                    <span className="font-bold text-amber-400">{activeClient.metrics.highlight}</span>
                  </div>
                  <div className="flex justify-between items-center text-slate-300">
                    <span className="text-slate-400">Factory Audit:</span>
                    <span className="font-mono text-white">{activeClient.metrics.testPressure}</span>
                  </div>
                  <div className="flex justify-between items-center text-slate-300">
                    <span className="text-slate-400">Primary Location:</span>
                    <span className="font-medium text-slate-200">{activeClient.metrics.deployment}</span>
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    onClick={() => onNavigate('contact')}
                    className="w-full py-2.5 px-3 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-bold text-white transition-colors cursor-pointer flex items-center justify-center gap-1.5"
                  >
                    <span>Request Reference Project BOQ</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* 5-Client Full Grid Comparison Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {clientsTestimonials.map((client, index) => {
            const isSelected = selectedClientIndex === index;
            return (
              <div
                key={client.id}
                onClick={() => {
                  setSelectedClientIndex(index);
                  setIsTestimonialPaused(true);
                }}
                className={`p-4 rounded-xl border transition-all duration-300 cursor-pointer flex flex-col justify-between ${
                  isSelected
                    ? 'bg-slate-800/90 border-red-500 shadow-lg shadow-red-950/40 ring-1 ring-red-500/50'
                    : 'bg-slate-900/60 border-slate-800/80 hover:bg-slate-850 hover:border-slate-700'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-base font-black text-white font-heading tracking-wide">
                      {client.shortName}
                    </span>
                    <div className="flex items-center gap-0.5 text-amber-400 text-xs">
                      <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                      <span className="font-mono font-bold text-[11px] text-slate-300">5.0</span>
                    </div>
                  </div>

                  <p className="text-[11px] text-slate-400 line-clamp-3 leading-relaxed italic">
                    "{client.quote.slice(0, 110)}..."
                  </p>
                </div>

                <div className="mt-3 pt-2.5 border-t border-slate-800/80">
                  <div className="text-[11px] font-bold text-slate-200 truncate">
                    {client.person}
                  </div>
                  <div className="text-[10px] text-slate-400 truncate">
                    {client.refinery.split('&')[0]}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Enterprise Compliance Strip */}
        <div className="mt-8 p-4 rounded-xl bg-slate-900/80 border border-slate-800 flex flex-wrap items-center justify-around gap-4 text-xs text-slate-300 text-center">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>100% Hydrostatic Tested at 21+ Bar</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>Zero-Porosity LTB-2 Gunmetal</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>OISD-116 & PESO Compliant</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>Stamped MTC with Every Consignment</span>
          </div>
        </div>
      </section>

      {/* Final Urgent RFQ Call to Action Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl bg-gradient-to-r from-red-950 via-slate-900 to-red-950 border border-red-800/60 p-8 sm:p-12 text-center space-y-6 shadow-2xl relative overflow-hidden">
          <div className="max-w-2xl mx-auto space-y-3">
            <h2 className="text-2xl sm:text-4xl font-black text-white tracking-tight font-heading">
              Have An Upcoming Fire Safety Project or Tender?
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Connect directly with Shivam Fire's application engineering team. We supply customized dimensions, specialized flange drillings, and full manufacturer test certificates.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <button
              onClick={() => onNavigate('contact')}
              className="py-3.5 px-6 rounded-lg bg-red-600 hover:bg-red-500 text-white font-bold text-xs uppercase tracking-wider transition-all shadow-xl shadow-red-950/80 cursor-pointer"
            >
              Get Instant Formal Quotation
            </button>

            <a
              href={`tel:${COMPANY_INFO.phone}`}
              className="py-3.5 px-6 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-200 hover:text-white font-bold text-xs uppercase tracking-wider transition-all border border-slate-700 flex items-center gap-2"
            >
              <PhoneCall className="w-4 h-4 text-emerald-400" />
              <span>Call Technical Sales: {COMPANY_INFO.phone}</span>
            </a>
          </div>
        </div>
      </section>

    </div>
  );
};
