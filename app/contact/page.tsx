"use client";

import { useState } from "react";
import Link from "next/link";

export default function ContactPage() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", topic: "BIS / QCO coverage", message: "" });

  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm({ ...form, [k]: e.target.value });

  return (
    <section className="section">
      <div className="wrap two-col">
        <div>
          <div className="crumbs"><Link href="/">Home</Link> › Contact</div>
          <div className="clause">Speak to an expert</div>
          <h1 className="display h1" style={{ maxWidth: "14ch" }}>Bring the file.</h1>
          <p className="lede" style={{ margin: "16px 0 34px" }}>
            HSN, standard, supplier, shipment — a fifteen-minute call with the facts on the table
            beats a week of forwarding PDFs.
          </p>

          {sent ? (
            <div className="rule-block" style={{ borderLeft: "3px solid var(--stamp)" }}>
              <div className="clause" style={{ marginBottom: 10, color: "var(--stamp)" }}>Received</div>
              <p style={{ margin: 0 }}>
                Thanks, {form.name || "there"} — in a live deployment this would reach counsel with
                your details. This demo build doesn&rsquo;t transmit anything.
              </p>
            </div>
          ) : (
            <div style={{ maxWidth: 520 }}>
              <div className="field">
                <label htmlFor="c-name">Name</label>
                <input id="c-name" value={form.name} onChange={set("name")} placeholder="Your name" />
              </div>
              <div className="field">
                <label htmlFor="c-email">Work email</label>
                <input id="c-email" type="email" value={form.email} onChange={set("email")} placeholder="you@company.com" />
              </div>
              <div className="field">
                <label htmlFor="c-topic">Topic</label>
                <select id="c-topic" value={form.topic} onChange={set("topic")}>
                  <option>BIS / QCO coverage</option>
                  <option>FMCS licensing</option>
                  <option>CRS registration</option>
                  <option>Consignment detained at port</option>
                  <option>Other PGA (CDSCO / FSSAI / WPC / BEE)</option>
                </select>
              </div>
              <div className="field">
                <label htmlFor="c-msg">What&rsquo;s the situation?</label>
                <textarea id="c-msg" rows={5} value={form.message} onChange={set("message")} placeholder="Product, HSN if known, supplier country, and where things stand." />
              </div>
              <button className="btn" onClick={() => setSent(true)}>Send enquiry</button>
            </div>
          )}
        </div>

        <aside style={{ display: "grid", gap: 16, alignSelf: "start", marginTop: 60 }}>
          <div className="rule-block">
            <div className="clause" style={{ marginBottom: 10 }}>Faster route</div>
            <p style={{ marginTop: 0, fontSize: "0.92rem", color: "var(--muted)" }}>
              For orientation on a product, the AI assistant answers in seconds.
            </p>
            <Link href="/assistant" className="btn btn-gold" style={{ justifyContent: "center", width: "100%" }}>Ask the AI assistant</Link>
          </div>
          <div className="rule-block">
            <div className="clause" style={{ marginBottom: 10 }}>Demo note</div>
            <p style={{ margin: 0, fontSize: "0.88rem", color: "var(--muted)" }}>
              This form is illustrative and does not send data anywhere. In production it would
              post to a CRM or inbox integration.
            </p>
          </div>
        </aside>
      </div>
    </section>
  );
}
