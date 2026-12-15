import { ArrowRight, Newspaper } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { DemoTag } from "@/components/common/Notice";
import { newsArticlePath } from "@/config/routes";
import { formatNewsDate, type NewsArticle } from "@/data/news";

export function NewsImage({ article, sizes, preload = false }: { article: NewsArticle; sizes: string; preload?: boolean }) {
  return (
    <div className="relative aspect-[16/9] overflow-hidden bg-placeholder">
      {article.image ? (
        <Image
          src={article.image}
          alt={article.imageAlt ?? `Featured image for ${article.title}`}
          fill
          sizes={sizes}
          placeholder="blur"
          preload={preload}
          className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
        />
      ) : (
        <div
          role="img"
          aria-label={`Featured image for ${article.title}`}
          className="grid size-full place-items-center text-muted"
        >
          <Newspaper aria-hidden size={40} />
        </div>
      )}
    </div>
  );
}

export function NewsMetaLine({ article }: { article: NewsArticle }) {
  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
      {article.category ? <span className="eyebrow text-accent-text">{article.category.toUpperCase()}</span> : null}
      <time dateTime={article.publishedOn} className="text-[13px] text-muted">
        {formatNewsDate(article.publishedOn)}
      </time>
      {article.isDemo ? <DemoTag /> : null}
    </div>
  );
}

export function NewsCard({ article }: { article: NewsArticle }) {
  return (
    <article className="card card-hover group flex h-full flex-col overflow-hidden">
      <Link href={newsArticlePath(article.slug)} className="flex flex-1 flex-col">
        <NewsImage article={article} sizes="(min-width: 1024px) 33vw, (min-width: 600px) 50vw, 100vw" />
        <div className="flex flex-1 flex-col p-5 tablet:p-6">
          <NewsMetaLine article={article} />
          <h3 className="h3 mt-2">{article.title}</h3>
          <p className="mt-2 flex-1 text-[15px] text-body">{article.summary}</p>
          <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-accent-text">
            <span aria-label={`Read article: ${article.title}`}>Read article</span>
            <ArrowRight aria-hidden size={18} className="transition-transform group-hover:translate-x-1" />
          </span>
        </div>
      </Link>
    </article>
  );
}

export function NewsGrid({ items }: { items: NewsArticle[] }) {
  return (
    <ul className="grid grid-cols-1 gap-4 tablet:grid-cols-2 tablet:gap-6 laptop:grid-cols-3">
      {items.map((a) => (
        <li key={a.slug}>
          <NewsCard article={a} />
        </li>
      ))}
    </ul>
  );
}
