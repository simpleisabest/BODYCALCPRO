import type { OfferId } from "@/lib/calc/types";

/**
 * Blog content is stored as blocks rather than JSX so that the article layout,
 * the responsive tables and the calculator/partner slots stay identical on every
 * post. Inline markup inside text is limited to `**bold**` and `[label](href)`.
 */
export type Block =
  | { kind: "p"; text: string }
  | { kind: "h2"; text: string; id?: string }
  | { kind: "ul"; items: string[] }
  | { kind: "ol"; items: string[] }
  | {
      kind: "table";
      head: string[];
      rows: string[][];
      caption?: string;
      /** Shown under the table, e.g. the assumptions behind the numbers. */
      note?: string;
    }
  | { kind: "callout"; label: string; text: string }
  | { kind: "calc"; slug: string; label?: string; note?: string }
  | { kind: "offer"; id: OfferId; line: string }
  | {
      /** 네오스툴즈 도구·챌린지아 게임을 본문에 직접 임베드한다(2026-12-15 지시). */
      kind: "embed";
      label?: string;
      note?: string;
      tool?: { src: string; title: string };
      game?: { src: string; title: string };
    }
  | { kind: "faq"; items: { q: string; a: string }[] };

export interface BlogPost {
  slug: string;
  /** H1 and card title. */
  title: string;
  /** Meta description, 120–160 characters, also used as the card summary. */
  description: string;
  /** One line under the H1. */
  lede: string;
  /** TL;DR — three lines, shown above the body NerdWallet-style. */
  verdict: [string, string, string];
  category: "Calories" | "Body composition" | "Fasting" | "Sleep" | "Blood sugar";
  published: string; // YYYY-MM-DD
  updated: string; // YYYY-MM-DD
  readingMinutes: number;
  keywords: string[];
  body: Block[];
}
