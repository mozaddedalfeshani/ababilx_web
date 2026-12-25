"use client";

import { ArrowLeft, ArrowRight, Globe, Laptop, LayoutGrid, Smartphone } from "lucide-react";
import { useState, type ReactNode } from "react";

import type { Locale, Product } from "@/content/products";
import { SITE_COPY } from "@/content/site-copy";
import { platformsFor, type Platform } from "./platforms";
import styles from "./home.module.css";

type App = Pick<Product, "slug" | "name" | "operatingSystem"> & {
  tile: ReactNode;
  preview: ReactNode;
};

const filters = [
  { id: "all", Icon: LayoutGrid },
  { id: "android", Icon: Smartphone },
  { id: "desktop", Icon: Laptop },
  { id: "web", Icon: Globe },
] as const;

export default function Catalogue({ apps, locale }: { apps: App[]; locale: Locale }) {
  const copy = SITE_COPY[locale];
  const [platform, setPlatform] = useState<Platform | "all">("all");
  const [index, setIndex] = useState(0);
  const visible = platform === "all" ? apps : apps.filter((app) => platformsFor(app).includes(platform));
  const current = visible[index];
  const number = new Intl.NumberFormat(locale);

  function step(direction: number) {
    setIndex((i) => (i + direction + visible.length) % visible.length);
  }

  return (
    <div className="wrap">
      <section className={styles.apps} id="apps">
        <div className={styles.heading}>
          <h2>{copy.catalogue}</h2>
          <div role="group" aria-label={copy.platform} className={styles.filter}>
            {filters.map((item) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={platform === item.id}
                onClick={() => {
                  setPlatform(item.id);
                  setIndex(0);
                }}
              >
                <item.Icon size={17} aria-hidden />
                {copy.filters[item.id]}
              </button>
            ))}
          </div>
        </div>
        <ul className={styles.tiles}>
          {visible.map(({ slug, tile }) => <li key={slug}>{tile}</li>)}
        </ul>
      </section>

      <section className={styles.section} aria-label={copy.spotlight}>
        <div className={styles.heading}>
          <h2>{copy.spotlight}</h2>
          <div className={styles.controls}>
            <span aria-live="polite" aria-atomic>
              <span className="sr-only">{current.name} </span>
              {number.format(index + 1)} / {number.format(visible.length)}
            </span>
            <button type="button" onClick={() => step(-1)} aria-label={copy.previous}><ArrowLeft size={20} /></button>
            <button type="button" onClick={() => step(1)} aria-label={copy.next}><ArrowRight size={20} /></button>
          </div>
        </div>
        {apps.map(({ slug, preview }) => (
          <div key={slug} hidden={slug !== current.slug}>{preview}</div>
        ))}
      </section>
    </div>
  );
}
