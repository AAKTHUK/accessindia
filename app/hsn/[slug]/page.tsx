import Link from "next/link";
import { notFound } from "next/navigation";
import { chapters, getChapter, sampleLines } from "@/lib/data/chapters";
import { standards } from "@/lib/data/standards";

export function generateStaticParams() {
  return chapters.map((c) => ({ slug: c.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const c = getChapter(params.slug);
  return { title: c ? `Chapter ${c.num} — ${c.title}` : "Chapter" };
}

export default function ChapterPage({ params }: { params: { slug: string } }) {
  const c = getChapter(params.slug);
  if (!c) notFound();

  const lines = sampleLines[c.num] || [];
  const related = standards.filter((s) => s.chapter === c.num);
  const idx = chapters.findIndex((x) => x.num === c.num);
  const prev = chapters[idx - 1];
  const next = chapters[idx + 1];

  return (
    <section className="section">
      <div className="wrap">
        <div className="crumbs">
          <Link href="/">Home</Link> › <Link href="/hsn">HSN</Link> › Chapter {c.num}
        </div>
        <div className="clause">Chapter {c.num}</div>
        <h1 className="display h1" style={{ maxWidth: "24ch" }}>{c.title}</h1>

        <div className="stats" style={{ margin: "34px 0" }}>
          <div className="stat"><b>{c.lines}</b><span>tariff lines (demo)</span></div>
          <div className="stat"><b>{c.qco}</b><span>under BIS QCO (demo)</span></div>
          <div className="stat"><b>{c.std}</b><span>Indian Standards</span></div>
          <div className="stat">
            <b>{c.qco > 0 ? "Active" : "None"}</b>
            <span>QCO status in demo data</span>
          </div>
        </div>

        <div className="two-col">
          <div>
            <div className="rule-block" style={{ marginBottom: 28 }}>
              <div className="clause" style={{ marginBottom: 10 }}>Regulatory picture</div>
              <p style={{ margin: 0 }}>
                {c.note ||
                  (c.qco > 0
                    ? `Parts of Chapter ${c.num} are notified under BIS Quality Control Orders in this demo dataset. Coverage is defined line by line — confirm your exact 8-digit heading against the current gazette notification before contracting or shipping.`
                    : `No BIS QCO coverage is recorded for Chapter ${c.num} in this demo dataset. Other regimes — DGFT import policy, PGA clearances, labelling — may still apply; classify first and verify against the current notifications.`)}
              </p>
            </div>

            {lines.length > 0 && (
              <>
                <div className="clause">Notable lines in this chapter</div>
                <div className="ledger" style={{ marginBottom: 28 }}>
                  {lines.map((l) => (
                    <div key={l.code} className="ledger-row">
                      <span className="ledger-num">{l.code}</span>
                      <span>
                        <span className="ledger-title" style={{ display: "block" }}>{l.desc}</span>
                        <span style={{ color: "var(--muted)", fontSize: "0.88rem" }}>
                          {l.order} · {l.standards.join(", ")}. {l.note}
                        </span>
                      </span>
                      <span className="ledger-meta">
                        <span className={l.regime.includes("CRS") ? "stamp stamp-gold" : "stamp"}>{l.regime}</span>
                      </span>
                    </div>
                  ))}
                </div>
              </>
            )}

            {related.length > 0 && (
              <>
                <div className="clause">Indian Standards mapped here</div>
                <div className="ledger">
                  {related.map((s) => (
                    <div key={s.code} className="ledger-row">
                      <span className="ledger-num">{s.code.split(" ")[0]} {s.code.split(" ")[1] || ""}</span>
                      <span className="ledger-title">{s.title}</span>
                      <span className="ledger-meta"><span className="stamp stamp-mute">{s.scheme}</span></span>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>

          <aside style={{ display: "grid", gap: 16 }}>
            <div className="rule-block">
              <div className="clause" style={{ marginBottom: 10 }}>Need a steer?</div>
              <p style={{ marginTop: 0, fontSize: "0.92rem", color: "var(--muted)" }}>
                Ask the assistant about a specific product in this chapter, or take it to counsel.
              </p>
              <div style={{ display: "grid", gap: 10 }}>
                <Link href={`/assistant?q=${encodeURIComponent("importing products under HSN chapter " + c.num + " (" + c.title + ")")}`} className="btn btn-gold" style={{ justifyContent: "center" }}>Ask the AI assistant</Link>
                <Link href="/contact" className="btn btn-line" style={{ justifyContent: "center" }}>Speak to an expert</Link>
              </div>
            </div>
            <div className="rule-block">
              <div className="clause" style={{ marginBottom: 10 }}>Nearby chapters</div>
              <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gap: 10, fontSize: "0.9rem" }}>
                {prev && <li><Link href={`/hsn/${prev.slug}`}>← Ch {prev.num} · {prev.title}</Link></li>}
                {next && <li><Link href={`/hsn/${next.slug}`}>Ch {next.num} · {next.title} →</Link></li>}
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
