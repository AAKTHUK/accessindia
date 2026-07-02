"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

const hints = ["lithium-ion batteries", "HR steel coil", "kids' toys", "split ACs", "safety glass"];

export default function AskBar() {
  const [q, setQ] = useState("");
  const router = useRouter();

  const go = (query: string) => {
    const v = query.trim();
    if (v) router.push(`/assistant?q=${encodeURIComponent(v)}`);
  };

  return (
    <div>
      <div className="askbar">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && go(q)}
          placeholder="What do I need to import ______ into India?"
          aria-label="Ask the compliance assistant"
        />
        <button className="btn btn-gold" onClick={() => go(q)}>Ask AI</button>
      </div>
      <div className="ask-hints">
        {hints.map((h) => (
          <Link key={h} href={`/assistant?q=${encodeURIComponent(h)}`} className="chip">
            {h}
          </Link>
        ))}
      </div>
    </div>
  );
}
