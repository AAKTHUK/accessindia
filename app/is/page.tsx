import Link from "next/link";
import { standards } from "@/lib/data/standards";
import { chapters } from "@/lib/data/chapters";

export const metadata = { title: "Indian Standards" };

export default function IsPage() {
  return (
    <section className="section">
      <div className="wrap">
        <div className="crumbs"><Link href="/">Home</Link> › Standards</div>
        <div className="clause">Part II · Standards</div>
        <h1 className="display h1" style={{ maxWidth: "20ch" }}>The standards behind the marks.</h1>
        <p className="lede" style={{ marginTop: 16 }}>
          A working selection of Indian Standards that anchor mandatory certification —
          each mapped to its tariff chapter and conformity route (ISI/FMCS licensing or CRS registration).
        </p>

        <div className="ledger" style={{ marginTop: 36 }}>
          {standards.map((s) => {
            const ch = chapters.find((c) => c.num === s.chapter);
            return (
              <div key={s.code} className="ledger-row">
                <span className="ledger-num">{s.code}</span>
                <span>
                  <span className="ledger-title" style={{ display: "block" }}>{s.title}</span>
                  {ch && (
                    <Link href={`/hsn/${ch.slug}`} style={{ color: "var(--muted)", fontSize: "0.86rem" }}>
                      Chapter {ch.num} · {ch.title}
                    </Link>
                  )}
                </span>
                <span className="ledger-meta">
                  <span className={s.scheme === "CRS" ? "stamp stamp-gold" : "stamp"}>{s.scheme}</span>
                  <span>{s.area}</span>
                </span>
              </div>
            );
          })}
        </div>

        <p className="small mono" style={{ color: "var(--muted)", marginTop: 26 }}>
          Standard numbers and subjects are public; scheme notes are simplified for this demo.
          Always confirm the notified edition and amendment status with BIS.
        </p>
      </div>
    </section>
  );
}
