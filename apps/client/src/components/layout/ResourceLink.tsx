import type { ComponentProps } from "react";
import { Link } from "wouter";
import { useLocale } from "@/i18n/LocaleProvider";
import { withSiteBase } from "@/lib/site";

// Leaving a language-specific router needs a full document navigation.
export function ResourceLink({ href, ...props }: ComponentProps<"a"> & { href: string }) {
  const { locale } = useLocale();
  if (locale === "de" && href === "/resources/ai-prompt-packs") {
    return <a {...props} href={withSiteBase(href)} hrefLang="en" />;
  }
  return <Link {...props} href={href} />;
}
