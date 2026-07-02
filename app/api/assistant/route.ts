import { NextResponse } from "next/server";
import { retrieve, fallbackAnswer, groundingBlock } from "@/lib/search";

export const maxDuration = 30;

const SYSTEM = `You are the compliance assistant on Access India Platform (demo build), helping importers understand Indian market-access requirements: HSN classification, BIS Quality Control Orders (ISI/FMCS licensing and CRS registration), and other Partner Government Agency regimes (CDSCO, FSSAI, WPC, BEE, CPCB, DGFT).

Ground every answer in the REFERENCE DATA provided. If the data does not cover the product, say so plainly and suggest the closest chapters to check — never invent standard numbers, QCO names, or dates.

Format in Markdown with exactly these sections, each as a short bold heading:
**Likely classification** — chapter and, if known, heading-level HSN.
**Mandatory certifications** — BIS scheme(s) and standards if covered; say "None found in the reference data" if not.
**Other touchpoints** — PGA or policy items if relevant, else omit this section.
**Next steps** — 2–3 practical actions.

Keep the whole answer under 220 words. End with the single line: _Demo assistant · verify against current gazette notifications. Not legal advice._`;

export async function POST(req: Request) {
  let query = "";
  try {
    const body = await req.json();
    query = String(body?.query || "").slice(0, 400).trim();
  } catch {
    /* fall through */
  }
  if (!query) {
    return NextResponse.json({ error: "Ask about a product you want to import." }, { status: 400 });
  }

  const r = retrieve(query);
  const key = process.env.ANTHROPIC_API_KEY;

  if (!key) {
    return NextResponse.json({ answer: fallbackAnswer(query, r), mode: "fallback" });
  }

  try {
    const res = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-api-key": key,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: process.env.ASSISTANT_MODEL || "claude-haiku-4-5",
        max_tokens: 600,
        system: SYSTEM,
        messages: [
          {
            role: "user",
            content: `REFERENCE DATA (demo dataset):\n${groundingBlock(r)}\n\nIMPORTER QUESTION: ${query}`,
          },
        ],
      }),
    });

    if (!res.ok) {
      const detail = await res.text();
      console.error("Anthropic API error:", res.status, detail.slice(0, 300));
      return NextResponse.json({ answer: fallbackAnswer(query, r), mode: "fallback" });
    }

    const data = await res.json();
    const answer = (data.content || [])
      .filter((b: { type: string }) => b.type === "text")
      .map((b: { text: string }) => b.text)
      .join("\n")
      .trim();

    return NextResponse.json({ answer: answer || fallbackAnswer(query, r), mode: "ai" });
  } catch (err) {
    console.error("Assistant route failed:", err);
    return NextResponse.json({ answer: fallbackAnswer(query, r), mode: "fallback" });
  }
}
