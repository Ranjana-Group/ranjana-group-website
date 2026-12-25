/**
 * Page copy, ported verbatim from lib/features/[feature]/presentation/content/*.dart
 * and the page files. Do not add claims the business has not verified.
 */
import {
  Award,
  BadgeCheck,
  Briefcase,
  Building2,
  ClipboardCheck,
  Cog,
  Droplet,
  Droplets,
  Factory,
  Flame,
  FlaskConical,
  Funnel,
  Handshake,
  Leaf,
  ListChecks,
  LogIn,
  Microscope,
  Package,
  Pipette,
  Recycle,
  RefreshCcw,
  RefreshCw,
  SlidersHorizontal,
  Store,
  Trash2,
  Truck,
  Warehouse,
  type LucideIcon,
} from "lucide-react";

import { company } from "@/config/site";

export type FeatureItem = { icon: LucideIcon; title: string; body: string };
export type KeyFigure = { label: string; value: string | null };

/** Collection → blending, shared by Home and Manufacturing. */
const usedOilProcess: FeatureItem[] = [
  { icon: Truck, title: "Collection", body: "Sourcing used oil domestically from across India." },
  { icon: Droplet, title: "Dehydration", body: "Removing water content for efficient processing." },
  { icon: Flame, title: "Distillation", body: "Separating oil components to recover valuable base oil." },
  { icon: Funnel, title: "Filtration", body: "Removing suspended impurities." },
  { icon: FlaskConical, title: "Blending", body: "Formulating RRBO, lubricants and grease." },
];

export const homeContent = {
  introEyebrow: "Who We Are",
  introTitle: "Sustainable re-refining, engineered for industrial reliability",
  /** `*text*` marks bold runs (same convention as the Flutter source). */
  introParagraphs: [
    "Founded in 2020, *Ranjana Group of Industries Private Limited* is an Indian manufacturer driving circular resource efficiency in the industrial sector. We convert domestically sourced used oil into *Re-Refined Base Oil (RRBO)* and blend it in-house into *Lubricants and Grease* built for heavy-duty performance.",
    "By managing dehydration, filtration, distillation, re-refining, and final blending within our own facilities, we maintain rigorous quality assurance at every stage. Supported by *26+ dedicated specialists* and seasoned leadership, we focus on long-term client partnerships, consistent specifications, and continuous manufacturing excellence.",
  ],
  productsEyebrow: "Products",
  productsTitle: "Our products",
  productsIntro:
    "Re-Refined Base Oil (RRBO), lubricants and grease, manufactured in-house for industrial applications.",
  manufacturingQualityEyebrow: "Manufacturing & Quality",
  processTitle: "From used oil to refined product",
  processIntro:
    "We source used oil from across India and process it through our in-house manufacturing facilities using key processes such as dehydration, filtration, distillation, re-refining and blending.",
  processSteps: usedOilProcess,
  qualityEyebrow: "Quality",
  qualityTitle: "Quality Assured at Every Stage",
  qualityIntro:
    "Our in-house laboratory plays an important role in our manufacturing process. Through product testing and quality checks, we focus on maintaining consistency and delivering dependable RRBO, lubricants and grease for industrial applications.",
  qualityCards: [
    { icon: Microscope, title: "In-House Laboratory", body: "Dedicated laboratory facilities for product testing." },
    { icon: ClipboardCheck, title: "Quality Checks", body: "Monitoring product quality during manufacturing." },
    { icon: SlidersHorizontal, title: "Product Consistency", body: "Focus on consistent product characteristics." },
    { icon: Truck, title: "Reliable Supply", body: "Supplying industrial products to customers across India." },
  ] satisfies FeatureItem[],
  enquiryEyebrow: "Enquiry",
  enquiryTitle: "Request a Quote",
  enquiryIntro:
    "Send a general enquiry or request a quotation using the form, or reach our team directly.",
};

export type Leader = { name: string; role: string; bio: string; photo: string };

export const leadershipContent = {
  eyebrow: "Leadership & Management",
  title: "Leadership Driving Excellence",
  intro:
    "Ranjana Group of Industries Private Limited is guided by an experienced leadership team responsible for business strategy, technical operations, procurement, sales and manufacturing activities. Each leader plays an important role in ensuring smooth operations and the company's continued growth.",
  leaders: [
    {
      name: "Jaisingh Chavhan",
      photo: "/images/leaders/jaisingh-chavhan.webp",
      role: "Managing Director",
      bio: "Leads the overall organisation, business strategy, corporate vision, key decisions and long-term growth of Ranjana Group of Industries Private Limited.",
    },
    {
      name: "VijaySingh Chavhan",
      photo: "/images/leaders/vijaysingh-chavhan.webp",
      role: "Director – Technical & Operations",
      bio: "Oversees technical operations, manufacturing activities, production processes and plant operations to support efficient and consistent production.",
    },
    {
      name: "Vikramsingh Chavhan",
      photo: "/images/leaders/vikramsingh-chavhan.webp",
      role: "Director – Purchase & Sales",
      bio: "Manages procurement, purchasing, sales operations, supplier coordination and customer relationships to support business development.",
    },
  ] satisfies Leader[],
};

