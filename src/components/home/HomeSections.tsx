import { ArrowRight, Images, Trophy } from "lucide-react";
import Image, { getImageProps } from "next/image";
import Link from "next/link";

import { ArrowLink } from "@/components/common/ArrowLink";
import { ProcessSteps } from "@/components/common/ProcessSteps";
import { Section } from "@/components/common/Section";
import { SectionHeading } from "@/components/common/SectionHeading";
import { FramedImage, Split } from "@/components/common/Split";
import { ContactChannels } from "@/components/contact/ContactChannels";
import { EnquiryForm } from "@/components/enquiry/EnquiryForm";
import { ProductCard } from "@/components/products/ProductCard";
import { routes } from "@/config/routes";
import {
  awardContent,
  clientsContent,
  homeContent,
  leadershipContent,
} from "@/data/content";
import { homeBanner, images } from "@/data/images";
import { products } from "@/data/products";

import { AwardGallery } from "./AwardGallery";
import { WhoWeAreGallery } from "./WhoWeAreGallery";

/**
 * Homepage banner: finished artwork (text is part of the image), shown
 * full width at its own aspect ratio below the solid header. Phones get the
 * 1280 px version, wider screens the 2400 px one (art direction).
 */
export function HeroBanner() {
  const common = { alt: homeBanner.alt, sizes: "100vw", preload: true, fetchPriority: "high" as const };
  const { props: wide } = getImageProps({ ...common, src: homeBanner.wide });
  const {
    props: { srcSet: mobileSrcSet, ...mobile },
  } = getImageProps({ ...common, src: homeBanner.mobile });
  return (
    <section aria-label="Ranjana Group of Industries Private Limited highlights" className="bg-primary">
      <h1 className="sr-only">
        Ranjana Group of Industries Private Limited: re-refined base oil (RRBO), lubricant oil and grease manufacturer
      </h1>
      <picture>
        <source media="(min-width: 600px)" srcSet={wide.srcSet} sizes="100vw" />
        <source media="(max-width: 599px)" srcSet={mobileSrcSet} sizes="100vw" />
        {/* eslint-disable-next-line jsx-a11y/alt-text -- alt comes from getImageProps */}
        <img {...mobile} className="block h-auto w-full" style={{ aspectRatio: `${homeBanner.wide.width} / ${homeBanner.wide.height}` }} />
      </picture>
    </section>
  );
}

/** Renders `*bold*` runs from the content source. */
function withBold(text: string) {
  return text.split("*").map((part, i) =>
    i % 2 === 1 ? (
      <strong key={i} className="font-semibold text-ink">
        {part}
      </strong>
    ) : (
      part
    ),
  );
}

export function IntroSection() {
  return (
    <Section label="Company introduction">
      <Split
        start={
          <div>
            <SectionHeading eyebrow={homeContent.introEyebrow} title={homeContent.introTitle} />
            <div className="mt-4 max-w-[620px] space-y-4">
              {homeContent.introParagraphs.map((p, i) => (
                <p
                  key={i}
                  className={
                    i === 0
                      ? "text-[17px] leading-[1.7] text-ink"
                      : "text-[15.5px] leading-[1.75] text-body"
                  }
                >
                  {withBold(p)}
                </p>
              ))}
            </div>
            <div className="mt-2">
              <ArrowLink label="About Ranjana Group of Industries Private Limited" href={routes.about.path} />
            </div>
          </div>
        }
        end={<WhoWeAreGallery />}
      />
    </Section>
  );
}

export function ProductsSection() {
  return (
    <Section tone="grey" label="Products">
      <SectionHeading
        eyebrow={homeContent.productsEyebrow}
        title={homeContent.productsTitle}
        intro={homeContent.productsIntro}
      />
      <div className="mt-[var(--content-gap)] grid grid-cols-1 gap-4 tablet:grid-cols-2 tablet:gap-6 laptop:grid-cols-3">
        {products.slice(0, 3).map((p) => (
          <ProductCard key={p.slug} product={p} />
        ))}
      </div>
      <div className="mt-8 flex justify-center">
        <Link href={routes.products.path} className="btn btn-outline">
          View All Products
          <ArrowRight aria-hidden size={18} />
        </Link>
      </div>
    </Section>
  );
}

