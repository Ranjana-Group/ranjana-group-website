import type { ReactNode } from "react";

import { socialLinks } from "@/config/site";

const glyphs: Record<string, ReactNode> = {
  Facebook: <path d="M14 8.5V6.6c0-.9.4-1.4 1.5-1.4H17V2h-2.7C11.200 2 10 3.700 10 6.200v2.300H7.500V12H10v10h4V12h2.700l.5-3.500H14z" />,
  Instagram: (
    <g fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.2" cy="6.8" r="0.6" fill="currentColor" />
    </g>
  ),
  LinkedIn: (
    <path d="M3.500 9h3.800v12H3.500V9zm1.900-6a2.200 2.200 0 1 1 0 4.400 2.200 2.200 0 0 1 0-4.400zM9.700 9h3.600v1.700c.6-1 1.900-2 3.700-2 3.600 0 4.500 2.200 4.500 5.400V21h-3.800v-6.200c0-1.500-.1-3-1.900-3s-2.300 1.400-2.300 2.900V21H9.700V9z" />
  ),
  YouTube: (
    <path
      fillRule="evenodd"
      d="M21.600 7.200a2.500 2.500 0 0 0-1.800-1.800C18.200 5 12 5 12 5s-6.200 0-7.800.4a2.500 2.500 0 0 0-1.800 1.800C2 8.800 2 12 2 12s0 3.200.4 4.800a2.500 2.500 0 0 0 1.800 1.800c1.600.4 7.800.4 7.800.4s6.200 0 7.800-.4a2.500 2.500 0 0 0 1.800-1.800c.4-1.600.4-4.800.4-4.800s0-3.200-.4-4.800zM10 15.200V8.800l5.500 3.200-5.500 3.200z"
    />
  ),
};

const tile =
  "grid size-10 place-items-center rounded-sm border border-white/10 bg-white/6 text-on-primary-muted transition-colors hover:border-accent hover:text-accent";

/**
 * Social icons for the footer and mobile menu. A platform whose URL is still null in
 * `config/site.ts` shows its icon as a placeholder that goes nowhere;
 * adding the URL there turns it into a real link.
 */
export function SocialIcons() {
  return (
    <ul className="flex flex-wrap gap-3">
      {socialLinks.map(({ platform, url }) => {
        const icon = (
          <svg aria-hidden viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
            {glyphs[platform]}
          </svg>
        );
        return (
          <li key={platform}>
            {url ? (
              <a href={url} target="_blank" rel="noopener noreferrer" aria-label={platform} title={platform} className={tile}>
                {icon}
              </a>
            ) : (
              <a
                role="link"
                aria-disabled="true"
                aria-label={`${platform} (coming soon)`}
                title={`${platform} (coming soon)`}
                className={`${tile} cursor-default`}
              >
                {icon}
              </a>
            )}
          </li>
        );
      })}
    </ul>
  );
}
