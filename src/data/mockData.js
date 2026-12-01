// ============================================
// SV Dynamic Constro - Mock Data
// Centralized data source for all content
// REPLACE IMAGE URL HERE with your own high-res architectural photos
// ============================================

// Color Palette
export const COLORS = {
  charcoal: "#121417",
  gold: "#C99A4E",
  slate: "#2A2E35",
  offwhite: "#F8F7F4",
  primaryDeep: "#0F0F12",
  primaryLight: "#1F2126",
  accentGold: "#C99A4E",
  textPrimary: "#F8F7F4",
  textSecondary: "#8B8E94",
};

export const PROPERTY_IMAGES = [
  "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85",
  "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1400&q=85",
  "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=85",
  "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1400&q=85",
  "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1400&q=85",
  "https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=1400&q=85",
  "https://images.unsplash.com/photo-1600573472550-8090b5e0745e?auto=format&fit=crop&w=1400&q=85",
  "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1400&q=85",
  "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1400&q=85",
  "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=85",
];

// Navigation Links
export const NAV_LINKS = [
  { id: 1, label: "Home", href: "#home" },
  { id: 2, label: "Project Portal", href: "#projects" },
  { id: 3, label: "Plots", href: "#plots" },
  { id: 4, label: "Carousels/Gallery", href: "#gallery" },
  { id: 5, label: "About", href: "#about" },
  { id: 6, label: "Contact", href: "#contact" },
];

// Primary CTA
export const PRIMARY_CTA = {
  label: "Book a Site Visit",
  href: "#contact",
};

// Hero Carousel Data
export const HERO_CAROUSEL_DATA = [
  {
    id: 1,
    title: "The Crest Residence",
    subtitle: "Luxury Living Redefined",
    description: "An architectural masterpiece featuring contemporary design and premium finishes.",
    backgroundImage: PROPERTY_IMAGES[0],
    cta1: "Explore 45-Building Portal",
    cta2: "View Residential Plots",
  },
  {
    id: 2,
    title: "Skyline Gardens",
    subtitle: "Elevated Lifestyle",
    description: "Thoughtfully designed spaces that blend comfort with sophisticated engineering.",
    backgroundImage: PROPERTY_IMAGES[1],
    cta1: "Explore 45-Building Portal",
    cta2: "View Residential Plots",
  },
  {
    id: 3,
    title: "Riverfront Estates",
    subtitle: "Waterfront Excellence",
    description: "Premium residences offering breathtaking views and sustainable living.",
    backgroundImage: PROPERTY_IMAGES[2],
    cta1: "Explore 45-Building Portal",
    cta2: "View Residential Plots",
  },
  {
    id: 4,
    title: "Golden Gate Villas",
    subtitle: "Timeless Elegance",
    description: "Exclusive villas crafted with architectural precision and premium materials.",
    backgroundImage: PROPERTY_IMAGES[3],
    cta1: "Explore 45-Building Portal",
    cta2: "View Residential Plots",
  },
];

// Stats Data
export const STATS_DATA = [
  { id: 1, number: "45+", label: "House Buildings", subtitle: "Modern Residential Units" },
  { id: 2, number: "120+", label: "Residential Plots", subtitle: "Available for Sale" },
  { id: 3, number: "15+", label: "Years Excellence", subtitle: "In Construction" },
  { id: 4, number: "100%", label: "On-Time Delivery", subtitle: "Commitment to Quality" },
];

// Project Categories
export const PROJECT_CATEGORIES = [
  { id: 1, name: "All", filter: "all" },
  { id: 2, name: "Featured Homes (10)", filter: "houses" },
  { id: 3, name: "Residential Plots", filter: "plots" },
  { id: 4, name: "Ready to Move", filter: "ready" },
  { id: 5, name: "Under Construction", filter: "construction" },
];

