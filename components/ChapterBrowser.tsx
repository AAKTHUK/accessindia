"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import type { Chapter } from "@/lib/data/chapters";

export default function ChapterBrowser({ chapters }: { chapters: Chapter[] }) {
  const [q, setQ] = useState("");
  const filtered = useMemo(() => {
    const v = q.trim().toLowerCase();
    if (!v) return chapters;
    return chapters.filter(
      (c) =>
        c.num.includes(v) ||
        c.title.toLowerCase().includes(v) ||
        c.keywords.some((k) => k.includes(v))
    );
  }, [q, chapters]);

  return (
    <div>
      <div className="searchbar">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Filter chapters — try “steel”, “toys”, “85”…"
          aria-label="Filter HSN chapters"
        />
      </div>
      <div className="ledger">
        {filtered.map((c) => (
          <Link key={c.num} href={`/hsn/${c.slug}`} className="ledger-row">
            <span className="ledger-num">Ch {c.num}</span>
            <span className="ledger-title">{c.title}</span>
            <span className="ledger-meta">
              {c.lines} lines
              {c.qco > 0 ? <span className="stamp">QCO · {c.qco}</span> : <span className="stamp stamp-mute">No QCO</span>}
              {c.std > 0 && <span>{c.std} IS</span>}
            </span>
          </Link>
        ))}
        {filtered.length === 0 && (
          <p style={{ padding: "24px 10px", color: "var(--muted)" }}>
            No chapter matches “{q}”. Try a broader term, or ask the AI assistant instead.
          </p>
        )}
      </div>
    </div>
  );
}
