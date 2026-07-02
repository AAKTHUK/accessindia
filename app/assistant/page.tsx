import Link from "next/link";
import AssistantClient from "@/components/AssistantClient";

export const metadata = { title: "AI compliance assistant" };

export default function AssistantPage({ searchParams }: { searchParams: { q?: string } }) {
  return (
    <section className="section">
      <div className="wrap" style={{ maxWidth: 860 }}>
        <div className="crumbs"><Link href="/">Home</Link> › Assistant</div>
        <div className="clause">AI · Grounded answers</div>
        <h1 className="display h1" style={{ maxWidth: "16ch" }}>Ask the register.</h1>
        <p className="lede" style={{ margin: "16px 0 34px" }}>
          Describe a product. The assistant matches it against the tariff dataset on this site and
          answers with likely classification, mandatory certifications, and next steps.
        </p>
        <AssistantClient initialQuery={searchParams.q} />
      </div>
    </section>
  );
}
