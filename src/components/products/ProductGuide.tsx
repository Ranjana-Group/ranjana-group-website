import Link from "next/link";
import type { ReactNode } from "react";

import { productPath, routes } from "@/config/routes";
import { cn } from "@/lib/cn";

const A = ({ href, children }: { href: string; children: ReactNode }) => (
  <Link href={href} className="text-link">
    {children}
  </Link>
);

/**
 * Explanatory product copy. RRBO grades are confirmed as Light, Medium and
 * Heavy. Grade-specific properties, applications, packaging and documents
 * are not stated until Ranjana Group supplies verified product information.
 */
const guides: Record<string, { title: string; body: ReactNode; hidden?: boolean }[]> = {
  "base-oil": [
    {
      title: "What is re-refined base oil?",
      body: (
        <>
          Re-Refined Base Oil (RRBO) is base oil recovered from used lubricating
          oil through a re-refining process. Re-refining is intended to recover
          usable oil components from used oil. Learn more about{" "}
          <A href={routes.sustainability.path}>used oil recycling</A>.
        </>
      ),
    },
    {
      title: "Light, Medium and Heavy grades",
      body: (
        <>
          Ranjana Group offers RRBO in three confirmed grades: Light, Medium
          and Heavy. The grade names identify the available product categories;
          please contact our team for the current technical characteristics
          and suitability details of each grade.
        </>
      ),
    },
    {
      title: "Technical information and documents",
      hidden: true,
      body: (
        <>
          Detailed technical specifications and TDS/SDS documents are not
          currently available for publication. Contact our team to request the
          latest verified product information before assessing suitability for
          a formulation or industrial requirement.
        </>
      ),
    },
    {
      title: "Bulk and business enquiries",
      body: (
        <>
          For an enquiry, share the grade you are interested in, the quantity
          required and your delivery location. Our team can discuss product
          availability and the information needed for your requirement. You
          can also read about our{" "}
          <A href={routes.manufacturing.path}>manufacturing operations</A> or{" "}
          <A href={productPath("lubricants")}>related lubricant products</A>.
        </>
      ),
    },
  ],
  lubricants: [
    {
      title: "What lubricant oil does",
      body: (
        <>
          Lubricant oil forms a film between moving parts. It reduces friction
          and wear, carries heat away and helps protect metal surfaces from
          corrosion. Finished lubricants are made by blending base oil with
          other components to suit a particular use.
        </>
      ),
    },
    {
      title: "Made from our own base oil",
      body: (
        <>
          We manufacture automotive, industrial and specialty lubricants from
          Light, Medium and Heavy{" "}
          <A href={productPath("base-oil")}>re-refined base oil</A>. Re-refining
          and blending take place in our own facilities, with{" "}
          <A href={routes.quality.path}>laboratory testing</A> before dispatch.
        </>
      ),
    },
    {
      title: "Choosing the right oil",
      body: (
        <>
          Start with the equipment maker&apos;s recommendation, then consider
          operating temperature, load and speed. Send us the equipment type,
          the product you use now and the quantity you need. For parts where
          oil would run off, consider <A href={productPath("grease")}>grease</A>.
        </>
      ),
    },
  ],
  grease: [
    {
      title: "When to use grease instead of oil",
      body: (
        <>
          Grease is lubricating oil held in a thickener, so it stays where it
          is applied. That suits bearings and gears that are hard to reach or
          cannot be lubricated often, and it helps keep dust and moisture out.
          Where oil has to circulate or carry heat away, use{" "}
          <A href={productPath("lubricants")}>lubricant oil</A>.
        </>
      ),
    },
    {
      title: "How we make it",
      body: (
        <>
          We manufacture grease in-house in MIDC Butibori, Nagpur, from Light,
          Medium and Heavy <A href={productPath("base-oil")}>re-refined base oil</A>.
          Batches are <A href={routes.quality.path}>sampled and tested</A> before
          they are released for dispatch.
        </>
      ),
    },
    {
      title: "What to tell us when you enquire",
      body: (
        <>
          The right grease depends on load, speed, operating temperature and
          contact with water. Include these, along with the machine type and
          the grease you use now, when you request a quotation.
        </>
      ),
    },
  ],
};

export function ProductGuide({ slug }: { slug: string }) {
  const items = (guides[slug] ?? []).filter((g) => !g.hidden);
  return (
    <div className={cn("mt-6 grid grid-cols-1 gap-8", items.length === 4 ? "tablet:grid-cols-2" : "laptop:grid-cols-3")}>
      {items.map((g) => (
        <div key={g.title}>
          <h3 className="h4">{g.title}</h3>
          <p className="mt-2 text-body">{g.body}</p>
        </div>
      ))}
    </div>
  );
}
