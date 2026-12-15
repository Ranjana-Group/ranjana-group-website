import { PageBanner } from "@/components/common/PageBanner";
import { Section } from "@/components/common/Section";
import { addressOneLine, company } from "@/config/site";
import type { LegalDocument } from "@/data/legal";

const slug = (i: number) => `section-${i + 1}`;

/** Bullet text; a leading "Label:" is shown in bold. */
function Bullet({ text }: { text: string }) {
  const body = text.slice(2);
  const colon = body.indexOf(": ");
  return (
    <li className="flex gap-3">
      <span aria-hidden className="mt-[9px] size-1.5 shrink-0 rounded-full bg-accent" />
      <span>
        {colon > 0 && colon < 60 ? (
          <>
            <strong className="font-semibold text-ink">{body.slice(0, colon + 1)}</strong>
            {body.slice(colon + 1)}
          </>
        ) : (
          body
        )}
      </span>
    </li>
  );
}

function Paragraphs({ body }: { body: string[] }) {
  // Consecutive "• " lines form one list.
  const out: React.ReactNode[] = [];
  let bullets: string[] = [];
  const flush = () => {
    if (bullets.length) {
      out.push(
        <ul key={`ul-${out.length}`} className="space-y-2">
          {bullets.map((b) => (
            <Bullet key={b} text={b} />
          ))}
        </ul>,
      );
      bullets = [];
    }
  };
  for (const p of body) {
    if (p.startsWith("• ")) bullets.push(p);
    else {
      flush();
      out.push(<p key={`p-${out.length}`}>{p}</p>);
    }
  }
  flush();
  return <div className="space-y-3 text-[15px] leading-[1.7] text-body">{out}</div>;
}

export function LegalDocumentView({ document }: { document: LegalDocument }) {
  return (
    <>
      <PageBanner eyebrow="Legal" title={document.title} compact />
      <Section tone="grey" scale={0.75} label={document.title}>
        <article className="card mx-auto max-w-[900px] rounded-md p-5 tablet:p-10">
          <p className="text-[13px] text-muted">{`Last updated: ${document.lastUpdated}`}</p>
          <p className="title-md mt-4">{company.legalEntityName}</p>
          <p className="lead mt-3 text-body">{document.intro}</p>
          <nav aria-label="Contents" className="mt-8 rounded-md bg-surface-muted p-5">
            <p className="eyebrow text-muted">CONTENTS</p>
            <ol className="mt-3 grid grid-cols-1 gap-x-8 gap-y-2 text-[15px] tablet:grid-cols-2">
              {document.sections.map((s, i) => (
                <li key={s.heading}>
                  <a href={`#${slug(i)}`} className="text-primary hover:underline">
                    {`${i + 1}.  ${s.heading}`}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
          {document.sections.map((s, i) => (
            <section
              key={s.heading}
              id={slug(i)}
              aria-labelledby={`${slug(i)}-h`}
              className="mt-10 scroll-mt-[calc(var(--header-h)+16px)]"
            >
              <h2 id={`${slug(i)}-h`} className="h3 flex items-baseline gap-3">
                <span className="text-accent-text">{`${i + 1}.`}</span>{" "}
                {s.heading}
              </h2>
              <div className="mt-3">
                <Paragraphs body={s.body} />
              </div>
            </section>
          ))}
          <div className="mt-12 rounded-md border-l-[3px] border-accent bg-surface-muted p-5 text-[15px] text-body">
            <p className="title-md">Questions about this document?</p>
            <p className="mt-2">{company.legalEntityName}</p>
            <p>{addressOneLine}</p>
            <p>
              Email:{" "}
              <a href={`mailto:${company.enquiryEmail}`} className="text-primary underline">
                {company.enquiryEmail}
              </a>
            </p>
            <p>Phone: {company.businessPhone}</p>
          </div>
        </article>
      </Section>
    </>
  );
}
