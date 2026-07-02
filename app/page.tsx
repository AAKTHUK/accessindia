import Link from "next/link";
import AskBar from "@/components/AskBar";
import Ticker from "@/components/Ticker";
import { tariffTotals } from "@/lib/data/chapters";
import { industries } from "@/lib/data/industries";
import { getEntries } from "@/lib/data/knowledge";

const wordmarks = [
  "MERIDIAN STEEL", "ZENKA ELECTRONICS", "KAVERI POLYMERS", "NORDWERK", "HELIOWATT",
  "TRIVENI TEXTILES", "ORVIA FOOTWEAR", "BLUEKITE TOYS", "GRANITEX", "AQUAMETRIC",
  "SAKURA TOOLING", "VOLTIQUE",
];

export default function Home() {
  const explainers = getEntries("explainers");
  const articles = getEntries("articles").slice(0, 3);
  const cases = getEntries("case-studies");
  const featured = industries.slice(0, 5);

  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <div className="clause">Part I · The register</div>
            <h1 className="display h1">India&rsquo;s import compliance, simplified.</h1>
            <p className="lede" style={{ marginTop: 18 }}>
              Gazette-grounded intelligence for every tariff line — BIS Quality Control Orders,
              FMCS and CRS, and the PGA regimes that decide whether a consignment clears.
            </p>
            <AskBar />
            <div className="ask-hints" style={{ marginTop: 22 }}>
              {featured.map((i) => (
                <Link key={i.slug} href={`/industry/${i.slug}`} className="chip">{i.name}</Link>
              ))}
            </div>
          </div>
          <div className="hero-side">
            <div className="hero-fact"><b>{tariffTotals.chapters}</b><span>tariff chapters mapped</span></div>
            <div className="hero-fact"><b>{tariffTotals.lines.toLocaleString("en-IN")}</b><span>demo tariff lines indexed</span></div>
            <div className="hero-fact"><b>{tariffTotals.qco.toLocaleString("en-IN")}</b><span>lines flagged under BIS QCO</span></div>
            <div className="hero-fact"><b>46+</b><span>jurisdictions reached via FMCS</span></div>
          </div>
        </div>
      </section>

      <Ticker />

      <section className="section-tight">
        <div className="wrap">
          <div className="clause">Trusted-by · Illustrative</div>
          <div className="marks">
            {wordmarks.map((w) => <span key={w}>{w}</span>)}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="section-head">
            <div>
              <div className="clause">Part II · Coverage</div>
              <h2 className="display h2">The whole tariff, one ledger.</h2>
            </div>
            <Link href="/hsn" className="see-all">Browse all chapters →</Link>
          </div>
          <div className="stats">
            <div className="stat"><b>{tariffTotals.chapters}</b><span>HSN chapters</span></div>
            <div className="stat"><b>{tariffTotals.lines.toLocaleString("en-IN")}</b><span>tariff lines (demo)</span></div>
            <div className="stat"><b>{tariffTotals.qco.toLocaleString("en-IN")}</b><span>under BIS QCO (demo)</span></div>
            <div className="stat"><b>{tariffTotals.std}</b><span>Indian Standards mapped</span></div>
            <div className="stat"><b>15</b><span>industry hubs</span></div>
          </div>
        </div>
      </section>

      <section className="section on-ink">
        <div className="wrap">
          <div className="section-head">
            <div>
              <div className="clause">Part III · Explainers</div>
              <h2 className="display h2">Start with the questions everyone asks.</h2>
            </div>
            <Link href="/knowledge/explainers" className="see-all" style={{ color: "var(--marigold)", borderColor: "var(--marigold)" }}>All explainers →</Link>
          </div>
          <div className="ledger">
            {explainers.map((e, i) => (
              <Link key={e.slug} href={`/knowledge/explainers/${e.slug}`} className="ledger-row">
                <span className="ledger-num">{String(i + 1).padStart(2, "0")}</span>
                <span>
                  <span className="ledger-title" style={{ display: "block" }}>{e.title}</span>
                  <span style={{ color: "var(--muted-ink)", fontSize: "0.88rem" }}>{e.dek}</span>
                </span>
                <span className="ledger-meta"><span className="stamp stamp-gold">{e.tag}</span>{e.minutes} min</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <div>
              <div className="clause">Part IV · In practice</div>
              <h2 className="display h2">How the regime behaves at the port.</h2>
            </div>
            <Link href="/knowledge/articles" className="see-all">All articles →</Link>
          </div>
          <div className="card-grid">
            {articles.map((a) => (
              <Link key={a.slug} href={`/knowledge/articles/${a.slug}`} className="kcard">
                <div className="meta"><span className="stamp stamp-mute">{a.tag}</span>{a.minutes} min read</div>
                <h3 className="h3">{a.title}</h3>
                <p>{a.dek}</p>
                <span className="go">Read →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="section-head">
            <div>
              <div className="clause">Part V · Case files</div>
              <h2 className="display h2">Difficult matters, resolved.</h2>
            </div>
            <Link href="/knowledge/case-studies" className="see-all">All case studies →</Link>
          </div>
          <div className="card-grid">
            {cases.map((c) => (
              <Link key={c.slug} href={`/knowledge/case-studies/${c.slug}`} className="kcard">
                <div className="meta"><span className="stamp stamp-alert">{c.tag}</span>{c.minutes} min</div>
                <h3 className="h3">{c.title}</h3>
                <p>{c.dek}</p>
                <span className="go">Read →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section on-ink">
        <div className="wrap" style={{ display: "grid", gap: 22, justifyItems: "start" }}>
          <div className="clause">Regulatory practice · Since 2000</div>
          <h2 className="display h2" style={{ maxWidth: "22ch" }}>A reading room you can act on.</h2>
          <p className="lede">
            Take a question about your HSN, your standard, your supplier or your shipment —
            to the AI assistant in seconds, or to regulatory counsel when the stakes demand it.
          </p>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            <Link href="/assistant" className="btn btn-gold">Try the AI assistant</Link>
            <Link href="/contact" className="btn btn-line">Speak to an expert</Link>
          </div>
        </div>
      </section>
    </>
  );
}
