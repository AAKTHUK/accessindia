import Link from "next/link";
import { knowledge, categoryMeta } from "@/lib/data/knowledge";

export const metadata = { title: "Knowledge library" };

const order = ["explainers", "articles", "case-studies"] as const;

export default function KnowledgePage() {
  return (
    <section className="section">
      <div className="wrap">
        <div className="crumbs"><Link href="/">Home</Link> › Knowledge</div>
        <div className="clause">Part IV · Knowledge</div>
        <h1 className="display h1" style={{ maxWidth: "18ch" }}>The reading room.</h1>
        <p className="lede" style={{ marginTop: 16 }}>
          Explainers for orientation, articles for depth, case studies for proof of method.
          Written to be read before the shipment, not after the detention memo.
        </p>

        {order.map((cat) => {
          const entries = knowledge.filter((k) => k.category === cat);
          const meta = categoryMeta[cat];
          return (
            <div key={cat} style={{ marginTop: 52 }}>
              <div className="section-head" style={{ marginBottom: 20 }}>
                <div>
                  <div className="clause">{meta.label}</div>
                  <p style={{ margin: 0, color: "var(--muted)" }}>{meta.blurb}</p>
                </div>
                <Link href={`/knowledge/${cat}`} className="see-all">All {meta.label.toLowerCase()} →</Link>
              </div>
              <div className="card-grid">
                {entries.map((e) => (
                  <Link key={e.slug} href={`/knowledge/${cat}/${e.slug}`} className="kcard">
                    <div className="meta"><span className="stamp stamp-mute">{e.tag}</span>{e.minutes} min</div>
                    <h3 className="h3">{e.title}</h3>
                    <p>{e.dek}</p>
                    <span className="go">Read →</span>
                  </Link>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