export const clientsContent = {
  eyebrow: "Major Clients",
  title: "Our clients",
  logos: [
    { name: "Bharat Petroleum", src: "/images/clients/bpcl.png" },
    { name: "Hindustan Petroleum", src: "/images/clients/hpcl.png" },
    { name: "IndianOil", src: "/images/clients/indianoil.png" },
  ],
  moreCount: "10+",
  moreLabel: "Others",
};

export const awardContent = {
  eyebrow: "Awards & Recognition",
  title: "A National Award Winner",
  awardName:
    "National Award for the Empowerment of Persons with Disabilities (Divyangjan) – 2022",
  description:
    "National Award for Sarvshrestha Divyangjan Ministry Of Social Justice and Empowerment Person With Disabilities Government Of India at the Hands of Honorable President of India Smt. Droupadi Murmu.",
  facts: [
    { label: "Awarded to", value: "Mr. Jaisingh Krushnaraoji Chavhan" },
    { label: "Organisation", value: "Ranjana Group of Industries Private Limited" },
    { label: "Presented by", value: "Smt. Droupadi Murmu, President of India" },
    { label: "Issued by", value: "Ministry of Social Justice and Empowerment, Government of India" },
    { label: "Date", value: "3 December 2022, New Delhi" },
  ],
  ceremonyImage: "/images/awards/award-ceremony.webp",
  ceremonyAlt:
    "The President of India, Smt. Droupadi Murmu, presenting the National Award 2022 to Mr. Jaisingh Krushnaraoji Chavhan",
  certificateImage: "/images/awards/award-certificate.webp",
  certificateAlt:
    "National Award for the Empowerment of Persons with Disabilities (Divyangjan) 2022 certificate",
  galleryTitle: "Ranjana Group of Industries Private Limited Award Gallery",
  /** [src, width, height] — intrinsic sizes keep the justified rows exact. */
  gallery: [
    ["/images/awards/award-gallery-1.webp", 1100, 720],
    ["/images/awards/award-gallery-2.webp", 937, 1033],
    ["/images/awards/award-gallery-3.webp", 1100, 740],
    ["/images/awards/award-gallery-4.webp", 1100, 741],
    ["/images/awards/award-gallery-5.webp", 956, 612],
    ["/images/awards/award-gallery-6.webp", 1100, 659],
    ["/images/awards/award-gallery-7.webp", 1067, 786],
    ["/images/awards/award-gallery-8.webp", 996, 713],
    ["/images/awards/award-gallery-9.webp", 1100, 656],
  ] as [string, number, number][],
};

export const aboutContent = {
  intro:
    "Ranjana Group of Industries Private Limited is engaged in used oil refining and in the manufacturing and selling of refined oil products.",
  aboutEyebrow: "About Ranjana",
  aboutTitle: "Building value through responsible recycling.",
  aboutParagraphs: [
    "Ranjana Group of Industries Private Limited was established in 2020 by Jaisingh K. Chavhan, Vijaysingh K. Chavhan and Vikramsingh Chavhan.",
    "The company focuses on processing domestically sourced used oil and manufacturing three product categories: Re-Refined Base Oil (RRBO), lubricants and grease. Its operations bring together oil recovery, processing and product manufacturing under one roof.",
  ],
  capabilities: [
    { number: "01", title: "Domestic sourcing", body: "Used oil sourced from across India." },
    { number: "02", title: "In-house capabilities", body: "Processing and manufacturing at the facility." },
  ],
  keyFacts: [
    { label: "Established", value: company.yearEstablished },
    { label: "Legal entity", value: company.legalEntityName },
    { label: "Headquarters", value: "Butibori, Nagpur, Maharashtra" },
    { label: "Markets", value: "Pan India" },
  ] satisfies KeyFigure[],
  /** Not yet supplied: the Vision & Mission and History sections stay hidden. */
  vision: null as string | null,
  mission: null as string | null,
  expertiseTitle: "Manufacturing Expertise",
  expertiseIntro: "The core activities behind our refined oil products.",
  expertise: [
    {
      icon: Droplets,
      title: "Product Manufacturing from RRBO (L, M, H)",
      body: "Manufacturing industrial, automotive, and specialty lubricants and greases engineered from Light, Medium, and Heavy RRBO grades.",
    },
    {
      icon: RefreshCw,
      title: "Used Oil Re-Refining",
      body: "Advanced distillation and purification of used oil into high-purity Re-Refined Base Oils (RRBO).",
    },
    {
      icon: Truck,
      title: "Pan-India Supply",
      body: "RRBO to producers, lubricant blenders, and grease manufacturers across India.\n\nLubricants, greases and specialty products to Industry & Automotive Sector.",
    },
  ] satisfies FeatureItem[],
};

