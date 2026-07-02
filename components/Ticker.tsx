import { chapters, sampleLines } from "@/lib/data/chapters";

export default function Ticker() {
  const items = Object.entries(sampleLines).flatMap(([num, lines]) =>
    lines.map((l) => ({
      num,
      code: l.code,
      desc: l.desc,
      regime: l.regime,
      title: chapters.find((c) => c.num === num)?.title || "",
    }))
  );
  const track = [...items, ...items]; // duplicated for a seamless loop

  return (
    <div className="ticker" aria-hidden="true">
      <div className="ticker-track">
        {track.map((it, i) => (
          <span className="ticker-item" key={i}>
            <b>{it.code}</b> {it.desc}
            <span className={it.regime.includes("CRS") ? "stamp stamp-gold" : "stamp"}>{it.regime}</span>
          </span>
        ))}
      </div>
    </div>
  );
}
