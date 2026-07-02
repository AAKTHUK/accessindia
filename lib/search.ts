import { chapters, sampleLines, type Chapter, type SampleLine } from "@/lib/data/chapters";
import { standards, type Standard } from "@/lib/data/standards";

const synonyms: Record<string, string[]> = {
  phone: ["smartphone", "mobile"],
  mobile: ["smartphone", "phone"],
  tv: ["television"],
  ac: ["air conditioner"],
  tire: ["tyre"],
  tires: ["tyres"],
  shoe: ["footwear"],
  shoes: ["footwear"],
  sneaker: ["footwear"],
  sneakers: ["footwear"],
  aluminum: ["aluminium"],
  laptop: ["computer", "laptops"],
  battery: ["lithium", "batteries"],
  solar: ["pv", "photovoltaic"],
  panel: ["module"],
};

const stopwords = new Set([
  "the", "and", "for", "from", "into", "with", "what", "which", "does", "need",
  "needed", "want", "can", "how", "are", "our", "your", "import", "imports",
  "importing", "imported", "india", "indian", "products", "product", "under",
  "about", "requirements", "compliance", "them", "these", "this", "that",
]);

function tokens(q: string): string[] {
  const base = q
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, " ")
    .split(/\s+/)
    .filter((t) => t.length > 2 && !stopwords.has(t));
  const out = new Set<string>(base);
  for (const t of base) (synonyms[t] || []).forEach((s) => out.add(s));
  return Array.from(out);
}

/** Word-boundary match with light prefix stemming (battery ↔ batteries, toy ↔ toys). */
function wordsMatch(w: string, t: string): boolean {
  if (w === t) return true;
  if (t.length >= 4 && w.startsWith(t)) return true;
  if (w.length >= 4 && t.startsWith(w)) return true;
  return false;
}

function scoreText(text: string, toks: string[]): number {
  const words = text.toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);
  let s = 0;
  for (const t of toks) {
    if (words.some((w) => wordsMatch(w, t))) s += t.length > 4 ? 2 : 1;
  }
  return s;
}

export type Retrieval = {
  chapters: Chapter[];
  lines: { chapter: Chapter; line: SampleLine }[];
  standards: Standard[];
};

export function retrieve(query: string): Retrieval {
  const toks = tokens(query);
  if (toks.length === 0) return { chapters: [], lines: [], standards: [] };

  const chapterScores = chapters
    .map((c) => ({ c, s: scoreText(c.title + " " + c.keywords.join(" "), toks) }))
    .filter((x) => x.s > 0)
    .sort((a, b) => b.s - a.s)
    .slice(0, 3);

  const lineHits: { chapter: Chapter; line: SampleLine; s: number }[] = [];
  for (const c of chapters) {
    for (const line of sampleLines[c.num] || []) {
      const s = scoreText(line.desc + " " + line.order + " " + line.standards.join(" "), toks);
      if (s > 0) lineHits.push({ chapter: c, line, s });
    }
  }
  lineHits.sort((a, b) => b.s - a.s);

  const stdHits = standards
    .map((st) => ({ st, s: scoreText(st.code + " " + st.title + " " + st.area, toks) }))
    .filter((x) => x.s > 0)
    .sort((a, b) => b.s - a.s)
    .slice(0, 4);

  return {
    chapters: chapterScores.map((x) => x.c),
    lines: lineHits.slice(0, 4).map(({ chapter, line }) => ({ chapter, line })),
    standards: stdHits.map((x) => x.st),
  };
}

/** Deterministic answer used when no ANTHROPIC_API_KEY is configured. */
export function fallbackAnswer(query: string, r: Retrieval): string {
  if (r.chapters.length === 0 && r.lines.length === 0 && r.standards.length === 0) {
    return [
      "**No confident match in the demo dataset.**",
      "Try naming the product more specifically (e.g. \u201clithium-ion batteries\u201d, \u201cHR steel coil\u201d, \u201ctwo-wheeler helmets\u201d), or browse the HSN chapters directly.",
      "_Demo assistant \u00b7 rule-based mode. This is not legal advice._",
    ].join("\n\n");
  }
  const parts: string[] = [];
  if (r.chapters.length) {
    parts.push(
      "**Likely classification**\n" +
        r.chapters.map((c) => `- Chapter ${c.num} \u2014 ${c.title}`).join("\n")
    );
  }
  if (r.lines.length) {
    parts.push(
      "**Regulatory touchpoints on matching lines**\n" +
        r.lines
          .map(
            ({ line }) =>
              `- ${line.code} ${line.desc}: ${line.regime} under ${line.order} (${line.standards.join(", ")}). ${line.note}`
          )
          .join("\n")
    );
  }
  if (r.standards.length) {
    parts.push(
      "**Related Indian Standards**\n" +
        r.standards.map((s) => `- ${s.code} \u2014 ${s.title} (${s.scheme})`).join("\n")
    );
  }
  parts.push(
    "**Next steps**\n- Confirm the exact 8-digit HSN with your customs broker.\n- Check the current gazette notification for compliance dates before contracting.\n- For covered lines, licensing attaches to the manufacturing plant or model \u2014 verify your supplier\u2019s certificate scope."
  );
  parts.push("_Demo assistant \u00b7 rule-based mode (set ANTHROPIC_API_KEY for full AI mode). Not legal advice._");
  return parts.join("\n\n");
}

/** Compact grounding block passed to the model in AI mode. */
export function groundingBlock(r: Retrieval): string {
  const g = {
    chapters: r.chapters.map((c) => ({ num: c.num, title: c.title, note: c.note || null })),
    lines: r.lines.map(({ chapter, line }) => ({ chapter: chapter.num, ...line })),
    standards: r.standards,
  };
  return JSON.stringify(g, null, 1);
}
