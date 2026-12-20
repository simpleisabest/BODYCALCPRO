import { posts as basePosts } from "./posts";
import { applyBlogUpgrade } from "./upgrade-2026-12";
import { applyUpgrade202612P2 } from "./upgrade-2026-12-p2";
import { applyUpgrade202612P3 } from "./upgrade-2026-12-p3";
import { applyUpgrade202612P4 } from "./upgrade-2026-12-p4";
import type { BlogPost } from "./types";

export type { BlogPost, Block } from "./types";

/** 2026-12-15(6차): 12월 13일 발행한 짧은 글 4편을 1,200단어 이상으로 보강한다. */
/** 2026-12-16(36차): `16-8-fasting-hours`를 1,200단어 이상으로 보강한다(p2, 멱등). */
/** 2026-12-16(37차): `calorie-deficit-size`를 1,200단어 이상으로 보강한다(p3, 멱등). */
/** 2026-12-17(49차): `sixteen-eight-window-arithmetic`을 1,200단어 이상으로 보강한다(p4, 멱등). */
export const posts: BlogPost[] = applyUpgrade202612P4(applyUpgrade202612P3(applyUpgrade202612P2(applyBlogUpgrade(basePosts))));

export const blogUrl = "/blog/";

export const postPath = (slug: string) => `/blog/${slug}/`;

/** Newest first. */
export const sortedPosts: BlogPost[] = [...posts].sort((a, b) => (a.published < b.published ? 1 : -1));

export const getPost = (slug: string): BlogPost | undefined => posts.find((p) => p.slug === slug);

export function relatedPosts(post: BlogPost, count = 2): BlogPost[] {
  const sameCategory = sortedPosts.filter((p) => p.slug !== post.slug && p.category === post.category);
  const others = sortedPosts.filter((p) => p.slug !== post.slug && p.category !== post.category);
  return [...sameCategory, ...others].slice(0, count);
}

export function formatDate(iso: string): string {
  const date = new Date(`${iso}T00:00:00Z`);
  if (Number.isNaN(date.getTime())) return iso;
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

export const categories = ["Calories", "Body composition", "Fasting", "Sleep", "Blood sugar"] as const;

export const blogCategories = categories.map((name) => ({
  name,
  count: sortedPosts.filter((p) => p.category === name).length,
})).filter((c) => c.count > 0);
