import Link from "next/link";
import { industries } from "@/lib/data/industries";

export const metadata = { title: "Industry hubs" };

export default function IndustryPage() {
  return (
    <section className="section">
      <div className="wrap">
        <div className="crumbs"><Link href="/">Home</Link> › Industries</div>
        <div className="clause">Part III · Industries</div>
        <h1 className="display h1" style={{ maxWidth: "18ch" }}>Fifteen hubs, one regime each.</h1>
        <p className="lede" style={{ marginTop: 16 }}>
          Every sector meets a different mix of regulators. Start from your industry to see the
          chapters, schemes and agencies that actually decide your shipment.
        </p>

        <div className="card-grid" style={{ marginTop: 36 }}>
          {industries.map((i, idx) => (
            <Link key={i.slug} href={`/industry/${i.slug}`} className="kcard">
              <div className="meta">
                <span className="mono">{String(idx + 1).padStart(2, "0")}</span>
                <span>{i.regimes[0]}</span>
              </div>
              <h3 className="h3">{i.name}</h3>
              <p>{i.blurb}</p>
              <span className="go">Open hub →</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
