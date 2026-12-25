import type { Point } from "@/content/products";
import styles from "./product-facts.module.css";

/** Where it runs, what it costs, what you need to start. */
export default function ProductFacts({ facts }: { facts: Point[] }) {
  return (
    <dl className={styles.facts}>
      {facts.map(({ title, text }) => (
        <div key={title}>
          <dt>{title}</dt>
          <dd>{text}</dd>
        </div>
      ))}
    </dl>
  );
}
