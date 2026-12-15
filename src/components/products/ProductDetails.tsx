import { Download, FileText, Package, Settings2 } from "lucide-react";
import type { LucideIcon } from "lucide-react";

import type { ProductDocument, SpecRow } from "@/data/products";

export const SPEC_PENDING = "Pending";

const HEADERS = ["Property", "Unit", "Test method", "Typical value"] as const;

function Cell({ value, bold = false }: { value: string | null; bold?: boolean }) {
  return value ? (
    <span className={bold ? "font-semibold text-ink" : "text-body"}>{value}</span>
  ) : (
    <span className="text-muted italic" aria-label="Pending, not yet provided">
      {SPEC_PENDING}
    </span>
  );
}

/** Table on tablet and up, stacked cards on phones (SpecificationsTable). */
export function SpecificationsTable({ rows }: { rows: SpecRow[] }) {
  if (rows.length === 0) {
    return <p className="text-body">Specifications will be published once verified data is available.</p>;
  }
  return (
    <>
      <div className="hidden overflow-x-auto rounded-md border-[0.5px] border-[var(--card-border)] bg-white tablet:block">
        <table className="w-full text-left text-[15px]">
          <thead className="bg-primary text-white">
            <tr>
              {HEADERS.map((h) => (
                <th key={h} scope="col" className="px-4 py-3 font-semibold">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={i} className="border-t border-line">
                <th scope="row" className="px-4 py-3 font-normal">
                  <Cell value={r.property} bold />
                </th>
                <td className="px-4 py-3"><Cell value={r.unit} /></td>
                <td className="px-4 py-3"><Cell value={r.method} /></td>
                <td className="px-4 py-3"><Cell value={r.value} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <ul className="space-y-3 tablet:hidden">
        {rows.map((r, i) => (
          <li key={i} className="card rounded-md p-4">
            <h3 className="title-md">{r.property}</h3>
            <dl className="mt-2 space-y-1 text-sm">
              {(
                [
                  ["Unit", r.unit],
                  ["Test method", r.method],
                  ["Typical value", r.value],
                ] as const
              ).map(([label, value]) => (
                <div key={label} className="flex gap-2">
                  <dt className="text-muted">{label}:</dt>
                  <dd><Cell value={value} /></dd>
                </div>
              ))}
            </dl>
          </li>
        ))}
      </ul>
    </>
  );
}

/** TDS / SDS rows with download buttons (disabled while pending). */
export function ProductDocuments({ documents }: { documents: ProductDocument[] }) {
  if (documents.length === 0) {
    return <p className="text-body">Documents will be published once available.</p>;
  }
  return (
    <ul className="max-w-[760px] space-y-3">
      {documents.map((d) => (
        <li key={d.type.code} className="card flex flex-wrap items-center gap-4 rounded-md p-4 tablet:p-5">
          <FileText aria-hidden size={28} className="shrink-0 text-accent-text" />
          <div className="min-w-0 flex-1">
            <h3 className="title-md">{`${d.type.label} (${d.type.code})`}</h3>
            <p className="text-[13px] text-muted">{d.url ? "PDF document" : "Document pending"}</p>
          </div>
          {d.url ? (
            <a
              href={d.url}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline btn-sm"
              aria-label={`Download ${d.type.label}`}
            >
              <Download aria-hidden size={18} />
              {`Download ${d.type.code}`}
            </a>
          ) : (
            <button
              type="button"
              disabled
              className="btn btn-outline btn-sm"
              aria-label={`${d.type.label} not yet available`}
            >
              <Download aria-hidden size={18} />
              {`Download ${d.type.code}`}
            </button>
          )}
        </li>
      ))}
    </ul>
  );
}

/** Applications / Packaging list with orange bullets (_ListBlock). */
export function ListBlock({
  title,
  icon: Icon,
  items,
}: {
  title: string;
  icon: LucideIcon;
  items: string[];
}) {
  return (
    <div>
      <h2 className="h4 flex items-center gap-2">
        <Icon aria-hidden size={24} className="text-accent-text" />
        {title}
      </h2>
      {items.length === 0 ? (
        <p className="mt-4 text-body">To be confirmed.</p>
      ) : (
        <ul className="mt-4">
          {items.map((item) => (
            <li key={item} className="flex gap-3 border-b border-line py-3 text-body">
              <span aria-hidden className="mt-[9px] size-1.5 shrink-0 rounded-full bg-accent" />
              {item}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export const listIcons = { applications: Settings2, packaging: Package };
