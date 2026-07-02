import Link from "next/link";
import { notFound } from "next/navigation";
import { knowledge, getEntry, categoryMeta, getEntries } from "@/lib/data/knowledge";

export function generateStaticParams() {
  return knowledge.map((k) => ({ category: k.category, slug: k.slug }));
}

export function generateMetadata({ params }: { params: { category: string; slug: string } }) {
  const e = getEntry(params.category, params.slug);
  return { title: e ? e.title : "Knowledge" };
}

export default function EntryPage({ params }: { params: { category: string; slug: string } }) {
  const e = getEntry(params.category, params.slug);
  if (!e) notFound();
  const meta = categoryMeta[e.category];
  const more = getEntries(e.category).filter((x) => x.slug !== e.slug).slice(0, 2);

  return (
    <article className="section">
      <div className="wrap">
        <div className="crumbs">
          <Link href="/">Home</Link> › <Link href="/knowledge">Knowledge</Link> ›{" "}
          <Link href={`/knowledge/${e.category}`}>{meta.label}</Link>
        </div>
        <div className="clause">{meta.label} · {e.tag} · {e.minutes} min</div>
        <h1 className="display h1" style={{ maxWidth: "22ch" }}>{e.title}</h1>
        <p className="lede" style={{ marginTop: 16 }}>{e.dek}</p>

        <div className="prose" style={{ marginTop: 40 }}>
          {e.body.map((p, i) => <p key={i}>{p}</p>)}
        </div>

        <div className="rule-block" style={{ marginTop: 44, borderLeft: "3px solid var(--marigold)", maxWidth: 640 }}>
          <div className="clause" style={{ marginBottom: 10 }}>Act on it</div>
          <p style={{ marginTop: 0, fontSize: "0.94rem" }}>
            Facing this on a live matter? Ask the assistant for orientation, or bring it to counsel.
          </p>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            <Link href={`/assistant?q=${encodeURIComponent(e.title)}`} className="btn btn-gold">Ask the AI assistant</Link>
            <Link href="/contact" className="btn btn-line">Speak to an expert</Link>
          </div>
        </div>

        {more.length > 0 && (
          <div style={{ marginTop: 52 }}>
            <div className="clause">More {meta.label.toLowerCase()}</div>
            <div className="card-grid">
              {more.map((m) => (
                <Link key={m.slug} href={`/knowledge/${m.category}/${m.slug}`} className="kcard">
                  <div className="meta"><span className="stamp stamp-mute">{m.tag}</span>{m.minutes} min</div>
                  <h3 className="h3">{m.title}</h3>
                  <span className="go">Read →</span>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </article>
  );
}
