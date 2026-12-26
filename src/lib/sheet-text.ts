// Small helpers for the Canva-designed "sheet" pages (Dec 2026):
// mural exchange, about, contact, paintings. The words live in the
// Obsidian vault (shalagh-quinn-art/pages/*.md) so Shalagh edits them
// as plain notes; these helpers turn a note's body into paragraphs and
// "## heading" sections, with **bold** and *italic* kept as real markup.

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** Escape, then render **bold** and *italic* (Obsidian syntax). */
export function inline(text: string): string {
  return esc(text.trim())
    .replace(/\*\*([^*\n]+?)\*\*/g, "<strong>$1</strong>")
    .replace(/\*([^*\n]+?)\*/g, "<em>$1</em>")
    .replace(/\n/g, "<br>");
}

/** A paragraph written entirely in *italics* is the grey lead line. */
export function isLead(paragraph: string): boolean {
  const p = paragraph.trim();
  return /^\*[^*].*[^*]\*$/s.test(p) && !p.slice(1, -1).includes("*");
}

export function paragraphs(text: string): string[] {
  return text
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);
}

export interface Section {
  heading: string;
  slug: string;
  paragraphs: string[];
}

export const slugify = (s: string) =>
  s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/** Split a note body on "## heading" lines. Text before the first
 *  heading becomes a section with an empty heading. */
export function sections(body: string): Section[] {
  const out: Section[] = [];
  const parts = body.split(/^##\s+/m);
  parts.forEach((part, i) => {
    if (i === 0) {
      const ps = paragraphs(part);
      if (ps.length) out.push({ heading: "", slug: "", paragraphs: ps });
      return;
    }
    const nl = part.indexOf("\n");
    const heading = (nl === -1 ? part : part.slice(0, nl)).trim();
    const rest = nl === -1 ? "" : part.slice(nl + 1);
    out.push({ heading, slug: slugify(heading), paragraphs: paragraphs(rest) });
  });
  return out;
}