export function ClientsSection() {
  return (
    <Section label="Major clients">
      <SectionHeading centered eyebrow={clientsContent.eyebrow} title={clientsContent.title} />
      <ul className="mt-[var(--content-gap)] flex flex-wrap justify-center gap-4 tablet:gap-8">
        {clientsContent.logos.map((logo) => (
          <li
            key={logo.name}
            className="size-[150px] rounded-md border-[0.5px] border-[var(--card-border)] bg-white p-[9px] transition-transform duration-300 hover:scale-[1.04] tablet:size-[190px] tablet:p-[11px] laptop:size-[220px] laptop:p-[13px]"
          >
            <Image
              src={logo.src}
              alt={logo.name}
              width={220}
              height={220}
              className="block h-full w-full object-contain"
            />
          </li>
        ))}
        <li
          aria-label={`${clientsContent.moreCount} ${clientsContent.moreLabel}`}
          className="grid size-[150px] place-content-center rounded-md bg-primary text-center tablet:size-[190px] laptop:size-[220px]"
        >
          <span aria-hidden className="text-[36px] leading-none font-bold text-white">
            {clientsContent.moreCount}
          </span>
          <span aria-hidden className="mt-2 text-[15px] font-semibold text-highlight">
            {clientsContent.moreLabel}
          </span>
        </li>
      </ul>
    </Section>
  );
}

export function LeadershipSection() {
  return (
    <Section tone="grey" label="Leadership and management">
      <SectionHeading
        eyebrow={leadershipContent.eyebrow}
        title={leadershipContent.title}
        intro={leadershipContent.intro}
      />
      <div className="mt-[var(--content-gap)] grid grid-cols-1 gap-4 tablet:grid-cols-3">
        {leadershipContent.leaders.map((l) => (
          <article key={l.name} className="card card-hover rounded-md p-6">
            <Image
              src={l.photo}
              alt={l.name}
              width={128}
              height={128}
              className="size-16 rounded-full bg-[linear-gradient(135deg,var(--color-secondary),var(--color-primary))] object-cover"
            />
            <p className="mt-4 text-xs font-bold tracking-[0.05em] text-accent-text uppercase">{l.role}</p>
            <h3 className="h3 mt-1">{l.name}</h3>
            <p className="mt-3 text-[13px] leading-[1.55] text-muted">{l.bio}</p>
          </article>
        ))}
      </div>
    </Section>
  );
}