// Sample House Buildings (representing 45 units)
export const HOUSE_BUILDINGS = [
  { id: 1, name: "The Crest Villa", block: "A", bedrooms: "4BHK", area: "2500 sq.ft.", status: "Under Construction", highlight: "Premium marble flooring, smart home integration" },
  { id: 2, name: "Skyline Tower", block: "B", bedrooms: "3BHK", area: "1800 sq.ft.", status: "Ready to Move", highlight: "Floor-to-ceiling windows, balcony views" },
  { id: 3, name: "Riverfront Residence", block: "C", bedrooms: "4BHK", area: "3200 sq.ft.", status: "Under Construction", highlight: "Private garden, river view orientation" },
  { id: 4, name: "Golden Gate Villa", block: "D", bedrooms: "Villa", area: "4500 sq.ft.", status: "Ready to Move", highlight: "Double-height ceilings, premium fittings" },
  { id: 5, name: "Meadow Heights", block: "E", bedrooms: "3BHK", area: "2200 sq.ft.", status: "Under Construction", highlight: "Open floor plan, designer kitchen" },
];

// Generate 45 house building entries
const generateHouseBuildings = () => {
  const names = [
    "The Crest Villa", "Skyline Tower", "Riverfront Residence", "Golden Gate Villa",
    "Meadow Heights", "Sunset Boulevard", "Park Avenue Residences", "Ocean Edge",
    "Azure Tower", "Emerald Court", "Sapphire Residency", "Diamond Heights",
    "Pearl Manor", "Ruby Tower", "Topaz Villa", "Amber Residence",
    "Ivy Court", "Hollywood Towers", "Beverly Hills", "Baker Street",
    "Wall Street Residence", "Madison Avenue", "Fifth Avenue", "Park Avenue",
    "Lincoln Tower", "Jefferson Villa", "Washington Residence", "Franklin Court",
    "Tower One", "Tower Two", "Tower Three", "Tower Four",
    "Tower Five", "Tower Six", "Tower Seven", "Tower Eight",
    "Tower Nine", "Tower Ten", "Skyline", "Heights", "Heights II",
    "Heights III", "Heights IV", "Heights V", "Heights VI",
    "Heights VII", "Heights VIII", "Heights IX", "Heights X",
  ];
  const blocks = ["A", "B", "C", "D", "E", "F", "G", "H"];
  const bedroomsOptions = ["3BHK", "4BHK", "Villa"];
  const statusOptions = ["Under Construction", "Ready to Move"];

  return names.map((name, index) => ({
    id: index + 1,
    name: name,
    block: blocks[index % blocks.length],
    bedrooms: bedroomsOptions[index % bedroomsOptions.length],
    area: `${1500 + ((index * 317) % 3001)} sq.ft.`,
    status: statusOptions[index % statusOptions.length],
    highlight: `Premium features including smart home technology, high-end fixtures, and architectural detailing`,
  }));
};

// Full 45 house buildings
export const ALL_HOUSE_BUILDINGS = [...HOUSE_BUILDINGS, ...generateHouseBuildings().slice(5)];

// Residential Plots Data
export const RESIDENTIAL_PLOTS = [
  { id: 1, plotId: "A-01", size: "1500 sq.ft.", bedrooms: "3BHK", price: "₹85 Lakhs", status: "Available", highlight: "Gated community, paved roads" },
  { id: 2, plotId: "A-02", size: "2000 sq.ft.", bedrooms: "4BHK", price: "₹1.2 Crore", status: "Available", highlight: "Corner plot, garden orientation" },
  { id: 3, plotId: "B-01", size: "1800 sq.ft.", bedrooms: "3BHK", price: "₹95 Lakhs", status: "Under Reservation", highlight: "Close to clubhouse" },
  { id: 4, plotId: "B-02", size: "2200 sq.ft.", bedrooms: "4BHK", price: "₹1.15 Crore", status: "Available", highlight: "Premium location, green views" },
  { id: 5, plotId: "C-01", size: "2500 sq.ft.", bedrooms: "Villa", price: "₹2.5 Crore", status: "Available", highlight: "Lake view, private entrance" },
];