export type FacilityArea = { icon: LucideIcon; label: string };

export const manufacturingContent = {
  bannerIntro:
    "Refinery, processing, equipment, infrastructure and storage behind Ranjana Group of Industries Private Limited refined oil products.",
  overviewTitle: "Refinery Overview",
  overviewBody:
    "At our MIDC Butibori, Nagpur facility, we transform used oil sourced pan-India into high-performance petroleum products. By housing recovery, advanced distillation, and blending operations under one roof, we maintain strict quality control across our entire lineup—including L, M, and H grades of Re-Refined Base Oil (RRBO), industrial and automotive lubricants, greases, and specialty formulations.",
  overviewFigures: [
    { label: "Plant location", value: "MIDC Butibori, Nagpur" },
    { label: "Processing capacity", value: null },
    { label: "Storage capacity", value: null },
    { label: "Site area", value: null },
  ] satisfies KeyFigure[],
  processTitle: "Processing capabilities",
  processIntro:
    "Used oil is processed through key stages such as dehydration, filtration, distillation, re-refining and blending.",
  processSteps: usedOilProcess,
  machineryTitle: "Machinery & Equipment",
  machineryIntro: "Equipment used across processing, testing and handling at our facility.",
  machineryGroups: [
    {
      icon: Cog,
      title: "Processing Equipment",
      body: "Advanced distillation and refining systems for converting used oil into pure RRBO and base stocks.",
    },
    {
      icon: Microscope,
      title: "Testing & Quality Control",
      body: "Precision laboratory instruments verifying raw feedstock quality and finished product specifications.",
    },
    {
      icon: Package,
      title: "Handling & Packaging",
      body: "Automated material handling, bulk filling, and dispatch systems for safe, timely delivery.",
    },
  ] satisfies FeatureItem[],
  infraTitle: "Production infrastructure",
  infraIntro: "An overview of the facilities behind our refined oil products.",
  facilityAreas: [
    { icon: Factory, label: "Refinery & processing plant" },
    { icon: Warehouse, label: "Storage area" },
    { icon: Microscope, label: "Laboratory" },
    { icon: Truck, label: "Packaging & dispatch" },
  ] satisfies FacilityArea[],
  storageTitle: "Storage facilities",
  storageBody:
    "Tank storage for incoming used oil and finished refined products, with drum handling for dispatch.",
  storageFigures: [
    { label: "Raw material storage", value: null },
    { label: "Finished product storage", value: null },
    { label: "Storage tanks", value: null },
    { label: "Dispatch capacity", value: null },
  ] satisfies KeyFigure[],
};

export const qualityContent = {
  intro:
    "How refined oil product quality is assured, tested and controlled — from incoming material to dispatch.",
  qaTitle: "Quality assurance",
  qaBody:
    "Our in-house laboratory at MIDC Butibori, Nagpur plays an important role in our manufacturing process. Through product testing and quality checks, we focus on maintaining consistency and delivering dependable RRBO, lubricants and grease for industrial applications.",
  labTitle: "Laboratory Testing",
  labIntro:
    "Dedicated in-house analytical facilities verifying quality and compliance at every stage of production.",
  labStages: [
    {
      icon: LogIn,
      title: "Incoming Feedstock Analysis",
      body: "Screening and grading used oil shipments for contaminants, moisture, and viscosity prior to processing.",
    },
    {
      icon: RefreshCcw,
      title: "In-Process Quality Checks",
      body: "Continuous parameter monitoring during distillation and blending to ensure batch consistency.",
    },
    {
      icon: BadgeCheck,
      title: "Finished Product Validation",
      body: "Comprehensive testing of RRBO (L, M, H), lubricants, and greases against strict industry specifications.",
    },
  ] satisfies FeatureItem[],
  qcTitle: "Quality Control",
  qcIntro: "Strict stage-gate verification governing every production batch prior to dispatch.",
  qcSteps: [
    { icon: Pipette, title: "Sampling", body: "Representative samples are systematically drawn from every production batch." },
    { icon: Microscope, title: "Testing", body: "Samples undergo laboratory analysis for viscosity, purity, and key performance parameters." },
    { icon: ListChecks, title: "Review", body: "Test results are audited against target grade specifications and compliance benchmarks." },
    { icon: Truck, title: "Release", body: "Only fully conforming batches receive Certificate of Analysis (COA) clearance for dispatch." },
  ] satisfies FeatureItem[],
  /** No verified certificates yet: the Certifications section stays hidden. */
  certifications: [] as { name: string }[],
};

