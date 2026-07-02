import Link from "next/link";
import { notFound } from "next/navigation";
import { industries, getIndustry } from "@/lib/data/industries";
import { chapters } from "@/lib/data/chapters";

export function generateStaticParams() {
  return industries.map((i) => ({ slug: i.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const i = getIndustry(params.slug);
  return { title: i ? `${i.name} — industry hub` : "Industry" };
}

export default function IndustryDetail({ params }: { params: { slug: string } }) {
  const ind = getIndustry(params.slug);
  if (!ind) notFound();

  const chs = ind.chapters
    .map((n) => chapters.find((c) => c.num === n))
    .filter(Boolean) as typeof chapters;

  return (
    <section className="section">
      <div className="wrap">
        <div className="crumbs">
          <Link href="/">Home</Link> › <Link href="/industry">Industries</Link> › {ind.name}
        </div>
        <div className="clause">Industry hub</div>
        <h1 className="display h1" style={{ maxWidth: "18ch" }}>{ind.name}</h1>
        <p className="lede" style={{ marginTop: 16 }}>{ind.blurb}</p>

        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", margin: "24px 0 36px" }}>
          {ind.regimes.map((r) => <span key={r} className="stamp stamp-gold">{r}</span>)}
        </div>

        <div className="two-col">
          <div>
            <div className="clause">Tariff chapters in play</div>
            <div className="ledger" style={{ marginBottom: 30 }}>
              {chs.map((c) => (
                <Link key={c.num} href={`/hsn/${c.slug}`} className="ledger-row">
                  <span className="ledger-num">Ch {c.num}</span>
                  <span className="ledger-title">{c.title}</span>
                  <span className="ledger-meta">
                    {c.qco > 0 ? <span className="stamp">QCO · {c.qco}</span> : <span className="stamp stamp-mute">No QCO</span>}
                  </span>
                </Link>
              ))}
            </div>
          </div>
          <aside style={{ display: "grid", gap: 16 }}>
            <div className="rule-block" style={{ borderLeft: "3px solid var(--marigold)" }}>
              <div className="clause" style={{ marginBottom: 10 }}>Watch for</div>
              <p style={{ margin: 0, fontSize: "0.94rem" }}>{ind.watch}</p>
            </div>
            <div className="rule-block">
              <div className="clause" style={{ marginBottom: 10 }}>Take it further</div>
              <div style={{ display: "grid", gap: 10 }}>
                <Link href={`/assistant?q=${encodeURIComponent("compliance requirements for importing " + ind.name + " products into India")}`} className="btn btn-gold" style={{ justifyContent: "center" }}>Ask the AI assistant</Link>
                <Link href="/contact" className="btn btn-line" style={{ justifyContent: "center" }}>Speak to an expert</Link>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
