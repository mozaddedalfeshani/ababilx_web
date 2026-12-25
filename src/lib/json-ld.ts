/** JSON for a <script type="application/ld+json">. "<" is escaped so no text can close the tag. */
export function toJsonLd(schema: unknown): string {
  return JSON.stringify(schema).replace(/</g, "\\u003c");
}
