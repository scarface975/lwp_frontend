export const CLIENTS = [
  { name: "Reliance Industries Limited", logo: "/assets/clients/client_a_1.png" },
  { name: "RBIH", logo: "/assets/clients/client_a_2.png" },
  { name: "Reserve Bank of India", logo: "/assets/clients/client_a_3.png" },
  { name: "Government of Tamil Nadu", logo: "/assets/clients/client_a_4.png" },
  { name: "AP State Government", logo: "/assets/clients/client_a_5.png" },
  { name: "ISRO", logo: "/assets/clients/client_a_6.png" },
  { name: "Government of India", logo: "/assets/clients/client_b_1.png" },
  { name: "NPCI", logo: "/assets/clients/client_b_2.png" },
  { name: "Bengaluru International Airport", logo: "/assets/clients/client_b_3.png" },
  { name: "Government of Karnataka", logo: "/assets/clients/client_b_4.png" },
] as const;

export const BRANDS = [
  {
    slug: "iksha",
    name: "Iksha",
    accentVar: "var(--iksha)",
    title: "Technology & Immersive Productions",
    lines: ["Technology.", "Production.", "Immersive Experiences."],
    description:
      "Production technology, live streaming, immersive installations and visual storytelling for audiences of ten or ten thousand.",
    image: "/assets/brands/iksha.jpg",
    externalUrl: "https://iksha-frontend.netlify.app/",
    capabilities: [
      "Show control & broadcast",
      "Projection mapping",
      "LED & video engineering",
      "Multi-camera live streaming",
      "Interactive installations",
      "Immersive sound design",
    ],
  },
  {
    slug: "mineha",
    name: "Mineha",
    accentVar: "var(--mineha)",
    title: "Luxury Celebrations",
    lines: ["Luxury Weddings.", "Private Celebrations."],
    description:
      "Weddings, private celebrations and bespoke premium experiences, produced with the discretion and precision of a hospitality atelier.",
    image: "/assets/brands/mineha.jpg",
    capabilities: [
      "Destination weddings",
      "Bespoke set & floral design",
      "Guest journey & hospitality",
      "Private concerts",
      "Anniversaries & milestones",
      "Discreet VIP handling",
    ],
  },
  {
    slug: "kalanation",
    name: "Kalanation",
    accentVar: "var(--kalanation)",
    title: "Arts & Cultural Experiences",
    lines: ["Arts.", "Culture.", "National Festivals."],
    description:
      "Festivals, artist showcases and cultural productions that carry India's classical and contemporary arts to national stages.",
    image: "/assets/brands/kalanation.jpg",
    externalUrl: "https://kalanation-frontend.netlify.app/",
    capabilities: [
      "National festivals",
      "Classical arts showcases",
      "Artist curation",
      "Heritage site productions",
      "Touring productions",
      "Cultural diplomacy events",
    ],
  },
] as const;

export const EXPERTISE = [
  {
    slug: "government-events",
    title: "Government Events",
    image: "/assets/services/government.jpeg",
    summary:
      "State summits, inaugurations and national programmes delivered under protocol, security and timeline constraints.",
  },
  {
    slug: "corporate-shows",
    title: "Corporate Shows",
    image: "/assets/services/corporate.jpeg",
    summary:
      "Annual days, product launches, town halls and leadership summits with broadcast-grade production values.",
  },
  {
    slug: "concerts",
    title: "Concerts",
    image: "/assets/services/concert.jpg",
    summary:
      "Ticketed concerts and musical productions — staging, rigging, sound, artist logistics and crowd design.",
  },
  {
    slug: "public-celebrations",
    title: "Public Celebrations",
    image: "/assets/services/festival.jpg",
    summary:
      "City-scale festivals and civic celebrations built for tens of thousands of people and zero margin for error.",
  },
  {
    slug: "artist-management",
    title: "Artist Management",
    image: "/assets/services/artist.jpeg",
    summary:
      "Representation, booking and tour management for classical, indie and mainstream performing artists.",
  },
  {
    slug: "brand-experiences",
    title: "Brand Experiences",
    image: "/assets/services/brand.jpg",
    summary:
      "Activations, pavilions and experience design that translate brand strategy into a physical space.",
  },
] as const;

