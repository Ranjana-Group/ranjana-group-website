/**
 * Site photography registry (ported from site_images.dart).
 * Static imports give next/image the intrinsic size (no layout shift) and a
 * blur placeholder. next/image serves responsive AVIF/WebP variants, so only
 * the largest source of each photo is imported.
 * Alt text describes what each photo actually shows.
 */
import type { StaticImageData } from "next/image";

import refineryColumns from "../../public/images/sample/refinery-columns.webp";
import storageTanks from "../../public/images/sample/storage-tanks.webp";
import usedDrums from "../../public/images/sample/used-drums-xwide.webp";
import laboratorySample from "../../public/images/sample/laboratory.webp";
import productionLine from "../../public/images/sample/production-line.webp";
import sustainabilityBanner from "../../public/images/about/sustainability-banner-lab-dec26.webp";
import baseOil from "../../public/images/products/base-oil.webp";
import lubricantOil from "../../public/images/products/lubricant-oil.webp";
import grease from "../../public/images/products/grease.webp";
import whoWeAre1 from "../../public/images/about/who-we-are-1-dec26b.webp";
import whoWeAre2 from "../../public/images/about/who-we-are-2-dec26.webp";
import whoWeAre3 from "../../public/images/about/who-we-are-3-dec26.webp";
import whoWeAre4 from "../../public/images/about/who-we-are-4-dec26.webp";
import heroLaboratory from "../../public/images/hero-laboratory.webp";
import heroPlant from "../../public/images/hero-plant.webp";
import bannerWide from "../../public/images/hero-banner-dec26d.webp";
import bannerMobile from "../../public/images/hero-banner-dec26d-mobile.webp";
import aboutBanner from "../../public/images/about/about-banner.webp";
import qualityBanner from "../../public/images/about/quality-banner.webp";
import refineryOverview from "../../public/images/about/refinery-overview-dec26.webp";
import storageFacilities from "../../public/images/about/storage-facilities-dec26.webp";
import infraRefinery from "../../public/images/about/infra-refinery-dec26.webp";
import infraStorage from "../../public/images/about/infra-storage-dec26b.webp";
import infraLaboratory from "../../public/images/about/infra-laboratory-dec26b.webp";
import infraDispatch from "../../public/images/about/infra-dispatch-dec26b.webp";
import productApplicationsLab from "../../public/images/about/product-applications-lab.webp";
import logo from "../../public/images/brand/logo.webp";

export type SiteImage = { src: StaticImageData; alt: string };

const img = (src: StaticImageData, alt: string): SiteImage => ({ src, alt });

export const images = {
  refinery: img(refineryColumns, "Refinery distillation columns against a blue sky"),
  storageTanks: img(storageTanks, "Large white industrial storage tanks"),
  partnerBanner: img(storageTanks, "Large white industrial storage tanks"),
  usedOilDrums: img(usedDrums, "Stacked used oil drums"),
  laboratory: img(laboratorySample, "Laboratory technician holding a test tube sample"),
  productionLine: img(productionLine, "Automated production line machinery in a factory"),
  sustainability: img(
    sustainabilityBanner,
    "Ranjana Group of Industries Private Limited oil testing laboratory with sample bottles and glassware",
  ),
  baseOil: img(baseOil, "Ranjana base oil samples in two glass beakers"),
  lubricants: img(lubricantOil, "Ranjana lubricant oil sample in a glass beaker"),
  grease: img(grease, "Ranjana grease samples in two tubs"),
  whoWeAre1: img(
    whoWeAre1,
    "Ranjana Group of Industries Private Limited plant yard with storage tanks and production sheds",
  ),
  whoWeAre2: img(
    whoWeAre2,
    "Processing plant with pumps, process piping and a blue storage vessel",
  ),
  whoWeAre3: img(
    whoWeAre3,
    "Ranjana Group of Industries Private Limited in-house laboratory with test equipment and oil samples",
  ),
  whoWeAre4: img(
    whoWeAre4,
    "Process piping and heat exchangers on the Ranjana Group of Industries Private Limited plant floor",
  ),
  laboratoryHero: img(
    heroLaboratory,
    "Technicians testing oil samples in a laboratory, with beakers of base oil and bowls of grease in front",
  ),
  plantHero: img(
    heroPlant,
    "Re-refining process equipment, piping and oil drums inside the Ranjana Group of Industries Private Limited plant",
  ),
  aboutBanner: img(
    aboutBanner,
    "Storage tanks and oil drums at the Ranjana Group of Industries Private Limited plant",
  ),
  qualityBanner: img(
    qualityBanner,
    "Technicians at work in the Ranjana Group of Industries Private Limited in-house laboratory",
  ),
  refineryPlantInterior: img(
    refineryOverview,
    "Inside the Ranjana Group of Industries Private Limited re-refining plant: distillation columns, pumps and process piping",
  ),
  refineryTankFarm: img(
    storageFacilities,
    "Storage tank farm with tall vertical tanks at the Ranjana Group of Industries Private Limited plant",
  ),
  productApplicationsLab: img(
    productApplicationsLab,
    "Technicians testing products in the Ranjana Group of Industries Private Limited laboratory",
  ),
  logo: img(logo, "Ranjana Group of Industries Private Limited logo"),
} as const;

/** Homepage banner (finished artwork with built-in text), 2400×1029 / mobile 1280 px. */
export const homeBanner = {
  wide: bannerWide,
  mobile: bannerMobile,
  alt: "India's leading manufacturer of Re-Refined Base Oil (RRBO), high-performance lubricants and grease: oil samples and grease in a re-refining plant",
};

/** Who We Are gallery order: top-left, bottom-left, top-right, bottom-right. */
export const whoWeAreGallery = [
  images.whoWeAre1,
  images.whoWeAre3,
  images.whoWeAre2,
  images.whoWeAre4,
];

/** Production infrastructure carousel (Manufacturing page). */
export const infrastructureGallery: SiteImage[] = [
  img(infraRefinery, "Refinery floor with filter presses, reactors and process piping"),
  img(infraStorage, "Storage tank farm at the Butibori plant"),
  img(infraLaboratory, "Laboratory bench with oil samples and testing glassware"),
  img(infraDispatch, "Truck at the dispatch bay beside the storage tanks"),
];
