"use client";

import { useEffect, useRef, type ReactNode } from "react";
import styles from "./site-header.module.css";

export default function NavigationMenu({ trigger, children }: { trigger: ReactNode; children: ReactNode }) {
  const menu = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const element = menu.current!;
    function dismiss(event: Event) {
      if (!element.contains(event.target as Node)) element.open = false;
    }
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
    };
  }, []);

  return (
    <details
      ref={menu}
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          event.currentTarget.open = false;
          event.currentTarget.querySelector("summary")?.focus();
        }
      }}
    >
      <summary>{trigger}</summary>
      <div className={styles.dropdown} onClickCapture={(event) => {
        if ((event.target as Element).closest("a")) menu.current!.open = false;
      }}>
        {children}
      </div>
    </details>
  );
}