export const PROJECTS = [
  {
    slug: "npci",
    client: "NPCI",
    name: "Fintech Day 2024",
    image: "/assets/projects/npci/hero.webp",
    gallery: [
      "/assets/projects/npci/gallery-1.webp",
      "/assets/projects/npci/gallery-2.webp",
      "/assets/projects/npci/gallery-3.webp",
      "/assets/projects/npci/gallery-4.webp",
      "/assets/projects/npci/gallery-5.webp",
    ],
    summary:
      "Fintech Day 2024 for NPCI — a leadership conference on responsible credit, produced end to end from staging to show control.",
    category: "Corporate",
  },
  {
    slug: "bial",
    client: "BIAL",
    name: "BIAL Experience",
    image: "/assets/projects/bial/hero.webp",
    gallery: [
      "/assets/projects/bial/gallery-1.webp",
      "/assets/projects/bial/gallery-2.webp",
      "/assets/projects/bial/gallery-3.webp",
      "/assets/projects/bial/gallery-4.webp",
      "/assets/projects/bial/gallery-5.webp",
    ],
    summary:
      "An immersive outdoor experience produced for Bangalore International Airport, blending live conversation with an open-air, landscaped setting.",
    category: "Government",
  },
  {
    slug: "rajadhiraaj",
    client: "Dhanraj Nathwani & LWP",
    name: "Rajadhiraaj Yatra: Krishna Leela",
    image: "/assets/projects/rajadhiraaj/hero.jpg",
    gallery: [
      "/assets/projects/rajadhiraaj/gallery-1.webp",
      "/assets/projects/rajadhiraaj/gallery-2.webp",
      "/assets/projects/rajadhiraaj/gallery-3.webp",
      "/assets/projects/rajadhiraaj/gallery-4.webp",
    ],
    galleryUrl: "https://pixeva.in/gallery/rajadhiraj-yatra-9hei2",
    summary:
      "The world's first mega musical on Shri Krishna — a spectacular blend of music, dance, drama and devotion produced on a grand theatrical stage.",
    category: "Culture",
  },
] as const;

export const ARCHIVE_PHOTOS = [
  {
    id: "npci-hero",
    image: "/assets/projects/npci/hero.webp",
    title: "NPCI Fintech Day 2024 — Main Stage",
    client: "NPCI",
    category: "Corporate",
  },
  {
    id: "npci-keynote",
    image: "/assets/projects/npci/gallery-1.webp",
    title: "NPCI Leadership Keynote Session",
    client: "NPCI",
    category: "Corporate",
  },
  {
    id: "bial-hero",
    image: "/assets/projects/bial/hero.webp",
    title: "BIAL Open-Air Pavilion & Experience",
    client: "BIAL",
    category: "Government",
  },
  {
    id: "rajadhiraaj-hero",
    image: "/assets/projects/rajadhiraaj/hero.jpg",
    title: "Rajadhiraaj Yatra: Mega Musical Stage",
    client: "Rajadhiraaj Yatra",
    category: "Culture",
  },
  {
    id: "rajadhiraaj-1",
    image: "/assets/projects/rajadhiraaj/gallery-1.webp",
    title: "Rajadhiraaj Yatra — Musical Scene",
    client: "Rajadhiraaj Yatra",
    category: "Culture",
  },
  {
    id: "rajadhiraaj-2",
    image: "/assets/projects/rajadhiraaj/gallery-2.webp",
    title: "Rajadhiraaj Yatra — Stage Performance",
    client: "Rajadhiraaj Yatra",
    category: "Culture",
  },
  {
    id: "rajadhiraaj-3",
    image: "/assets/projects/rajadhiraaj/gallery-3.webp",
    title: "Rajadhiraaj Yatra — Grand Finale",
    client: "Rajadhiraaj Yatra",
    category: "Culture",
  },
  {
    id: "rajadhiraaj-4",
    image: "/assets/projects/rajadhiraaj/gallery-4.webp",
    title: "Rajadhiraaj Yatra — Devotional Production",
    client: "Rajadhiraaj Yatra",
    category: "Culture",
  },
] as const;

export const PROCESS = [
  { step: "Discover", copy: "We learn the mandate, the audience and the constraints before a single idea is drawn." },
  { step: "Planning", copy: "Creative direction, technical design, budgets and permissions consolidated into one plan." },
  { step: "Production", copy: "Fabrication, engineering, artist contracting and rehearsal schedules run in parallel." },
  { step: "Execution", copy: "One accountable production team on ground, with redundancy built into every critical system." },
  { step: "Experience", copy: "The audience remembers the moment. We measure, document and hand over the record." },
] as const;

export const TESTIMONIALS = [
  {
    quote:
      "LWP handled a national-scale ceremony inside a working airport. Their planning was so complete that on show day there was nothing left to decide.",
    name: "Head of Corporate Communications",
    org: "Bangalore International Airport",
  },
  {
    quote:
      "Very few production houses in India can hold a government protocol brief and a creative brief at the same time. LWP does both without drama.",
    name: "Joint Secretary, Cultural Affairs",
    org: "Government of Karnataka",
  },
] as const;

export const NAV = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/expertise", label: "Our Expertise" },
  { to: "/brands", label: "Our Brands" },
  { to: "/portfolio", label: "Portfolio" },
  { to: "/events", label: "Events" },
  { to: "/contact", label: "Contact" },
] as const;

