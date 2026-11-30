import type { CSSProperties } from "react";
import { brandIcons, type BrandSlug } from "@/data/brandIcons";
import type { IconSlug } from "@/data/portfolio";
import { cn } from "@/lib/utils";

/** A filled mark (Simple Icons style) or an outlined glyph drawn with strokes (lucide style). */
type Glyph = { title: string; hex: string; path: string } | { title: string; hex: string; strokes: string[] };

/**
 * Stand-ins for tools Simple Icons has no mark for (their owners had them removed): AWS is
 * Material's filled "cloud" (Apache-2.0); the rest are outlined lucide icons (ISC) — a coffee
 * cup for Java, code brackets for VS Code, a database for SQLyog, a click pointer for Clarity.
 */
const CUSTOM_GLYPHS = {
  aws: {
    title: "AWS",
    hex: "FF9900",
    path: "M19.35 10.04A7.49 7.49 0 0 0 12 4C9.11 4 6.6 5.64 5.35 8.04A5.994 5.994 0 0 0 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96z",
  },
  java: {
    title: "Java",
    hex: "F89820",
    strokes: ["M10 2v2", "M14 2v2", "M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1", "M6 2v2"],
  },
  vscode: { title: "VS Code", hex: "3BA7F0", strokes: ["m18 16 4-4-4-4", "m6 8-4 4 4 4", "m14.5 4-5 16"] },
  database: {
    title: "Database",
    hex: "94A3B8",
    strokes: ["M3 5a9 3 0 1 0 18 0a9 3 0 1 0-18 0", "M3 5V19A9 3 0 0 0 21 19V5", "M3 12A9 3 0 0 0 21 12"],
  },
  clarity: {
    title: "Microsoft Clarity",
    hex: "4A9EFF",
    strokes: [
      "M14 4.1 12 6",
      "m5.1 8-2.9-.8",
      "m6 12-1.9 2",
      "M7.2 2.2 8 5.1",
      "M9.037 9.69a.498.498 0 0 1 .653-.653l11 4.5a.5.5 0 0 1-.074.949l-4.349 1.041a1 1 0 0 0-.74.739l-1.04 4.35a.5.5 0 0 1-.95.074z",
    ],
  },
} satisfies Record<Exclude<IconSlug, BrandSlug>, Glyph>;

const icons: Record<IconSlug, Glyph> = { ...brandIcons, ...CUSTOM_GLYPHS };

/** Relative luminance of a #rrggbb colour (WCAG formula). */
function luminance(hex: string) {
  const [r, g, b] = [0, 2, 4].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/**
 * Brand colour tuned for the black page: near-black marks (Next.js, Express) become white,
 * and dark brand colours (PostgreSQL, MySQL, WordPress, Strapi…) are lifted so they don't sink.
 */
export function brandColor(slug: IconSlug) {
  const hex = icons[slug].hex;
  const lum = luminance(hex);
  if (lum < 0.02) return "#ffffff";
  if (lum < 0.2) return `color-mix(in oklab, #${hex} 68%, white)`;
  return `#${hex}`;
}

/**
 * One hidden <svg> holding every brand mark as a <symbol>. Render it once per page;
 * each <BrandIcon> then references a symbol instead of repeating the path data.
 */
export function BrandSprite() {
  return (
    <svg aria-hidden width="0" height="0" className="absolute" focusable="false">
      {Object.entries(icons).map(([slug, icon]) => (
        <symbol key={slug} id={`brand-${slug}`} viewBox="0 0 24 24">
          {"strokes" in icon ? (
            <g fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
              {icon.strokes.map((d) => (
                <path key={d} d={d} />
              ))}
            </g>
          ) : (
            <path d={icon.path} />
          )}
        </symbol>
      ))}
    </svg>
  );
}

interface BrandIconProps {
  slug: IconSlug;
  className?: string;
  /** Use the brand colour (default) or inherit `currentColor`. */
  colored?: boolean;
  style?: CSSProperties;
}

export function BrandIcon({ slug, className, colored = true, style }: BrandIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden
      focusable="false"
      className={cn("size-4 shrink-0", className)}
      style={colored ? { color: brandColor(slug), ...style } : style}
    >
      <use href={`#brand-${slug}`} />
    </svg>
  );
}
