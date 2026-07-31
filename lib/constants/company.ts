export const ESTABLISHED_YEAR = 2005;

export const COMPANY = {
  name: "QuestSide Real Estate",
  legalEntity: "Quest Side Real Estate L.L.C",
  tagline: "Your Property, Our Priority.",
  established: ESTABLISHED_YEAR,

  regulatory: {
    trade_license: "567302",
    rera_orn: "300",
    dcc_number: "95794",
    parent_rera_orn: "300",
  },

  site_alternate_names: [
    "Quest Side Real Estate",
    "Questside Real Estate Abu Dhabi",
    "Qube One (Questside Real Estate)",
    "Valorem Group Abu Dhabi",
  ],

  parentCompany: {
    name: "Valorem Real Estate",
    website: "https://valoremrealestate.ae",
    orn: "300",
  },

  location: {
    city: "Abu Dhabi",
    country: "United Arab Emirates",
    countryCode: "AE",
    region: "Abu Dhabi Emirate",
    address: "Saadiyat Island & Corniche HQ, Abu Dhabi, United Arab Emirates",
    coordinates: {
      latitude: 24.5247,
      longitude: 54.4334,
    },
  },

  targetMarkets: [
    { name: "Saadiyat Island", tag: "Waterfront Luxury Villas & Cultural District" },
    { name: "Yas Island", tag: "Entertainment & Luxury Residential" },
    { name: "Al Reem Island", tag: "High-Rise Urban Living & Financial Hub" },
    { name: "Al Raha Beach", tag: "Premium Coastal Villas & Apartments" },
    { name: "Corniche Abu Dhabi", tag: "Executive Towers & High-End Retail" },
  ],

  contact: {
    phone_primary: "+971 50 888 9477",
    phone_office: "+971 4 337 8040",
    emergency_hotline: "+971 50 888 9477",
    email: "info@valoremrealestate.ae",
    ccEmail: "info@valoremrealestate.ae",
    website: "https://questside.ae",
  },

  social_media: {
    facebook: "https://www.facebook.com/profile.php?id=61591903316980",
    instagram: "https://www.instagram.com/questsiderealestate/",
    linkedin: "https://www.linkedin.com/company/valoremrealestatebrokers/",
  },

  stats: {
    get years_experience() {
      return new Date().getFullYear() - ESTABLISHED_YEAR;
    },
    managed_properties: 500,
    client_satisfaction: "99.2%",
    average_roi: "8.4%",
    sla_response_time: "< 15 Mins",
  },

  founder: {
    name: "Baha Eldin Amir Mohamoud Mahgoub",
    title: "Managing Director & Chief Executive Officer",
    education: [
      "Bachelor in Business Management",
      "MBA in Business Management",
    ],
    experience: "20+ Years in UAE Real Estate Brokerage & Property Management",
    bio: "Managing Director Baha Eldin Amir Mohamoud Mahgoub leads QuestSide Real Estate with over two decades of senior executive authority in the United Arab Emirates property market. Grounding operations in transparency, landlord representation, and 24/7 SLA engineering rigor, he has spearheaded property portfolios across Abu Dhabi and Dubai.",
  },

  services: [
    {
      id: "landlord-representation",
      slug: "landlord-representation",
      title: "Landlord Representation & Advisory",
      shortDescription: "Institutional advocacy for property owners maximizing occupancy and yield.",
      fullDescription: "End-to-end representation for Abu Dhabi property owners. We manage lease negotiations, tenant vetting, legal Tawtheeq contracts, and rental yield optimization across Saadiyat and Yas Island.",
      icon: "ShieldCheck",
    },
    {
      id: "property-management",
      slug: "property-management",
      title: "24/7 SLA Property Management",
      shortDescription: "Under 15-minute emergency response dispatcher with full facility upkeep.",
      fullDescription: "Around-the-clock property management protecting structural and operational integrity. Guaranteed 15-minute dispatcher SLA, preventative maintenance schedules, and itemized ledger accounting.",
      icon: "Clock",
    },
    {
      id: "residential-brokerage",
      slug: "residential-brokerage",
      title: "Residential Sales & Leasing",
      shortDescription: "Exclusive waterfront villas, penthouses, and luxury townhouses.",
      fullDescription: "Curated sales and leasing portfolios across Saadiyat Lagoons, Noya Yas Island, Reem Hills, and Al Raha Beach. Direct developer access and off-plan allocation.",
      icon: "Home",
    },
    {
      id: "commercial-leasing",
      slug: "commercial-leasing",
      title: "Commercial & Office Leasing",
      shortDescription: "Prime office floors and retail assets in Abu Dhabi financial enclaves.",
      fullDescription: "Strategic corporate office acquisition and commercial retail leasing along Corniche Road and Al Reem Island financial towers.",
      icon: "Building2",
    },
    {
      id: "asset-valuation",
      slug: "asset-valuation",
      title: "Asset Valuation & Snagging Audits",
      shortDescription: "Comprehensive structural condition surveys and architectural audits.",
      fullDescription: "Detailed pre-handover architectural snagging, structural integrity audits, and official bank valuation reporting for high-net-worth investors.",
      icon: "FileSpreadsheet",
    },
    {
      id: "golden-visa-advisory",
      slug: "golden-visa-advisory",
      title: "Golden Visa & Investment Advisory",
      shortDescription: "10-year UAE Golden Visa structuring for real estate investors.",
      fullDescription: "Guaranteed advisory for real estate investments exceeding AED 2M. Complete legal assistance with DED, DMT, and immigration authorities.",
      icon: "Award",
    },
  ],

  assetLifecycle: [
    {
      stage: "PRESERVE",
      title: "Structural & Regulatory Preservation",
      description: "Preventative facility maintenance, Tawtheeq municipal registration, and instant 24/7 emergency dispatch protecting asset integrity.",
    },
    {
      stage: "ENHANCE",
      title: "Tenant Qualification & Renovation",
      description: "Rigorous tenant background vetting, rent collection automation, and strategic interior capital upgrades to maximize market positioning.",
    },
    {
      stage: "OPTIMISE",
      title: "Yield Maximisation & Portfolio Exit",
      description: "Triple-audit accounting, quarterly yield benchmarking, and targeted capital reallocation when asset valuation reaches peak multiples.",
    },
  ],
};
