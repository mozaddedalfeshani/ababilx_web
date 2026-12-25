/** The small part of markdown our posts use. */
export type MarkdownBlock =
  | { type: "h2" | "h3" | "p" | "code"; text: string }
  | { type: "ul" | "ol"; items: string[] };

const HEADING = /^(#{2,3})\s+(.+)$/;
const BULLET = /^[-*]\s+(.+)$/;
const NUMBERED = /^\d+\.\s+(.+)$/;
const FENCE = "```";

export function parseMarkdown(source: string): MarkdownBlock[] {
  const lines = source.replace(/\r\n/g, "\n").split("\n");
  const blocks: MarkdownBlock[] = [];
  let paragraph: string[] = [];

  const endParagraph = () => {
    if (paragraph.length > 0) blocks.push({ type: "p", text: paragraph.join(" ") });
    paragraph = [];
  };
  const addItem = (type: "ul" | "ol", item: string) => {
    const last = blocks.at(-1);
    if (paragraph.length === 0 && last?.type === type) last.items.push(item);
    else {
      endParagraph();
      blocks.push({ type, items: [item] });
    }
  };

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    const heading = line.match(HEADING);
    const bullet = line.match(BULLET);
    const numbered = line.match(NUMBERED);

    if (line.startsWith(FENCE)) {
      endParagraph();
      const code: string[] = [];
      while (++i < lines.length && !lines[i].trim().startsWith(FENCE)) code.push(lines[i]);
      blocks.push({ type: "code", text: code.join("\n") });
    } else if (heading) {
      endParagraph();
      blocks.push({ type: heading[1].length === 2 ? "h2" : "h3", text: heading[2] });
    } else if (bullet) addItem("ul", bullet[1]);
    else if (numbered) addItem("ol", numbered[1]);
    else if (line) paragraph.push(line);
    else endParagraph();
  }
  endParagraph();
  return blocks;
}

/** Only pages of this site and https addresses may become links. */
export function safeHref(href: string): string | null {
  if (/^\/(?![/\\])/.test(href)) return href;
  return href.startsWith("https://") ? href : null;
}