export function AchievementsSection() {
  return (
    <section
      aria-label="Awards and recognition"
      className="tone-navy text-white"
      style={{
        paddingBlock: "var(--section-y)",
        background:
          "radial-gradient(130% 130% at 80% 30%, var(--color-secondary) 0%, var(--color-primary) 45%, var(--color-primary-dark) 100%)",
      }}
    >
      <div className="container-site">
        <Split
          startFr={5}
          endFr={6}
          start={
            <div>
              <SectionHeading eyebrow={awardContent.eyebrow} title={awardContent.title} />
              <p className="mt-4 inline-flex items-center gap-2 rounded-sm border border-highlight/40 bg-highlight/12 px-3 py-2 text-sm font-semibold text-highlight">
                <Trophy aria-hidden size={22} className="shrink-0" />
                {awardContent.awardName}
              </p>
              <p className="lead mt-4 leading-[1.65] text-white/92">{awardContent.description}</p>
              <dl className="mt-6">
                {awardContent.facts.map((f) => (
                  <div key={f.label} className="flex gap-3 border-t border-white/14 py-3">
                    <dt className="w-[120px] shrink-0 text-[13px] text-on-primary-muted">{f.label}</dt>
                    <dd className="font-semibold text-white">{f.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          }
          end={
            // Ceremony photo with the certificate overlapping its lower edge.
            <div className="relative pb-[22%]">
              <div className="relative aspect-[2.1/1] overflow-hidden rounded-md shadow-[0_10px_24px_rgba(0,0,0,0.4)]">
                <Image
                  src={awardContent.ceremonyImage}
                  alt={awardContent.ceremonyAlt}
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover transition-transform duration-500 hover:scale-[1.04]"
                />
              </div>
              <div className="absolute bottom-0 left-4 aspect-[0.72] w-[32%] overflow-hidden rounded-md bg-white shadow-[0_10px_24px_rgba(0,0,0,0.4)]">
                <Image
                  src={awardContent.certificateImage}
                  alt={awardContent.certificateAlt}
                  fill
                  sizes="(min-width: 1024px) 18vw, 36vw"
                  className="object-contain"
                />
              </div>
            </div>
          }
        />
        <div className="mt-[var(--content-gap)]">
          <h3 className="h3 flex items-center gap-2 text-white">
            <Images aria-hidden size={20} className="shrink-0 text-highlight" />
            {awardContent.galleryTitle}
          </h3>
          <AwardGallery />
        </div>
      </div>
    </section>
  );
}

export function ManufacturingQualitySection() {
  return (
    <Section label="Manufacturing and quality">
      <SectionHeading
        eyebrow={homeContent.manufacturingQualityEyebrow}
        title={homeContent.processTitle}
        intro={homeContent.processIntro}
      />
      <div className="mt-[var(--content-gap)]">
        <ProcessSteps steps={homeContent.processSteps} />
      </div>
      <div className="mt-[calc(var(--content-gap)*1.5)] rounded-[18px] border-[0.5px] border-[var(--card-border)] bg-surface-muted p-4 tablet:p-8">
        <Split
          startFr={5}
          endFr={6}
          alignStart
          start={
            <FramedImage className="group">
              <Image
                src={images.laboratoryHero.src}
                alt={images.laboratoryHero.alt}
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                placeholder="blur"
                className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
              />
            </FramedImage>
          }
          end={
            <div>
              <SectionHeading
                eyebrow={homeContent.qualityEyebrow}
                title={homeContent.qualityTitle}
                intro={homeContent.qualityIntro}
              />
              <ul className="mt-6 grid grid-cols-1 gap-4 min-[480px]:grid-cols-2">
                {homeContent.qualityCards.map((q) => {
                  const Icon = q.icon;
                  return (
                    <li key={q.title} className="card flex items-start gap-3 rounded-md p-4 shadow-none">
                      <span className="grid size-11 shrink-0 place-items-center rounded-[10px] bg-accent/10">
                        <Icon aria-hidden size={24} className="text-accent-text" />
                      </span>
                      <div>
                        <h3 className="text-sm font-semibold text-ink">{q.title}</h3>
                        <p className="mt-0.5 text-[13px] leading-[1.5] text-muted">{q.body}</p>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          }
        />
      </div>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href={routes.manufacturing.path} className="btn btn-primary">
          Manufacturing &amp; Infrastructure
          <ArrowRight aria-hidden size={18} />
        </Link>
        <Link href={routes.quality.path} className="btn btn-outline">
          Quality &amp; Certifications
        </Link>
      </div>
    </Section>
  );
}

export function HomeEnquirySection() {
  return (
    <Section background={images.productionLine} label="Enquiry form">
      <Split
        startFr={5}
        endFr={6}
        alignStart
        start={
          <div>
            <SectionHeading
              eyebrow={homeContent.enquiryEyebrow}
              title={homeContent.enquiryTitle}
              intro={homeContent.enquiryIntro}
            />
            <div className="mt-6">
              <ContactChannels compact />
            </div>
          </div>
        }
        end={
          <div className="tone-light rounded-lg bg-white p-5 text-body shadow-card-raised tablet:p-8">
            <EnquiryForm initialType="quote" />
          </div>
        }
      />
    </Section>
  );
}
