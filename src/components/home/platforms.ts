import type { Product } from "@/content/products";

export type Platform = "android" | "desktop" | "web";

/** Use the same platform information the product publishes in its metadata. */
export function platformsFor({ operatingSystem }: Pick<Product, "operatingSystem">): Platform[] {
  const platforms: Platform[] = [];
  if (operatingSystem.includes("Android")) platforms.push("android");
  if (/macOS|Windows/.test(operatingSystem)) platforms.push("desktop");
  if (operatingSystem.includes("Web")) platforms.push("web");
  return platforms;
}
