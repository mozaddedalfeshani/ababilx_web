import type { Locale } from "@/content/products";

const DATE_LOCALE: Record<Locale, string> = { en: "en-GB", bn: "bn-BD" };

/** "2026-12-26" as "26 December 2026". Read as UTC so the day never shifts. */
export function formatDate(date: string, locale: Locale): string {
  return new Intl.DateTimeFormat(DATE_LOCALE[locale], { dateStyle: "long", timeZone: "UTC" }).format(
    new Date(date),
  );
}