// Generate more residential plots
const generateResidentialPlots = () => {
  const plotIds = ["A-03", "A-04", "A-05", "A-06", "A-07", "A-08", "A-09", "A-10",
    "B-03", "B-04", "B-05", "B-06", "B-07", "B-08", "B-09", "B-10",
    "C-02", "C-03", "C-04", "C-05", "C-06", "C-07", "C-08",
    "D-01", "D-02", "D-03", "D-04", "D-05", "E-01", "E-02", "E-03",
    "E-04", "E-05", "F-01", "F-02", "F-03", "G-01", "G-02", "H-01"];

  const sizes = ["1200-1800 sq.ft.", "1800-2500 sq.ft.", "2500-3500 sq.ft.", "3500+ sq.ft."];
  const bedroomOptions = ["3BHK", "4BHK", "Villa"];
  const statusOptions = ["Available", "Under Reservation", "Sold"];

  return plotIds.map((plotId, index) => ({
    id: index + 1 + RESIDENTIAL_PLOTS.length,
    plotId: plotId,
    size: sizes[index % sizes.length],
    bedrooms: bedroomOptions[index % bedroomOptions.length],
    price: `₹${50 + ((index * 47) % 451)} Lakhs`,
    status: statusOptions[index % statusOptions.length],
    highlight: `Plot in premium sector with infrastructure ready`,
  }));
};

// Full residential plots
export const ALL_RESIDENTIAL_PLOTS = [...RESIDENTIAL_PLOTS, ...generateResidentialPlots()];

// Project Cards Data (combined)
export const PROJECT_CARDS = [
  ...ALL_HOUSE_BUILDINGS.map(building => ({
    ...building,
    image: PROPERTY_IMAGES[(building.id - 1) % PROPERTY_IMAGES.length],
    type: "house",
    id: building.id,
  })),
  ...ALL_RESIDENTIAL_PLOTS.map(plot => ({
    ...plot,
    type: "plot",
    id: plot.id + 1000,
  })),
];

// Carousel 1: Featured Buildings & Construction Milestones
export const CAROUSEL_1_DATA = [
  {
    id: 1,
    title: "Foundation Laid",
    description: "Groundbreaking ceremony for Phase 1",
    image: "/placeholder-building-1.jpg", // REPLACE IMAGE URL HERE
    progress: 25,
  },
  {
    id: 2,
    title: "Structural Complete",
    description: "Topping out ceremony",
    image: "/placeholder-building-2.jpg", // REPLACE IMAGE URL HERE
    progress: 55,
  },
  {
    id: 3,
    title: "Interior Finishing",
    description: "Premium fittings installation",
    image: "/placeholder-building-3.jpg", // REPLACE IMAGE URL HERE
    progress: 75,
  },
  {
    id: 4,
    title: "Landscaping Done",
    description: "Green parks and gardens complete",
    image: "/placeholder-building-4.jpg", // REPLACE IMAGE URL HERE
    progress: 90,
  },
  {
    id: 5,
    title: "Quality Check",
    description: "Final inspection and handover",
    image: "/placeholder-building-5.jpg", // REPLACE IMAGE URL HERE
    progress: 100,
  },
];

// Carousel 2: Residential Plots & Infrastructure
export const CAROUSEL_2_DATA = [
  {
    id: 1,
    title: "Paved Roads",
    description: "All-weather connectivity throughout the township",
    image: "/placeholder-infra-1.jpg", // REPLACE IMAGE URL HERE
  },
  {
    id: 2,
    title: "Gated Security",
    description: "24/7 monitored security system",
    image: "/placeholder-infra-2.jpg", // REPLACE IMAGE URL HERE
  },
  {
    id: 3,
    title: "Green Parks",
    description: "Lush landscaped gardens and green spaces",
    image: "/placeholder-infra-3.jpg", // REPLACE IMAGE URL HERE
  },
  {
    id: 4,
    title: "Clubhouse",
    description: "Community center with amenities",
    image: "/placeholder-infra-4.jpg", // REPLACE IMAGE URL HERE
  },
  {
    id: 5,
    title: "Water Features",
    description: "Fountains and water bodies",
    image: "/placeholder-infra-5.jpg", // REPLACE IMAGE URL HERE
  },
];

