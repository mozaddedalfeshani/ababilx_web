import { ArrowDown, Moon, Sun, Sunset } from "lucide-react";
import { Instrument_Serif } from "next/font/google";
import Image from "next/image";

import type { Locale } from "@/content/products";
import { SITE_COPY } from "@/content/site-copy";
import styles from "./sky.module.css";

const display = Instrument_Serif({ subsets: ["latin"], weight: "400", style: "italic" });
const scenes = [
  { id: "day", Icon: Sun },
  { id: "sunset", Icon: Sunset },
  { id: "night", Icon: Moon },
] as const;

export default function Sky({ locale }: { locale: Locale }) {
  const copy = SITE_COPY[locale];

  return (
    <section className={styles.hero}>
      {scenes.map(({ id }) => (
        <Image
          key={id}
          src={`/sky/${id}.webp`}
          className={styles.scene}
          data-scene={id}
          alt=""
          width={1984}
          height={794}
          unoptimized
          fetchPriority={id === "day" ? "high" : "low"}
          loading="eager"
        />
      ))}
      <div className={`wrap ${styles.inner}`}>
        <div className={styles.intro}>
          <h1>
            {copy.hero[0]}{" "}
            <span className={locale === "en" ? display.className : undefined}>{copy.hero[1]}</span>
          </h1>
          <p>{copy.homeText}</p>
          <a href="#apps" className={`sky-link ${styles.explore}`}>
            {copy.explore} <ArrowDown size={19} aria-hidden />
          </a>
        </div>
        <fieldset className={styles.switch}>
          <legend className="sr-only">{copy.sky}</legend>
          {scenes.map(({ id, Icon }) => (
            <label key={id} title={copy.scenes[id]}>
              <input type="radio" name="sky" value={id} defaultChecked={id === "day"} aria-label={copy.scenes[id]} />
              <Icon size={19} strokeWidth={1.8} aria-hidden />
            </label>
          ))}
        </fieldset>
      </div>
    </section>
  );
}
