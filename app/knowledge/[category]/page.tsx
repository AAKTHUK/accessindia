import Link from "next/link";
import { notFound } from "next/navigation";
import { getEntries, categoryMeta } from "@/lib/data/knowledge";

const cats = ["explainers", "articles", "case-studies"];

export function generateStaticParams() {
  return cats.map((category) => ({ category }));
}

export function generateMetadata({ params }: { params: { category: string } }) {
  const meta = categoryMeta[params.category];
  return { title: meta ? meta.label : "Knowledge" };
}

export default function CategoryPage({ params }: { params: { category: string } }) {
  const meta = categoryMeta[params.category];
  if (!meta) notFound();
  const entries = getEntries(params.category);

  return (
    <section className="section">
      <div className="wrap">
        <div className="crumbs">
          <Link href="/">Home</Link> › <Link href="/knowledge">Knowledge</Link> › {meta.label}
        </div>
        <div className="clause">Knowledge · {meta.label}</div>
        <h1 className="display h1" style={{ maxWidth: "18ch" }}>{meta.label}</h1>
        <p className="lede" style={{ marginTop: 16 }}>{meta.blurb}</p>

        <div className="ledger" style={{ marginTop: 36 }}>
          {entries.map((e, i) => (
            <Link key={e.slug} href={`/knowledge/${params.category}/${e.slug}`} className="ledger-row">
              <span className="ledger-num">{String(i + 1).padStart(2, "0")}</span>
              <span>
                <span className="ledger-title" style={{ display: "block" }}>{e.title}</span>
                <span style={{ color: "var(--muted)", fontSize: "0.9rem" }}>{e.dek}</span>
              </span>
              <span className="ledger-meta"><span className="stamp stamp-mute">{e.tag}</span>{e.minutes} min</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
