import { Product } from '../types';

export const CATEGORIES = [
  { id: 'all', name: 'All Equipment', count: 18, icon: 'Flame' },
  { id: 'hydrants', name: 'Hydrants & Valves', count: 5, icon: 'Gauge' },
  { id: 'nozzles', name: 'Nozzles & Monitors', count: 5, icon: 'Crosshair' },
  { id: 'hoses', name: 'Hoses, Reels & Cabinets', count: 3, icon: 'ShieldAlert' },
  { id: 'foam', name: 'Foam Units & Inductors', count: 2, icon: 'Boxes' },
  { id: 'extinguishers', name: 'Fire Extinguishers', count: 1, icon: 'Flame' },
  { id: 'alarms', name: 'Fire Alarms & Detection', count: 1, icon: 'Bell' },
  { id: 'sprinklers', name: 'Sprinkler Systems', count: 1, icon: 'Droplets' },
  { id: 'ppe', name: 'Safety Gear & PPE', count: 1, icon: 'ShieldCheck' },
];

export const PRODUCTS: Product[] = [
  {
    id: 'hydrant-landing-valve',
    name: 'Oblique Fire Hydrant Landing Valve (Type A)',
    modelNumber: 'SF-HLV-65-OB',
    category: 'Hydrants & Valves',
    categorySlug: 'hydrants',
    image: '/assets/aistudio/hydrant-valve-product-image_ecbf5d0b.jpg',
    shortDesc: 'Single outlet oblique landing valve with instantaneous female outlet conforming to IS:5290 Type A.',
    description: 'Shivam Fire Oblique Type Fire Hydrant Landing Valve is designed for installation on wet risers in buildings and industrial premises. Fabricated from premium leaded tin bronze / gunmetal with precision CNC machining, providing leak-proof shutoff under intense hydrostatic pressures. Complete with blank cap and retaining chain.',
    standard: 'IS: 5290 Type A',
    certifications: ['ISI Marked', 'BIS Approved', 'CE Certified', 'ISO 9001:2015'],
    specs: {
      'Body Material': 'Gunmetal (LTB-2) / Stainless Steel SS304',
      'Inlet Size': '75mm / 80mm Flanged (ANSI / Table D/E)',
      'Outlet Size': '63mm Female Instantaneous (BS 336 / IS 903)',
      'Hydrostatic Test Pressure': '21 kgf/cm² (300 PSI)',
      'Working Pressure': '14 kgf/cm² (200 PSI)',
      'Handwheel': 'Cast Iron / Fabricated Steel (Black epoxy finish)',
      'Blank Cap': 'Brass / Gunmetal with brass link chain',
      'Flow Rate': '900 LPM minimum at 7 bar pressure'
    },
    applications: ['High-Rise Commercial Towers', 'Petrochemical Refineries', 'Manufacturing Units', 'Warehouse Complexes', 'Hospitals'],
    features: [
      'High tensile corrosion-resistant gunmetal cast body',
      'Precision machined stainless steel spindle preventing seizure',
      'Self-draining design preventing water stagnation',
      '100% factory hydrostatic test certified prior to dispatch'
    ],
    isFeatured: true,
    inStock: true,
    leadTime: 'Immediate Dispatch'
  },
  {
    id: 'fire-water-monitor',
    name: 'Heavy-Duty Geared Fire Water Monitor (Standpipe Cannon)',
    modelNumber: 'SF-FWM-100-HD',
    category: 'Nozzles & Monitors',
    categorySlug: 'nozzles',
    image: '/assets/aistudio/fire-water-monitor_0939426b.jpg',
    shortDesc: '360° horizontal rotation and 135° vertical articulation heavy duty water/foam monitor for high-risk industrial hazards.',
    description: 'Designed for massive volume fire suppression, the Shivam Fire Industrial Water Monitor delivers concentrated long-distance water and foam streams to petrochemical storage tanks, chemical yards, and offshore docks. Crafted with seamless carbon steel / stainless steel waterways with bronze swivel joints and sealed grease ports for frictionless rotation.',
    standard: 'IS: 8442 / NFPA 14',
    certifications: ['BIS Approved', 'CE Certified', 'Lloyds Register Compliant'],
    specs: {
      'Body Material': 'Seamless Carbon Steel ASTM A106 / SS316',
      'Inlet Flange': '100mm (4") ANSI Class 150# RF',
      'Outlet Size': '63mm / 75mm Threaded / Instantaneous',
      'Flow Capacity': '1750 to 2580 LPM (460 to 680 GPM)',
      'Horizontal Traversal': '360° continuous rotation with positive lock',
      'Vertical Articulation': '+90° elevation to -45° depression',
      'Test Pressure': '25 kgf/cm² (355 PSI)',
      'Finish': 'Fire Red Polyurethane oven-baked epoxy paint'
    },
    applications: ['Oil & Gas Terminals', 'Refinery Tank Farms', 'Marine Jetties & Docks', 'Coal Handling Facilities', 'Power Generation Plants'],
    features: [
      'Dual row ball bearing swivels for ultra-smooth single-operator control',
      'Zero maintenance enclosed worm gear mechanism with handwheel',
      'Compatible with Aqua-Foam master nozzles and jet-fog converters',
      'Corrosion resistant stainless steel fasteners and drain plug'
    ],
    isFeatured: true,
    inStock: true,
    leadTime: '1-2 Days'
  },
  {
    id: 'handling-nozzle-pistol',
    name: 'Ergonomic Pistol Grip Multi-Purpose Firefighting Nozzle',
    modelNumber: 'SF-PGN-38-FOG',
    category: 'Nozzles & Monitors',
    categorySlug: 'nozzles',
    image: '/assets/aistudio/handling-nozzle_ac6ecc11.jpg',
    shortDesc: 'Selectable flow tactical fire nozzle with pistol grip and rapid jet-to-wide fog pattern adjustment.',
    description: 'Constructed for frontline firefighters and rapid emergency response teams, this Shivam Fire tactical nozzle features an impact-absorbing rubber bumper, stainless steel ball shutoff valve, and contoured pistol grip. Allows the operator to switch seamlessly between powerful solid jet for penetration and 120° wide protective water fog shield for thermal radiation reduction.',
    standard: 'EN 15182-2 / NFPA 1964',
    certifications: ['CE Certified', 'ISO 9001:2015'],
    specs: {
      'Body Material': 'Hard Anodized Aluminum Alloy & Stainless Steel',
      'Inlet': '63mm Instantaneous Male / 2.5" NH Threaded',
      'Pattern Control': 'Continuous straight stream to 120° dense fog shield',
      'Flow Settings': '100 - 250 - 350 - 475 LPM selectable',
      'Working Pressure': '3.5 to 7 bar (50 to 100 PSI)',
      'Test Pressure': '16 bar (232 PSI)',
      'Grip Handle': 'Thermal insulated chemical-resistant composite',
      'Weight': '2.15 kg'
    },
    applications: ['Municipal Fire Services', 'Industrial Fire Brigades', 'Hazmat Response', 'Interior Structure Firefighting', 'Helidecks'],
    features: [
      'One-handed quick-action horseshoe shutoff lever',
      'Machined spinning turbine teeth for dense cooling mist',
      'Detachable debris mesh screen at inlet prevents clogging',
      'Shockproof rubber bumper protects nozzle tip from hard impacts'
    ],
    isFeatured: true,
    inStock: true,
    leadTime: 'Immediate Dispatch'
  },
  {
    id: 'dry-riser-inlet',
    name: '2-Way Breeching Dry Riser Inlet Valve System',
    modelNumber: 'SF-DRI-100-2W',
    category: 'Hydrants & Valves',
    categorySlug: 'hydrants',
    image: '/assets/aistudio/dry-ryser-inlet_0b44276b.jpg',
    shortDesc: 'Cast bronze/ductile iron dry riser breeching inlet with built-in spring non-return valves and drain valve.',
    description: 'Shivam Fire 2-Way Dry Riser Inlets are mounted on external perimeter walls of multi-storey buildings to provide fire department tenders direct pumping access into the internal dry riser piping network. Features dual 63mm male instantaneous inlets with non-return check valves and a 1" drain valve to discharge trapped water post-operation.',
    standard: 'BS 5041 Part 3 / IS: 904',
    certifications: ['ISI Marked', 'BIS Approved', 'CE Certified'],
    specs: {
      'Body Material': 'High Grade S.G. Ductile Iron / Gunmetal',
      'Inlets': '2 Nos. 63mm Instantaneous Male with NRV clackers',
      'Outlet': '100mm (4") PN16 / ANSI 150# Flanged outlet',
      'Check Valves': 'Independent spring-loaded bronze non-return valves',
      'Drain Valve': '1" BSP Brass gate drain valve with cap & chain',
      'Hydrostatic Test Pressure': '20 kgf/cm² (285 PSI)',
      'Caps': 'Rubber/composite blank caps with stainless steel chains'
    },
    applications: ['Residential High Rises', 'Commercial IT Parks', 'Shopping Malls', 'Underground Metros', 'Hotels & Airports'],
    features: [
      'Twin independent non-return valves prevent backflow to fire tenders',
      'Internal stream-lined waterway prevents pressure drop',
      'Fits standard 595mm x 395mm dry riser inlet cabinet boxes',
      'Weather-resistant bright signal red powder coating'
    ],
    isFeatured: false,
    inStock: true,
    leadTime: 'Immediate Dispatch'
  },
  {
    id: 'triple-purpose-nozzle',
    name: 'Triple Purpose Brass Fog & Jet Nozzle',
    modelNumber: 'SF-TPN-63',
    category: 'Nozzles & Monitors',
    categorySlug: 'nozzles',
    image: '/assets/aistudio/Tripple-purpose-nozzal_19282316.jpg',
    shortDesc: 'Versatile three-way rotating sleeve brass nozzle producing shut-off, high-velocity jet, and fine water spray.',
    description: 'Engineered from precision-turned naval brass, this Shivam Fire Triple Purpose Nozzle is essential for fire protection crews requiring immediate transition between a concentrated long-range solid water stream and an atomized water spray for heat absorption. Simple twist-barrel operation allows complete shutoff without returning to the hydrant valve.',
    standard: 'IS: 2871 / BS 336',
    certifications: ['ISI Marked', 'BIS Approved'],
    specs: {
      'Material': 'Forged Leaded Brass / Gunmetal IS:318 LTB-2',
      'Inlet Coupling': '63mm (2.5") Instantaneous Male',
      'Throw Range': 'Straight Jet: 28 meters | Fog Curtain: 12 meters',
      'Working Pressure': '5 to 10 kgf/cm²',
      'Hydraulic Test Pressure': '21 kgf/cm²',
      'Operating Mode': 'Shut-Off -> Jet -> Spray Fog (Rotate collar)',
      'Discharge Flow': '350 - 500 LPM at 7 bar'
    },
    applications: ['Factory Yards', 'Shipping Vessels & Ports', 'Commercial Hydrant Outlets', 'Forest Fire Buffers'],
    features: [
      'Dual knurled non-slip control ring for gloved handling',
      'Heavy rubberized protective front rim',
      'Corrosion resistant naval brass for coastal marine environments',
      'Compact lightweight design for single-person line advancement'
    ],
    isFeatured: true,
    inStock: true,
    leadTime: 'Immediate Dispatch'
  },
  {
    id: 'mobile-foam-unit',
    name: 'FRP Tank Mobile Foam Trolley Unit (150L Capacity)',
    modelNumber: 'SF-MFU-150-FRP',
    category: 'Foam Units & Inductors',
    categorySlug: 'foam',
    image: '/assets/aistudio/FRP-Tank-Mobile-Foam-Unit-1_6624e579.jpg',
    shortDesc: 'Complete mobile firefighting foam system with 150L UV-resistant FRP tank, inline inductor, and FB5X branch pipe.',
    description: 'The Shivam Fire Mobile Foam Unit is an autonomous rapid-deployment extinguishing system designed to combat Class B flammable liquid spills and fires. Includes a heavy-duty fiberglass reinforced polyester (FRP) chemical tank on a rugged tubular steel chassis with solid rubber wheels, variable induction inductor, 2 lengths of 15m canvas fire hose, and an FB5X foam branch pipe.',
    standard: 'IS: 8442 / NFPA 11',
    certifications: ['CE Certified', 'ISO 9001:2015 Approved'],
    specs: {
      'Tank Volume': '150 Liters (Options: 100L / 200L available)',
      'Tank Material': 'Chemical-Resistant Glass Fiber Reinforced Plastic (FRP)',
      'Chassis': 'Heavy-duty tubular mild steel with epoxy powder coating',
      'Foam Inductor': 'Variable percentage inline inductor (1% to 6%)',
      'Branch Pipe': 'FB5X Low expansion foam making branch pipe (225 LPM)',
      'Hoses Included': '2 Nos. 15m 63mm Type B synthetic delivery hoses',
      'Foam Compatibility': 'AFFF, AR-AFFF, Fluoroprotein, High Expansion',
      'Mobility': '2 Nos. 300mm solid rubber puncture-proof wheels'
    },
    applications: ['Diesel Generator Yards', 'Paint Booths & Solvent Stores', 'Chemical Processing Plants', 'Helipads & Boiler Rooms', 'Aircraft Hangars'],
    features: [
      'Single-operator deployment in under 60 seconds',
      'Integrated hose storage brackets and foam pipe cradle',
      'Corrosion-free composite tank eliminates rust and sediment',
      'Standard 63mm instantaneous brass connections for universal coupling'
    ],
    isFeatured: true,
    inStock: true,
    leadTime: '2-3 Days'
  },
  {
    id: 'fire-hose-reel-drum',
    name: 'Heavy-Duty Wall Mount Swinging Fire Hose Reel Drum',
    modelNumber: 'SF-FHR-30-SW',
    category: 'Hoses, Reels & Cabinets',
    categorySlug: 'hoses',
    image: '/assets/aistudio/hero-hose-reel-final.png',
    shortDesc: '180° swinging arm fire hose reel drum with 30-meter high-tensile braided red rubber hose and rotary shut-off nozzle.',
    description: 'Manufactured according to IS:884, this Shivam Fire Swinging Hose Reel enables building occupants and safety wardens to rapidly suppress incipient stage Class A fires. The side plates are pressed from cold rolled steel sheets with a baked red polyester powder coating. The internal brass waterway and O-ring seals ensure instant water flow as the hose is unwound.',
    standard: 'IS: 884 / BS EN 671-1',
    certifications: ['ISI Marked', 'BIS Approved', 'CE Certified'],
    specs: {
      'Hose Length': '30 Meters (Also available in 36m)',
      'Hose Diameter': '19mm (3/4") or 25mm (1") ID Braided Semi-Rigid Hose',
      'Mounting Type': '180° Left or Right Swinging Wall Mount Arm',
      'Hub & Waterway': 'High tensile forged brass / gunmetal',
      'Drum Plates': 'Mild steel with high corrosion-resistant finish',
      'Shut-Off Nozzle': '19mm Rotary brass shut-off nozzle with jet/spray option',
      'Working Pressure': '12 kgf/cm² (170 PSI)',
      'Proof Pressure': '18 kgf/cm² (255 PSI)'
    },
    applications: ['Commercial Office Complexes', 'Hotels & Multiplexes', 'Industrial Corridors', 'Schools & Universities', 'Multi-Storey Residential Towers'],
    features: [
      'Smooth 180-degree swing arm clears walls effortlessly in emergencies',
      'Kink-resistant semi-rigid rubber hose maintains full water flow even partially coiled',
      'Pre-fitted with 1" bronze ball inlet valve and universal wall fixing bracket',
      'Low torque rewinding mechanism with ergonomic guide rollers'
    ],
    isFeatured: true,
    inStock: true,
    leadTime: 'Immediate Dispatch'
  },
  {
    id: 'fire-hose-delivery-synthetic',
    name: 'Type 3 Synthetic High-Pressure Fire Hose Assembly',
    modelNumber: 'SF-FHD-63-15',
    category: 'Hoses, Reels & Cabinets',
    categorySlug: 'hoses',
    image: '/assets/aistudio/hose-pipe_70a72721.png',
    shortDesc: 'Circular woven polyester jacket fire delivery hose with vulcanized EPDM rubber lining and brass instantaneous couplings.',
    description: 'Shivam Fire Type 3 Synthetic Fire Delivery Hose is engineered for high-demand municipal and industrial fire attack operations. The high-tenacity circular woven polyester outer jacket resists abrasion, tearing, and contact heat, while the mirror-smooth internal synthetic rubber lining minimizes hydraulic friction loss. Factory bound with copper wire to IS:903 brass couplings.',
    standard: 'IS: 636 Type 3 / BS 6391 Type 3',
    certifications: ['ISI Marked', 'BIS Approved', 'UL Listed'],
    specs: {
      'Nominal Diameter': '63mm (2.5") / 38mm (1.5")',
      'Standard Length': '15 Meters & 30 Meters coils',
      'Jacket': '100% High Tenacity Virgin Polyester Yarn Warp & Weft',
      'Lining': 'Seamless vulcanized EPDM synthetic rubber',
      'Couplings': '63mm Forged Gunmetal / SS304 Instantaneous Male & Female',
      'Bursting Pressure': '38 kgf/cm² (540 PSI)',
      'Proof Pressure': '21 kgf/cm² (300 PSI)',
      'Working Pressure': '14 kgf/cm² (200 PSI)'
    },
    applications: ['Fire Brigade Water Tenders', 'Industrial Fire Hydrant Networks', 'Refineries & Power Plants', 'Dockyards & Shipping'],
    features: [
      'High resistance to ozone, weather weathering, and oil splashes',
      'Ultra-compact flat-roll storage saves space in fire cabinets',
      'Heavy-duty copper wire binding with heat-shrink protective sleeve',
      'Zero maintenance required - 100% rot proof and mildew resistant'
    ],
    isFeatured: false,
    inStock: true,
    leadTime: 'Immediate Dispatch'
  },
  {
    id: 'fire-hose-box-cabinet',
    name: 'Double Door Weatherproof Fire Hose Cabinet Box',
    modelNumber: 'SF-FHB-DD-MS',
    category: 'Hoses, Reels & Cabinets',
    categorySlug: 'hoses',
    image: '/assets/aistudio/hose-box_94ecad48.jpg',
    shortDesc: 'Heavy-gauge CRCA sheet / FRP fire hose box with glass inspection window and dual compartment for 2 hoses & branch pipe.',
    description: 'Designed to protect vital firefighting equipment from dust, moisture, UV radiation, and unauthorized tampering, the Shivam Fire Double Door Hose Box houses two 15-meter delivery hoses, a branch pipe, and coupling adaptors. Fitted with reinforced hinges, magnetic catch/cylinder key lock, and toughened glass panels for immediate visual inventory.',
    standard: 'IS: 884 / National Building Code (NBC) 2016',
    certifications: ['ISO 9001:2015 Approved'],
    specs: {
      'Overall Dimensions': '750mm (H) x 600mm (W) x 250mm (D)',
      'Material': '16 Gauge (1.6mm) CRCA Sheet / UV Stabilized FRP',
      'Finish': 'Pure Polyester Fire Red (RAL 3000) powder coated (80 microns)',
      'Door Style': 'Double hinged door with clear glass vision windows',
      'Capacity': '2 Nos. 15m 63mm delivery hoses + 1 No. Branch Pipe',
      'Mounting': 'Wall mounted / Free-standing pedestal legs',
      'Hardware': 'Chrome plated brass handle, stainless steel hinges'
    },
    applications: ['Commercial Complexes', 'Factory Perimeter Roads', 'Substations', 'Residential Communities', 'Refineries'],
    features: [
      'Weather-resistant rubber beading along door perimeter seals against rain',
      'Ventilation louvers prevent internal moisture condensation',
      'Pre-drilled mounting slots for quick wall installation',
      'Bold silk-screen printed "FIRE HOSE" signage in compliance with safety norms'
    ],
    isFeatured: false,
    inStock: true,
    leadTime: 'Immediate Dispatch'
  },
  {
    id: 'standpipe-pillar-hydrant',
    name: 'Standpipe Pillar Fire Hydrant (Twin Outlet Valve)',
    modelNumber: 'SF-PFH-100-2W',
    category: 'Hydrants & Valves',
    categorySlug: 'hydrants',
    image: '/assets/aistudio/hero-hydrant-post-clean.png',
    shortDesc: 'Outdoor industrial standpipe fire hydrant assembly with dual landing valves and underground duckfoot connection.',
    description: 'The Shivam Fire Standpipe Pillar Hydrant system provides continuous, high-volume pressurized water supply along industrial avenues, refinery roads, and facility borders. Equipped with heavy-gauge seamless pipe risers, isolating duckfoot bend, and twin 63mm oblique landing valves with blank caps.',
    standard: 'IS: 908 / BS 750',
    certifications: ['BIS Approved', 'ISI Marked', 'CE Certified'],
    specs: {
      'Inlet Base': '100mm (4") or 150mm (6") Flanged Duckfoot Bend',
      'Riser Column': 'Carbon Steel Seamless Pipe ASTM A106 Grade B',
      'Outlets': '2 Nos. 63mm IS:5290 Type A Bronze Landing Valves',
      'Operating Pressure': '14 kgf/cm² (200 PSI)',
      'Test Pressure': '21 kgf/cm² (300 PSI)',
      'Height Above Ground': '750mm to 900mm',
      'Coating': 'Zinc rich primer + dual coat UV polyurethane fire red enamel'
    },
    applications: ['Chemical Processing Parks', 'Automobile Manufacturing Plants', 'Steel Mills & Foundries', 'Port Logistics Centers'],
    features: [
      'Twin independent landing valves enable simultaneous multi-hose attack',
      'Deep underground duckfoot bend provides seismic stability',
      'Brass chain-retained blank caps shield female couplings from dirt',
      'Built-in drain plug prevents winter freezing in cold regions'
    ],
    isFeatured: true,
    inStock: true,
    leadTime: '2-4 Days'
  },
  {
    id: 'jumbo-mayur-curtain-nozzle',
    name: 'Jumbo Mayur High-Capacity Water Curtain Nozzle',
    modelNumber: 'SF-JMN-63-CURT',
    category: 'Nozzles & Monitors',
    categorySlug: 'nozzles',
    image: '/assets/aistudio/jumbo-mayura-curtain-nozzle_7d76276d.jpg',
    shortDesc: 'Dense vertical water curtain shielding nozzle for thermal radiation blocking between adjacent hazard storage tanks.',
    description: 'The Shivam Fire Jumbo Mayur Curtain Nozzle discharges an impenetrable semi-circular sheet of high-velocity atomized water upwards and outwards, creating an effective thermal radiation barrier. In the event of a storage tank or building fire, it prevents fire spread to adjacent assets by cooling exposure surfaces and absorbing radiant heat energy.',
    standard: 'IS: 8442 / NFPA 15',
    certifications: ['CE Certified', 'ISO 9001:2015'],
    specs: {
      'Body Material': 'Leaded Tin Bronze LTB-2 / Gunmetal / SS316',
      'Deflector Plate': 'Reinforced curved stainless steel water curtain deflector',
      'Inlet Connection': '63mm Instantaneous Male / 2.5" Flanged Base',
      'Curtain Dimensions': 'Height: 12 to 16 Meters | Width: 20 to 25 Meters',
      'Discharge Flow': '950 to 1800 LPM at 7 bar',
      'Hydrostatic Pressure': '21 kgf/cm²',
      'Thermal Shielding Ratio': 'Up to 80% reduction in transmitted radiant heat'
    },
    applications: ['LPG / LNG Bottling Terminals', 'Crude Oil Storage Tank Batteries', 'Transformer Bay Fire Protection', 'Boundary Fire Walls'],
    features: [
      'Produces continuous unbroken water film without dry gaps',
      'Aerodynamic curved deflector blade minimizes droplet drift in high winds',
      'Compact footprint allows perimeter positioning around sensitive equipment',
      'Full stainless steel deflector resists chemical fume corrosion'
    ],
    isFeatured: false,
    inStock: true,
    leadTime: '1-2 Days'
  },
  {
    id: 'revolving-cellar-nozzle',
    name: '360° Spherical Revolving Cellar Fire Nozzle',
    modelNumber: 'SF-RCN-63',
    category: 'Nozzles & Monitors',
    categorySlug: 'nozzles',
    image: '/assets/aistudio/Revolving-Nozzle_b4123d4c.png',
    shortDesc: 'Self-propelling 360-degree rotating head fire nozzle for enclosed basements, ship holds, and ceiling voids.',
    description: 'The Shivam Fire Revolving Cellar Nozzle is a specialized firefighting appliance crafted for suppressing fires in inaccessible or hazardous enclosed spaces such as sub-basements, ship cargo holds, cable tunnels, and warehouse roofs. Driven entirely by water pressure reaction, the spherical head rotates at high RPM while spraying intersecting high-pressure jets in all directions.',
    standard: 'BS 336 / IS: 906',
    certifications: ['CE Certified', 'ISO 9001:2015'],
    specs: {
      'Material': 'Gunmetal Casting with Precision Stainless Steel Ball Bearings',
      'Inlet Coupling': '63mm Instantaneous Male Coupling (IS:903)',
      'Spray Pattern': 'Full 360° Horizontal & 180° Vertical Spherical Coverage',
      'Nozzle Orifices': '6 to 8 angled solid stream carbide orifices',
      'Operating Pressure': '5 to 10 kgf/cm²',
      'Discharge Rate': '600 to 900 LPM at 7 kgf/cm²',
      'Coverage Radius': '10 to 14 meters in clear spaces'
    },
    applications: ['Commercial Basements & Parking Garages', 'Marine Vessel Holds', 'Cable Trays & Transformer Vaults', 'Underground Storage Vaults'],
    features: [
      'Reaction-driven water turbine head requires zero external power',
      'Twin row stainless steel bearings prevent binding under maximum pressure',
      'Enables suppression through small hole cut in floor/roof without crew entry',
      'Dense spherical water blanket cools superheated smoke and gases rapidly'
    ],
    isFeatured: false,
    inStock: true,
    leadTime: '1-2 Days'
  },
  {
    id: 'branch-pipe-standard',
    name: 'Polished Brass Fire Branch Pipe with Nozzle',
    modelNumber: 'SF-BP-63-BR',
    category: 'Nozzles & Monitors',
    categorySlug: 'nozzles',
    image: '/assets/aistudio/branch-pipe-nozal_7a45926e.png',
    shortDesc: 'Traditional polished naval brass branch pipe with interchangeable jet tip conforming to IS:903.',
    description: 'A fundamental firefighting appliance for direct water delivery, the Shivam Fire Short Branch Pipe converts the turbulent water discharge from a 63mm fire hose into a steady, high-velocity cohesive water jet. Machined from high-grade casting brass and hand polished to a mirror finish, with precision female instantaneous inlet and threaded removable nozzle tip.',
    standard: 'IS: 903 / BS 336',
    certifications: ['ISI Marked', 'BIS Approved'],
    specs: {
      'Material': 'Extruded / Cast Brass Grade 1 / Gunmetal LTB-2',
      'Inlet Size': '63mm Female Instantaneous with double spring latches',
      'Nozzle Tip Orifice': '12mm / 16mm / 19mm (Interchangeable)',
      'Jet Range': 'Up to 30 Meters at 7 kgf/cm²',
      'Hydraulic Test Pressure': '21 kgf/cm²',
      'Finish': 'Polished Mirror Brass / Epoxy Red optional',
      'Weight': '2.4 kg'
    },
    applications: ['Fire Hydrant Hose Boxes', 'Factory Safety Stations', 'Commercial Building Wet Risers', 'Maritime Fire Outlets'],
    features: [
      'Twin brass release lugs for split-second snap attachment to delivery hoses',
      'Smooth tapered internal chamber minimizes pressure dissipation',
      'Replaceable hardened brass nozzle tip',
      '100% factory pressure tested to prevent casting porosity'
    ],
    isFeatured: false,
    inStock: true,
    leadTime: 'Immediate Dispatch'
  },
  {
    id: 'fb5x-foam-branchpipe',
    name: 'FB5X / FB10X Low Expansion Foam Making Branch Pipe',
    modelNumber: 'SF-FBP-5X-10X',
    category: 'Foam Units & Inductors',
    categorySlug: 'foam',
    image: '/assets/aistudio/FB5X___FB10X_9e5d024b.png',
    shortDesc: 'Self-aspirating low expansion foam branch pipe producing durable thick foam blanket for flammable liquid fires.',
    description: 'The Shivam Fire FB5X and FB10X Foam Branch Pipes utilize the Venturi principle to induct atmospheric air into the foam-water solution, creating a thick, stable foam blanket capable of smothering Class B liquid pool fires. Engineered from lightweight corrosion-proof aluminum alloy tube with a protective handle and 63mm instantaneous brass connection.',
    standard: 'IS: 2097 / BS 5306',
    certifications: ['BIS Approved', 'CE Certified'],
    specs: {
      'Material': 'Seamless Aluminum Alloy Body with Gunmetal Couplings',
      'Expansion Ratio': '1:8 to 1:12 (Low Expansion)',
      'Flow Rate FB5X': '225 LPM (50 GPM) at 7 bar',
      'Flow Rate FB10X': '450 LPM (100 GPM) at 7 bar',
      'Throw Distance': '15 to 20 meters solid foam stream',
      'Inlet': '63mm Instantaneous Male (IS:903)',
      'Operating Pressure': '5 to 9 kgf/cm²'
    },
    applications: ['Fuel Loading Racks', 'Aviation Fuel Depots', 'Solvent Distillation Units', 'Engine Test Cells', 'Fire Brigade Tenders'],
    features: [
      'Air induction air vents with protective mesh screen',
      'Heavy rubber knuckle guard and balanced carry handle',
      'Compatible with Protein, Fluoroprotein, and AFFF foam concentrates',
      'Lightweight construction prevents firefighter fatigue during prolonged incidents'
    ],
    isFeatured: false,
    inStock: true,
    leadTime: 'Immediate Dispatch'
  },
  {
    id: 'air-release-valve-fire',
    name: 'Kinetic High-Pressure Air Release Valve for Fire Mains',
    modelNumber: 'SF-ARV-50-PN16',
    category: 'Hydrants & Valves',
    categorySlug: 'hydrants',
    image: '/assets/aistudio/air-realease-valve_ecfafa02.webp',
    shortDesc: 'Automatic kinetic air release valve that vents accumulated air pockets and protects fire pipelines from water hammer.',
    description: 'Installed at the highest points and pipe summits of fire hydrant networks and sprinkler loops, the Shivam Fire Kinetic Air Release Valve automatically vents trapped air during pipeline charging and allows air intake during draining to prevent vacuum collapse. Built with a vulcanized rubber float mechanism and stainless steel internal trim.',
    standard: 'IS: 14845 / AWWA C512',
    certifications: ['ISO 9001:2015 Approved', 'CE Certified'],
    specs: {
      'Body Material': 'Ductile Iron / Cast Iron FG 260 with Epoxy Lining',
      'Inlet Connection': '25mm, 40mm, 50mm Flanged / BSP Screwed',
      'Internal Float': 'Stainless Steel SS304 / High Density Synthetic Rubber',
      'Working Pressure': '16 bar (PN 16) / Optional PN 25',
      'Test Pressure': '24 bar (Hydrostatic)',
      'Float Sealing Seat': 'Nitrile Rubber / EPDM',
      'Coating': 'Fusion Bonded Epoxy (FBE) 250 microns inside & out'
    },
    applications: ['Fire Hydrant Ring Mains', 'Automatic Sprinkler Riser Columns', 'Underground Industrial Water Loops', 'Pumping Stations'],
    features: [
      'Prevents catastrophic water hammer shocks caused by compressed air pockets',
      'Vents massive air volumes during initial system pressurization',
      'Zero leakage at low operating pressures (0.2 bar seating threshold)',
      'Compact monobloc body with anti-tamper hex bolts'
    ],
    isFeatured: false,
    inStock: true,
    leadTime: 'Immediate Dispatch'
  },
  {
    id: 'fire-extinguisher-suite',
    name: 'Certified Fire Extinguisher Suite (ABC Powder, CO2, Foam, Water)',
    modelNumber: 'SF-EXT-SUITE-IS',
    category: 'Fire Extinguishers',
    categorySlug: 'extinguishers',
    image: '/assets/aistudio/hero-product-2.png',
    shortDesc: 'Complete range of ISI marked portable and trolley fire extinguishers for Class A, B, C, and Electrical hazard protection.',
    description: 'Shivam Fire manufactures and distributes a comprehensive portfolio of high-efficiency fire extinguishers conforming strictly to IS:15683 and IS:16018. Available in ABC Dry Chemical Powder (MAP based), Carbon Dioxide (CO2) for electrical panels, Mechanical Foam (AFFF) for flammable liquids, and Clean Agent gas for computer server rooms. Each unit is precision leak-tested with helium spectrometry and fitted with EPDM discharge hoses and brass chrome-plated valves.',
    standard: 'IS: 15683 / IS: 16018 / EN 3',
    certifications: ['ISI Marked', 'BIS Approved', 'CE Certified'],
    specs: {
      'Available Types': 'ABC Dry Powder (2kg, 4kg, 6kg, 9kg) | CO2 (2kg, 4.5kg) | Foam (6L, 9L) | Water (9L)',
      'Body Shell': 'Deep drawn cold rolled steel (IS:513) / Seamless manganese steel for CO2',
      'Discharge Valve': 'Forged brass chrome-plated squeeze-grip valve with safety pin',
      'Internal Coating': 'Corrosion resistant thermoplastic powder coating',
      'Pressure Gauge': 'Diaphragm bourdon pressure gauge with green/red zones',
      'Propellant': 'High purity dry Nitrogen gas (N2) at 15 bar',
      'Extinguishing Media': 'Siliconized Mono Ammonium Phosphate 50% - 90% (UL Listed media)'
    },
    applications: ['Commercial Offices & IT Parks', 'Manufacturing Facilities & Workshops', 'Electrical Substations & Data Centers', 'Residential Apartments', 'Vehicles & Transport Fleets'],
    features: [
      'Comprehensive fire rating class coverage (Class A, B, C, and Electrical)',
      'UV resistant external pure polyester powder paint finish',
      'Wall mounting bracket and tamper-evident pull tie included',
      'Five-year manufacturer warranty with certified hydro-test stamp'
    ],
    isFeatured: true,
    inStock: true,
    leadTime: 'Immediate Dispatch'
  },
  {
    id: 'fire-alarm-detection-system',
    name: 'Intelligent Addressable Fire Alarm Control & Detection Panel',
    modelNumber: 'SF-FAP-4L-ADDR',
    category: 'Fire Alarms & Detection',
    categorySlug: 'alarms',
    image: '/assets/aistudio/hero-alarm-panel-final.png',
    shortDesc: 'Multi-loop intelligent addressable fire detection panel with optical smoke detectors, thermal heat sensors, and manual call points.',
    description: 'The Shivam Fire Addressable Fire Alarm Control System delivers pinpoint early warning protection against combustion and smoldering fires. Capable of supervising hundreds of addressable field devices including optical smoke sensors, rate-of-rise heat detectors, multi-criteria sensors, addressable sounder beacons, and manual break-glass call points. Equipped with a backlit LCD screen, event history memory, and automatic BMS integration relays.',
    standard: 'IS: 2189 / EN 54-2 / UL 864',
    certifications: ['CE Certified', 'UL Listed Sensors', 'ERTL Tested'],
    specs: {
      'Loop Capacity': '1 to 4 Loops expandable (Up to 254 devices per loop)',
      'Power Supply': '230V AC ± 10% 50Hz with 24V DC battery backup charger',
      'Display': '160-Character back-lit graphical LCD display with LED status lights',
      'Sensor Compatibility': 'Photoelectric Smoke, Thermal Heat, Multi-Sensor, Beam Detectors',
      'Output Relays': 'Fire Alarm Relay, Fault Relay, Programmable Auxiliary Relay (1A 30V DC)',
      'Networking': 'RS485 Modbus / Ethernet IP for Building Management System (BMS)',
      'Cabinet': '1.2mm powder coated steel lockable enclosure with viewing window'
    },
    applications: ['Multi-Storey Hotels & Corporate HQs', 'Hospitals & Medical Centers', 'Pharmaceutical Clean Rooms', 'Data Centers & Server Rooms', 'Shopping Complexes'],
    features: [
      'Pinpoint location identification showing floor, room, and sensor ID',
      'Drift compensation algorithm prevents false alarms from ambient dust',
      'Built-in 24-hour battery backup with automatic battery health test',
      'One-man walk-test mode for rapid routine fire safety audits'
    ],
    isFeatured: true,
    inStock: true,
    leadTime: '2-3 Days'
  },
  {
    id: 'automatic-fire-sprinkler',
    name: 'Automatic Glass Bulb Fire Sprinkler Head (68°C Standard Response)',
    modelNumber: 'SF-SPR-68-PD',
    category: 'Sprinkler Systems',
    categorySlug: 'sprinklers',
    image: '/assets/aistudio/automatic-sprinkler_75910747.jpg',
    shortDesc: 'High-sensitivity 5mm thermo-sensitive glass bulb sprinkler for commercial wet pipe fire suppression systems.',
    description: 'Shivam Fire Automatic Fire Sprinklers operate automatically when ambient temperatures rise to the rated thermal rating, releasing pressurized water directly over the seat of the fire. The precision-engineered bronze frame houses a hermetically sealed Job® glass bulb containing a special temperature-expanding liquid that ruptures at 68°C (155°F) to activate the deflector.',
    standard: 'IS: 9972 / UL 199 / FM 2000',
    certifications: ['ISI Marked', 'UL Listed', 'FM Approved', 'CE Certified'],
    specs: {
      'Orientation Options': 'Pendent, Upright, and Horizontal Sidewall',
      'Thread Connection': '15mm (1/2" NPT / BSPT)',
      'Nominal K-Factor': 'K=80 (5.6 US GPM/psi^0.5)',
      'Thermal Release Rating': '68°C / 155°F (Red Bulb) - Other ratings available on request',
      'Frame Material': 'High tensile forged brass / Die-cast bronze',
      'Deflector': 'Copper / Brass precision toothed deflector',
      'Maximum Working Pressure': '12 bar (175 PSI)',
      'Hydrostatic Test Pressure': '34 bar (500 PSI)'
    },
    applications: ['Commercial Offices & Mall Arcades', 'Hotel Bedrooms & Corridors', 'Industrial Warehouses & Distribution Hubs', 'Underground Parking Levels'],
    features: [
      'German-made thermo-responsive glass bulb ensures split-second response',
      'Teflon-coated Belleville spring washer provides leak-proof seal until actuation',
      'Chrome plated, natural brass, or polyester coated decorative finish',
      'Meets strict NFPA 13 and NBC standards for fire suppression density'
    ],
    isFeatured: false,
    inStock: true,
    leadTime: 'Immediate Dispatch'
  },
  {
    id: 'safety-ppe-kit',
    name: 'Industrial Fire & Rescue Personal Protective Equipment (PPE) Kit',
    modelNumber: 'SF-PPE-KIT-PRO',
    category: 'Safety Gear & PPE',
    categorySlug: 'ppe',
    image: '/assets/aistudio/safety-products_72cec30c.jpg',
    shortDesc: 'Comprehensive safety suite including EN-certified fire safety helmet, heat-resistant gloves, steel toe safety boots, and hi-vis jacket.',
    description: 'Shivam Fire industrial safety kits ensure personnel protection during fire emergencies, hazardous industrial maintenance, and plant safety patrols. Includes an impact-absorbing industrial safety helmet with ratchet adjustment, Kevlar reinforced thermal safety gloves, high-traction steel-toe puncture-resistant boots, heavy-duty anti-fog safety goggles, and high-visibility reflective vests conforming to international occupational safety standards.',
    standard: 'EN 397 / EN 388 / EN ISO 20345 / IS: 2925',
    certifications: ['CE Certified', 'ISI Marked Safety Footwear'],
    specs: {
      'Safety Helmet': 'High Density Polyethylene (HDPE) with 6-point textile cradle and chin strap',
      'Thermal Gloves': 'Aramid/Kevlar blend with split-leather reinforcement (Heat resistance up to 250°C)',
      'Safety Boots': 'Water-resistant full grain leather with 200J steel toe cap and puncture-proof steel midsole',
      'Hi-Vis Vest': '120 GSM breathable fluorescent polyester with 3M Scotchlite reflective bands',
      'Eye Protection': 'Polycarbonate impact resistant panoramic safety goggles with indirect vents'
    },
    applications: ['Factory Fire Safety Brigades', 'Chemical Manufacturing Units', 'Construction Sites', 'Refinery Turnarounds', 'Warehouse Material Handling'],
    features: [
      'Ergonomic all-day comfort design tested for harsh industrial environments',
      'Oil, acid, and chemical splash resistant safety footwear outsole',
      'UV resistant safety helmet with accessory slots for ear muffs and face shield',
      'Supplied in heavy-duty branded Shivam Fire equipment kit bag'
    ],
    isFeatured: false,
    inStock: true,
    leadTime: 'Immediate Dispatch'
  }
];

export const COMPANY_INFO = {
  name: 'Shivam Fire',
  tagline: 'Precision Fire Engineering & Protection Systems',
  phone: '+91 90990 92709',
  altPhone: '+91 88668 00011',
  emergencyHelpline: '+91 90990 92709 (24x7 Support)',
  email: 'shivammarketting7@gmail.com',
  salesEmail: 'shivammarketting7@gmail.com',
  address: 'Kim Plaza, 5, Raiya Rd, Mangal Park, Nagrik Bank Society, Nehru Nagar, Rajkot, Gujarat 360007, India',
  website: 'https://shivamfire.in',
  gstin: '24AAECS9821M1ZX',
  certifications: [
    'ISO 9001:2015 Quality Management Certified',
    'Bureau of Indian Standards (BIS) Approved',
    'ISI Marked Products (IS:5290, IS:903, IS:884, IS:15683)',
    'CE Conformity for European Export Standards',
    'National Building Code (NBC) 2016 Compliant'
  ],
  stats: [
    { label: 'Years of Excellence', value: '25+' },
    { label: 'Installed Installations', value: '18,500+' },
    { label: 'Certified Safety Lines', value: '60+' },
    { label: 'Hydrostatic Pressure Test', value: '21+ Bar' },
  ]
};