export const sustainabilityContent = {
  intro: "Re-refining at our MIDC Butibori, Nagpur plant returns used oil to productive use instead of treating it as waste.",
  introTitle: "Transforming Used Oil into Sustainable Value",
  introBody:
    "We bridge environmental responsibility with industrial performance by converting used oil into specification-grade Re-Refined Base Oils (RRBO)—helping manufacturers lower their carbon footprint without compromising on quality.",
  pillarsTitle: "Our sustainability focus",
  pillars: [
    { icon: RefreshCw, title: "Used Oil Re-Refining", body: "Advancing circularity by transforming used oils into specification-grade base stocks and lubricants." },
    { icon: Recycle, title: "Resource Recovery", body: "Extending the lifecycle of petroleum resources through high-yield recovery and purification." },
    { icon: Trash2, title: "Waste Reduction", body: "Turning industrial waste streams into productive, reusable raw materials." },
    { icon: Leaf, title: "Environmental Responsibility", body: "Adhering to strict environmental standards across every stage of collection, refining, and dispatch." },
  ] satisfies FeatureItem[],
  impactTitle: "Our impact",
  impactIntro: "Impact figures will be published once verified data is available.",
  /** All null: the Impact section stays hidden. */
  impactFigures: [
    { label: "Used oil processed", value: null },
    { label: "Refined product recovered", value: null },
    { label: "Waste diverted", value: null },
    { label: "Reporting period", value: null },
  ] satisfies KeyFigure[],
  complianceTitle: "Environmental & Regulatory Compliance",
  complianceBody:
    "Our used oil collection, re-refining, and waste management operations are conducted in strict adherence to Central Pollution Control Board (CPCB) and Maharashtra Pollution Control Board (MPCB) guidelines, including Extended Producer Responsibility (EPR) and Hazardous Waste Management rules. Official authorizations, consent orders, and compliance documentation are maintained on file and available upon request for partner and audit verification.",
};

export const industriesContent = {
  intro: "Refined oil products for business customers across industrial sectors across India.",
  sectorsTitle: "Industrial sectors",
  sectorsIntro:
    "The industries supplied by Ranjana Group of Industries Private Limited will be listed here once confirmed.",
  /** Six sector slots, all pending confirmation. */
  sectors: Array.from({ length: 6 }, () => ({
    name: null as string | null,
    description: null as string | null,
  })),
  applicationsTitle: "Product applications",
  applicationsBody:
    "Each product page lists its applications, grades and technical specifications, so you can match a product to your use.",
  segmentsTitle: "Customer segments",
  segments: [
    { icon: Building2, title: "Domestic B2B buyers", body: "Businesses across India purchasing refined oil products." },
    { icon: Truck, title: "Bulk purchasers", body: "Buyers with bulk quantity and packaging requirements." },
  ] satisfies FeatureItem[],
};

export const partnerContent = {
  intro:
    "Build a reliable, sustainable supply chain with Ranjana Group of Industries Private Limited in MIDC Butibori, Nagpur. We collaborate with partners who share our commitment to quality, circularity, and industrial excellence.",
  models: [
    {
      icon: Store,
      title: "Distributors & Dealers",
      body: "Expand your regional portfolio with our Re-Refined Base Oils (RRBO), industrial and automotive lubricants, and greases.",
    },
    {
      icon: Truck,
      title: "Used Oil Suppliers",
      body: "Partner with us for compliant, environmentally responsible used oil collection and certified re-refining.",
    },
    {
      icon: Factory,
      title: "OEM & Bulk Buyers",
      body: "Secure consistent, high-volume supply contracts tailored to your industrial, automotive, and specialty fluid specifications.",
    },
  ] satisfies FeatureItem[],
};

export const careerContent = {
  intro:
    "Explore opportunities at Ranjana Group of Industries Private Limited in MIDC Butibori, Nagpur, and help us turn used oil into dependable base oil, lubricants and grease through responsible recycling and manufacturing.",
  areas: [
    { icon: Cog, title: "Manufacturing & Operations", body: "Plant operations, maintenance and production roles." },
    { icon: FlaskConical, title: "Quality & Laboratory", body: "Testing and quality control of refined oil products." },
    { icon: Handshake, title: "Sales & Business Development", body: "Building relationships with domestic and export buyers." },
    { icon: Briefcase, title: "Administration & Accounts", body: "Supporting functions that keep the business running." },
  ] satisfies FeatureItem[],
  noOpeningsText:
    "There are no open positions at the moment. You can still submit your profile for future opportunities.",
};

export const certificationIcon = Award;
