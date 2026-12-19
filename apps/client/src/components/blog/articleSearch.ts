import type { BlogPost } from "@/data/blogData";
import type { Locale } from "@/i18n/config";
import { translatePageCopy } from "@/i18n/localizeDocument";
import { searchTerms } from "@/lib/search";

/** Search headings and buyer questions too, keeping the original technical terms searchable. */
export function searchableArticle(post: Pick<BlogPost, "title" | "excerpt" | "category" | "tags" | "content">, locale: Locale) {
  const fields = [post.title, post.excerpt, post.category, ...post.tags];
  for (const section of post.content.split("\n\n")) {
    if (section.startsWith("## ")) fields.push(section.slice(3));
    if (section.startsWith("**") && section.includes("?**")) fields.push(section);
  }
  const text = fields.flatMap((field) => {
    const localized = translatePageCopy(field, locale);
    return localized === field ? [field] : [field, localized];
  });
  return searchTerms(text.join(" "));
}