export const CONTACT = {
  email: "studio@lwplive.in",
  phone: "+91 94490 51999",
  phoneTel: "tel:+919449051999",
  address: [
    "Pavanaja Arcade, 22, 4th Block",
    "Kumara Park West, Seshadripuram",
    "Bengaluru, Karnataka – 560020",
  ],
  hours: "Monday – Saturday: 10:30 AM – 7:30 PM",
  hoursClosed: "Sunday – Closed",
  mapEmbed:
    "https://www.google.com/maps?q=Laughing+Water+Productions+Kumara+Park+West+Seshadripuram+Bengaluru+560020&output=embed",
} as const;

export const SOCIALS = [
  { label: "Facebook", href: "https://www.facebook.com/lwp.live" },
  { label: "Instagram", href: "https://www.instagram.com/laughingwaterproductions.in" },
  { label: "YouTube", href: "https://www.youtube.com/@laughingwaterproduction-1" },
  { label: "X (Twitter)", href: "https://x.com/WaterLaugh74936" },
] as const;

export const MISSION_VISION = [
  {
    title: "Our Mission",
    copy: "To innovate, visualize, and translate ideas into seamless execution through expertise and discipline. We strive to exceed expectations and create moments that matter for every client.",
  },
  {
    title: "Our Vision",
    copy: "To set the global standard in trusted event experiences. We envision a world where every event is a testament to creativity, precision, and human connection.",
  },
] as const;

export const WHY_US = [
  {
    title: "Expert Team",
    copy: "Our team brings together 60+ years of collective experience, combining diverse expertise with industry insights to deliver exceptional results.",
  },
  {
    title: "Pan-India Reach",
    copy: "With successful events across 26+ cities, our network and infrastructure ensure seamless execution nationwide.",
  },
  {
    title: "Comprehensive Solutions",
    copy: "From concept to execution, we offer end-to-end services including event management, logistics, video production and branding.",
  },
  {
    title: "Quality Commitment",
    copy: "We maintain the highest standards of professionalism and attention to detail in every project we undertake.",
  },
] as const;

export const FOUNDER = {
  name: "Mr. Sunil Kumar Ramachandra",
  role: "Founder & Visionary",
  photo: "/assets/about/founder.png",
  bio: [
    "With a journey that began at the age of 18 as a passionate intern, Mr. Sunil Kumar Ramachandra has carved an inspiring path in the events industry.",
    "Rising through the ranks to become a visionary founder, he established Laughing Water Productions as a dynamic company housing multiple groundbreaking ventures. Recently, he expanded his vision globally by founding Laughing Water Entertainment in the United Kingdom.",
    "Today, he stands not only as a stalwart of the industry but also as a visionary thinker, imaginative creator and mentor to countless aspiring event professionals.",
  ],
} as const;

export const TEAM = [
  { name: "Mrs. Shruthi Sunagar", role: "Leadership", photo: "/assets/team/shruthi-sunagar.webp" },
  { name: "Mr. Rohit Kumar", role: "Leadership", photo: "/assets/team/rohit-kumar.webp" },
  { name: "Mr. Hale Gowda", role: "Mentor", photo: "/assets/team/hale-gowda.webp" },
  { name: "Mr. P B Gowda", role: "Mentor", photo: "/assets/team/pb-gowda.webp" },
  { name: "Mr. Akshay Kumar", role: "Team Lead", photo: "/assets/team/akshay-kumar.webp" },
  { name: "Ms. Jeevita Jayaprakash", role: "Team Lead", photo: "/assets/team/jeevita-jayaprakash.webp" },
  { name: "Mr. Suhas Patel", role: "Team Lead", photo: "/assets/team/suhas-patel.webp" },
  { name: "Ms. Yashaswini", role: "Team Lead", photo: "/assets/team/yashaswini.webp" },
] as const;

export const UPCOMING_EVENTS = [] as const;

export const PAST_EVENTS = [
  {
    name: "Rajadhiraaj Yatra: Krishna Leela Aapke Dwar",
    tagline: "The World's First Mega Musical on Shri Krishna",
    tags: ["Musical Play", "Hindi"],
    date: "March 2026",
    city: "Bengaluru",
    venue: "Prestige Centre for Performing Arts",
    galleryUrl: "https://pixeva.in/gallery/rajadhiraj-yatra-9hei2",
    summary:
      "Experience the divine saga of Lord Krishna like never before in this spectacular mega musical production. A breathtaking blend of music, dance, drama and devotion that will leave you spellbound.",
  },
  {
    name: "Rajadhiraaj Yatra: Krishna Leela Aapke Dwar",
    tagline: "The World's First Mega Musical on Shri Krishna",
    tags: ["Musical Play", "Hindi"],
    date: "March 2026",
    city: "Chennai",
    venue: "Chennai",
    galleryUrl: "https://pixeva.in/gallery/rajadhiraaj-yatra-chennai-lycm7",
    summary:
      "Experience the divine saga of Lord Krishna like never before in this spectacular mega musical production. A breathtaking blend of music, dance, drama and devotion that will leave you spellbound.",
  },
] as const;
