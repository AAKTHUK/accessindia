"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

type Turn = { q: string; a?: string; mode?: string };

function inline(text: string, keyBase: string) {
  const parts = text.split(/(\*\*[^*]+\*\*|_[^_]+_)/g).filter(Boolean);
  return parts.map((p, i) => {
    if (p.startsWith("**") && p.endsWith("**")) return <strong key={keyBase + i}>{p.slice(2, -2)}</strong>;
    if (p.startsWith("_") && p.endsWith("_")) return <em key={keyBase + i}>{p.slice(1, -1)}</em>;
    return <span key={keyBase + i}>{p}</span>;
  });
}

function Answer({ text }: { text: string }) {
  const lines = text.split("\n");
  const out: React.ReactNode[] = [];
  let list: string[] = [];
  const flush = (k: number) => {
    if (list.length) {
      out.push(<ul key={"ul" + k}>{list.map((li, j) => <li key={j}>{inline(li, k + "-" + j)}</li>)}</ul>);
      list = [];
    }
  };
  lines.forEach((raw, i) => {
    const line = raw.trim();
    if (!line) { flush(i); return; }
    if (line.startsWith("- ") || line.startsWith("• ")) { list.push(line.slice(2)); return; }
    flush(i);
    out.push(<p key={"p" + i}>{inline(line, "l" + i)}</p>);
  });
  flush(lines.length);
  return <>{out}</>;
}

const starters = [
  "What do I need to import lithium-ion batteries into India?",
  "Is imported cement required to carry the ISI mark?",
  "How do smartphones get cleared — CRS or ISI?",
  "Our steel supplier is in Vietnam. What licences apply?",
];

export default function AssistantClient({ initialQuery }: { initialQuery?: string }) {
  const [turns, setTurns] = useState<Turn[]>([]);
  const [q, setQ] = useState("");
  const [busy, setBusy] = useState(false);
  const asked = useRef(false);
  const endRef = useRef<HTMLDivElement>(null);

  const ask = async (query: string) => {
    const v = query.trim();
    if (!v || busy) return;
    setBusy(true);
    setQ("");
    setTurns((t) => [...t, { q: v }]);
    try {
      const res = await fetch("/api/assistant", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ query: v }),
      });
      const data = await res.json();
      setTurns((t) =>
        t.map((turn, i) =>
          i === t.length - 1
            ? { ...turn, a: data.answer || data.error || "Something went wrong — try again.", mode: data.mode }
            : turn
        )
      );
    } catch {
      setTurns((t) =>
        t.map((turn, i) =>
          i === t.length - 1 ? { ...turn, a: "The assistant couldn't be reached. Check your connection and try again." } : turn
        )
      );
    } finally {
      setBusy(false);
    }
  };

  useEffect(() => {
    if (initialQuery && !asked.current) {
      asked.current = true;
      ask(initialQuery);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialQuery]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [turns, busy]);

  return (
    <div>
      {turns.length === 0 && (
        <div className="ask-hints" style={{ marginBottom: 28 }}>
          {starters.map((s) => (
            <button key={s} className="chip" style={{ cursor: "pointer" }} onClick={() => ask(s)}>
              {s}
            </button>
          ))}
        </div>
      )}

      <div className="thread">
        {turns.map((t, i) => (
          <div key={i} style={{ display: "grid", gap: 10 }}>
            <div className="q-bubble">{t.q}</div>
            {t.a ? (
              <div className="answer">
                <Answer text={t.a} />
                {t.mode && (
                  <div className="mode-tag" style={{ marginTop: 12 }}>
                    {t.mode === "ai" ? "Claude · grounded in the demo dataset" : "Rule-based fallback · no API key configured"}
                  </div>
                )}
              </div>
            ) : (
              <div className="thinking">Checking the register…</div>
            )}
          </div>
        ))}
        <div ref={endRef} />
      </div>

      <div className="askbar" style={{ marginTop: turns.length ? 28 : 0, maxWidth: "100%" }}>
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && ask(q)}
          placeholder="Ask about any product you want to import…"
          aria-label="Ask the compliance assistant"
          disabled={busy}
        />
        <button className="btn btn-gold" onClick={() => ask(q)} disabled={busy}>
          {busy ? "…" : "Ask"}
        </button>
      </div>

      <p className="small mono" style={{ color: "var(--muted)", marginTop: 16 }}>
        Answers are grounded in this site&apos;s demo dataset and are not legal advice.
        For a live matter, <Link href="/contact" style={{ textDecoration: "underline" }}>speak to an expert</Link>.
      </p>
    </div>
  );
}
