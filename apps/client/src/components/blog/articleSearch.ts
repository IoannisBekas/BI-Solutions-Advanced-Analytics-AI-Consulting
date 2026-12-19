import type { BlogPost } from "@/data/blogData";
import type { Locale } from "@/i18n/config";
import { translatePageCopy } from "@/i18n/localizeDocument";
import { normalizeSearch } from "@/lib/search";

const separator = new RegExp("[^\\p{L}\\p{N}]+", "u");

export function articleSearchTerms(value: string) {
  return normalizeSearch(value)
    .replace(/ς/g, "σ")
    .replace(/ß/g, "ss")
    .replace(/power\s*bi\b/g, "power bi")
    .split(separator)
    .filter(Boolean);
}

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
  return articleSearchTerms(text.join(" "));
}

export function matchesArticle(words: string[], terms: string[]) {
  // Avoid matching BI in “mobile” or AI in “explain”.
  return terms.every((term) => words.some((word) =>
    term.length <= 2 ? word === term : word.includes(term),
  ));
}
