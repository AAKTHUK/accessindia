# Access India Platform — demo rebuild

An independent rebuild of an import-compliance intelligence platform for India, created as a
hiring assignment. It pairs a browsable regulatory register (HSN chapters, Indian Standards,
industry hubs, knowledge library) with an **AI compliance assistant** that answers
"what do I need to import X into India?" — grounded in the site's own dataset.

> Not affiliated with or endorsed by accessindiaplatform.com. All counts, client names and case
> studies are illustrative. Nothing here is legal advice.

## Stack

- **Next.js 14 (App Router, TypeScript)** — 135 statically generated pages + one serverless API route
- **Zero UI dependencies** — hand-written design system in one stylesheet ("customs ledger":
  archival paper, customs-ink navy, marigold accent, stamp badges, manifest ticker)
- **Self-hosted fonts** via Fontsource (Source Serif 4 · Public Sans · IBM Plex Mono) — no
  external font requests, works offline and behind firewalls
- **Anthropic Claude API** for the assistant, called server-side from `/api/assistant`

## The AI assistant (`/assistant`)

Two-layer design so it degrades gracefully:

1. **Retrieval** (`lib/search.ts`) — word-boundary keyword scoring with synonym expansion and
   light stemming over the chapter/standard/tariff-line dataset. Runs on every request.
2. **Generation** (`app/api/assistant/route.ts`) —
   - **With `ANTHROPIC_API_KEY`:** the retrieved records are passed to Claude as grounding, with a
     system prompt that forbids inventing standard numbers or QCO names and enforces a fixed
     answer structure. Model defaults to `claude-haiku-4-5` (override with `ASSISTANT_MODEL`).
   - **Without a key:** a deterministic answer is composed from the same retrieved records, so the
     deployed demo works even before any key is configured. The UI labels which mode answered.

## Run locally

```bash
npm install
cp .env.example .env.local   # optional — add your Anthropic key for full AI mode
npm run dev                  # http://localhost:3000
```

## Deploy to Vercel

**Option A — GitHub import (recommended)**
1. Push this folder to a GitHub repo.
2. vercel.com → *Add New → Project* → import the repo. Vercel auto-detects Next.js; no settings needed.
3. (Optional) *Settings → Environment Variables* → add `ANTHROPIC_API_KEY`, then redeploy.

**Option B — CLI**
```bash
npm i -g vercel
vercel            # follow prompts; `vercel --prod` for production
vercel env add ANTHROPIC_API_KEY   # optional, then redeploy
```

## Project map

```
app/
  page.tsx                     landing (hero + ask-bar, ticker, stats, knowledge, CTA)
  hsn/  hsn/[slug]/            97-chapter register + per-chapter detail
  is/                          Indian Standards ledger
  industry/  industry/[slug]/  15 industry hubs
  knowledge/…                  explainers · articles · case studies (index → category → article)
  assistant/                   AI chat UI
  api/assistant/route.ts       grounded Claude call + rule-based fallback
components/                    Header, Footer, AskBar, Ticker, ChapterBrowser, AssistantClient
lib/data/                      chapters, standards, industries, knowledge (typed datasets)
lib/search.ts                  retrieval + fallback composer + grounding block
```

## What I'd build next

- Live dataset: scheduled ingestion of gazette notifications into the chapter/standard maps
- Streaming responses and per-answer source citations linking into `/hsn/[slug]`
- Full-text search across the knowledge library; sitemap and OG images per route
