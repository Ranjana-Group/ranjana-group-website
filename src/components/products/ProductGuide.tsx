import Link from "next/link";
import type { ReactNode } from "react";

import { productPath, routes } from "@/config/routes";

const A = ({ href, children }: { href: string; children: ReactNode }) => (
  <Link href={href} className="text-link">
    {children}
  </Link>
);

/**
 * Explanatory copy per product. Company facts come from the rest of the
 * site; the rest is general lubricant knowledge. No figures, approvals or
 * performance claims until the business supplies verified data sheets.
 */
const guides: Record<string, { title: string; body: ReactNode }[]> = {
  "base-oil": [
    {
      title: "What is re-refined base oil?",
      body: (
        <>
          Base oil is the main ingredient of lubricating oils and greases. Re-refined base oil (RRBO) is recovered from
          used oil instead of being made from crude oil. Used oil picks up water and impurities in service, but the base
          oil in it can be recovered: re-refining removes the contamination so the oil can be used again. Read more
          about <A href={routes.sustainability.path}>used oil recycling</A>.
        </>
      ),
    },
    {
      title: "How we produce it",
      body: (
        <>
          We source used oil from across India and process it at our plant in MIDC Butibori, Nagpur. The key stages are
          dehydration, filtration, distillation and re-refining. See the{" "}
          <A href={routes.manufacturing.path}>processing stages and equipment</A>.
        </>
      ),
    },
    {
      title: "Light, Medium and Heavy grades",
      body: (
        <>
          We supply RRBO in L, M and H grades. Lighter base oils flow more easily and heavier ones are thicker, so
          blenders choose or combine grades to suit the product they are making. Tell us your application and target
          specification when you ask for a quotation.
        </>
      ),
    },
  ],
  lubricants: [
    {
      title: "What lubricant oil does",
      body: (
        <>
          Lubricant oil forms a film between moving parts. It reduces friction and wear, carries heat away and helps
          protect metal surfaces from corrosion. Finished lubricants are made by blending base oil with other components
          to suit a particular use.
        </>
      ),
    },
    {
      title: "Made from our own base oil",
      body: (
        <>
          We manufacture automotive, industrial and specialty lubricants from Light, Medium and Heavy{" "}
          <A href={productPath("base-oil")}>re-refined base oil</A>. Re-refining and blending take place in our own
          facilities, with <A href={routes.quality.path}>laboratory testing</A> before dispatch.
        </>
      ),
    },
    {
      title: "Choosing the right oil",
      body: (
        <>
          Start with the equipment maker&apos;s recommendation, then consider operating temperature, load and speed. Send
          us the equipment type, the product you use now and the quantity you need. For parts where oil would run off,
          consider <A href={productPath("grease")}>grease</A>.
        </>
      ),
    },
  ],
  grease: [
    {
      title: "When to use grease instead of oil",
      body: (
        <>
          Grease is lubricating oil held in a thickener, so it stays where it is applied. That suits bearings and gears
          that are hard to reach or cannot be lubricated often, and it helps keep dust and moisture out. Where oil has to
          circulate or carry heat away, use <A href={productPath("lubricants")}>lubricant oil</A>.
        </>
      ),
    },
    {
      title: "How we make it",
      body: (
        <>
          We manufacture grease in-house in MIDC Butibori, Nagpur, from Light, Medium and Heavy{" "}
          <A href={productPath("base-oil")}>re-refined base oil</A>. Batches are{" "}
          <A href={routes.quality.path}>sampled and tested</A> before they are released for dispatch.
        </>
      ),
    },
    {
      title: "What to tell us when you enquire",
      body: (
        <>
          The right grease depends on load, speed, operating temperature and contact with water. Include these, along
          with the machine type and the grease you use now, when you request a quotation.
        </>
      ),
    },
  ],
};

export function ProductGuide({ slug }: { slug: string }) {
  return (
    <div className="mt-6 grid grid-cols-1 gap-8 laptop:grid-cols-3">
      {(guides[slug] ?? []).map((g) => (
        <div key={g.title}>
          <h3 className="h4">{g.title}</h3>
          <p className="mt-2 text-body">{g.body}</p>
        </div>
      ))}
    </div>
  );
}
