import Link from "next/link";

export const metadata = { title: "About the practice" };

export default function AboutPage() {
  return (
    <section className="section">
      <div className="wrap" style={{ maxWidth: 860 }}>
        <div className="crumbs"><Link href="/">Home</Link> › About</div>
        <div className="clause">The practice</div>
        <h1 className="display h1" style={{ maxWidth: "16ch" }}>Built like a register, read like a briefing.</h1>
        <div className="prose" style={{ marginTop: 36 }}>
          <p>
            Access India Platform (this demo rebuild) models a simple idea: import compliance in
            India is knowable, line by line, if someone does the unglamorous work of reading
            gazette notifications and mapping them onto the tariff. The site pairs a browsable
            register — chapters, standards, industry hubs — with a knowledge library written for
            the person who has to make a shipping decision this quarter.
          </p>
          <p>
            The AI assistant is the newest layer. It answers questions by retrieving from the same
            dataset the pages are built from, so its claims are checkable against the register
            rather than conjured. Where the dataset runs out, it says so — the honest failure mode
            for a compliance tool.
          </p>
          <p>
            Everything here is a demonstration: counts are illustrative, case studies are fictional
            composites, and nothing constitutes legal advice. The architecture, however, is real —
            a statically generated Next.js application with a serverless AI endpoint, deployable in
            minutes and extendable to a live gazette-fed dataset.
          </p>
        </div>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 36 }}>
          <Link href="/assistant" className="btn btn-gold">Try the assistant</Link>
          <Link href="/hsn" className="btn btn-line">Browse the register</Link>
        </div>
      </div>
    </section>
  );
}
