import Link from "next/link";
import type { ReactNode } from "react";

import { parseMarkdown, safeHref, type MarkdownBlock } from "@/lib/blog/markdown";
import styles from "./post-body.module.css";

const INLINE = /(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)\s]+\))/g;

function renderLink(label: string, target: string, key: number): ReactNode {
  const href = safeHref(target);
  if (!href) return label;
  return href.startsWith("/")
    ? <Link key={key} href={href} className="text-link">{label}</Link>
    : <a key={key} href={href} rel="noopener" className="text-link">{label}</a>;
}

/** Bold, code and links inside one line. Everything else stays plain text. */
function renderInline(text: string): ReactNode[] {
  return text.split(INLINE).map((part, index) => {
    if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
      return <strong key={index}>{part.slice(2, -2)}</strong>;
    }
    if (part.startsWith("`") && part.endsWith("`") && part.length > 2) {
      return <code key={index}>{part.slice(1, -1)}</code>;
    }
    const link = part.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/);
    return link ? renderLink(link[1], link[2], index) : part;
  });
}

function renderBlock(block: MarkdownBlock, key: number): ReactNode {
  switch (block.type) {
    case "ul":
    case "ol": {
      const List = block.type;
      return (
        <List key={key}>
          {block.items.map((item, index) => <li key={index}>{renderInline(item)}</li>)}
        </List>
      );
    }
    case "code":
      return <pre key={key}><code>{block.text}</code></pre>;
    default: {
      const Tag = block.type;
      return <Tag key={key}>{renderInline(block.text)}</Tag>;
    }
  }
}

export default function PostBody({ source }: { source: string }) {
  return <div className={styles.body}>{parseMarkdown(source).map(renderBlock)}</div>;
}