// Carousel 3: Client Testimonials
export const TESTIMONIALS_DATA = [
  {
    id: 1,
    clientName: "Rahul & Priya Sharma",
    rating: 5,
    review: "SV Dynamic Constro delivered our dream home on time with exceptional quality. The attention to detail is outstanding.",
  },
  {
    id: 2,
    clientName: "The Patel Family",
    rating: 4.5,
    review: "Professional team, transparent process, and beautiful homes. Would definitely recommend to friends and family.",
  },
  {
    id: 3,
    clientName: "Amit Singh",
    rating: 5,
    review: "Best construction company in the city. They understood our requirements perfectly and delivered beyond expectations.",
  },
  {
    id: 4,
    clientName: "Sunita Rao",
    rating: 4,
    review: "High-quality construction and excellent customer service. The villa exceeds our expectations.",
  },
  {
    id: 5,
    clientName: "Vikram Malhotra",
    rating: 5,
    review: "From conceptualization to completion, the experience was smooth and hassle-free. Highly recommended!",
  },
];

// About Section Content
export const ABOUT_CONTENT = {
  title: "About SV Dynamic Constro",
  description: "SV Dynamic Constro is a premier real estate development company dedicated to creating architectural landmarks that redefine modern living. With over 15 years of excellence in the industry, we have established a reputation for delivering premium residential and commercial projects that embody quality, innovation, and sustainability.",
  vision: "Our vision is to create sustainable, livable spaces that blend architectural brilliance with environmental responsibility. We strive to set new benchmarks in construction quality and customer satisfaction.",
  mission: "Mission: To deliver exceptional real estate developments with utmost transparency, superior craftsmanship, and on-time delivery. We are committed to building lasting relationships with our clients through trust and excellence.",
  pillars: [
    {
      id: 1,
      title: "Architectural Excellence",
      description: "We partner with renowned architects and engineers to design spaces that are both functional and aesthetically stunning. Every project reflects meticulous attention to detail and superior design standards.",
    },
    {
      id: 2,
      title: "Sustainable Materials",
      description: "Environmental responsibility is at the core of our construction philosophy. We use eco-friendly materials and energy-efficient systems to minimize our carbon footprint while maximizing living comfort.",
    },
    {
      id: 3,
      title: "Transparency",
      description: "We believe in complete transparency with our clients. From project conception to delivery, we keep you informed at every step, ensuring no surprises and building trust through open communication.",
    },
    {
      id: 4,
      title: "On-Time Delivery",
      description: "Our proven project management methodologies ensure that all projects are delivered within the promised timelines, without compromising on quality or safety standards.",
    },
  ],
};

// Contact Section Data
export const CONTACT_DATA = {
  phone: "+91 98765 43210",
  email: "info@svdynamicconstrue.com",
  address: "SV Dynamic Constro\nPlot No. 15, Sector 18,\nGurugram, Haryana 122001",
  businessHours: "Monday - Saturday: 9:00 AM - 6:00 PM\nSunday: 10:00 AM - 4:00 PM",
};

// Form Inquiry Types
export const INQUIRY_TYPES = [
  { id: 1, label: "45-Building House Project" },
  { id: 2, label: "Residential Plot" },
  { id: 3, label: "Custom Construction" },
  { id: 4, label: "Schedule a Site Visit" },
];

// Footer Links
export const FOOTER_LINKS = [
  { id: 1, label: "Home", href: "#home" },
  { id: 2, label: "Project Portal", href: "#projects" },
  { id: 3, label: "Plots", href: "#plots" },
  { id: 4, label: "Gallery", href: "#gallery" },
  { id: 5, label: "About", href: "#about" },
  { id: 6, label: "Contact", href: "#contact" },
];

// Social Media Links
export const SOCIAL_LINKS = [
  { id: 1, label: "LinkedIn", href: "https://linkedin.com" },
  { id: 2, label: "Twitter", href: "https://twitter.com" },
  { id: 3, label: "Instagram", href: "https://instagram.com" },
  { id: 4, label: "Facebook", href: "https://facebook.com" },
];