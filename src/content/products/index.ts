import { folioNote } from "./folio-note";
import { guard } from "./guard";
import { paper } from "./paper";
import { talk } from "./talk";
import { wallet } from "./wallet";
import { workspace } from "./workspace";
import type { Product } from "./types";

/** Every AbabilX product, in the order the site shows them. */
export const PRODUCTS: Product[] = [talk, folioNote, wallet, guard, workspace, paper];

export function findProduct(slug: string): Product | undefined {
  return PRODUCTS.find((product) => product.slug === slug);
}

export type { Locale, Point, Product, ProductSlug, ProductText, Question } from "./types";
