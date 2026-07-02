import Link from "next/link";
import ChapterBrowser from "@/components/ChapterBrowser";
import { chapters, tariffTotals } from "@/lib/data/chapters";

export const metadata = { title: "HSN chapters" };

export default function HsnPage() {
  return (
    <section className="section">
      <div className="wrap">
        <div className="crumbs"><Link href="/">Home</Link> › HSN</div>
        <div className="clause">Part I · Tariff</div>
        <h1 className="display h1" style={{ maxWidth: "18ch" }}>Every chapter of the tariff.</h1>
        <p className="lede" style={{ marginTop: 16 }}>
          Each imported product classifies against an 8-digit HSN code. Browse by chapter to see
          BIS Quality Control Order coverage and PGA touchpoints — or filter for your product.
        </p>

        <div className="stats" style={{ margin: "36px 0" }}>
          <div className="stat"><b>{tariffTotals.chapters}</b><span>chapters</span></div>
          <div className="stat"><b>{tariffTotals.lines.toLocaleString("en-IN")}</b><span>tariff lines (demo)</span></div>
          <div className="stat"><b>{tariffTotals.qco.toLocaleString("en-IN")}</b><span>lines under BIS QCO (demo)</span></div>
          <div className="stat"><b>{tariffTotals.std}</b><span>Indian Standards mapped</span></div>
        </div>

        <ChapterBrowser chapters={chapters} />

        <p className="small mono" style={{ color: "var(--muted)", marginTop: 26 }}>
          Chapter headings follow the public HS nomenclature. Counts are illustrative demo values —
          verify against current gazette notifications before acting.
        </p>
      </div>
    </section>
  );
}
