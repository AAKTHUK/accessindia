import Link from "next/link";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <div className="brand" style={{ marginBottom: 16 }}>
              <span className="brand-mark" style={{ background: "transparent", color: "var(--paper)", borderColor: "var(--paper)" }}>Āi</span>
              <span className="brand-name">
                <b style={{ color: "var(--paper)" }}>Access India</b>
                <span style={{ color: "var(--marigold)" }}>PLATFORM</span>
              </span>
            </div>
            <p style={{ fontSize: "0.88rem", color: "var(--muted-ink)", maxWidth: "34ch", margin: 0 }}>
              Gazette-grounded import intelligence for manufacturers, importers and
              Authorised Indian Representatives across BIS, FMCS and CRS.
            </p>
          </div>
          <div>
            <h4>Browse</h4>
            <ul>
              <li><Link href="/hsn">HSN chapters</Link></li>
              <li><Link href="/is">Indian Standards</Link></li>
              <li><Link href="/industry">Industry hubs</Link></li>
              <li><Link href="/assistant">AI assistant</Link></li>
            </ul>
          </div>
          <div>
            <h4>Knowledge</h4>
            <ul>
              <li><Link href="/knowledge/explainers">Explainers</Link></li>
              <li><Link href="/knowledge/articles">Articles</Link></li>
              <li><Link href="/knowledge/case-studies">Case studies</Link></li>
              <li><Link href="/knowledge">Knowledge index</Link></li>
            </ul>
          </div>
          <div>
            <h4>Company</h4>
            <ul>
              <li><Link href="/about">About the practice</Link></li>
              <li><Link href="/contact">Contact</Link></li>
              <li><a href="mailto:help@example.com">help@example.com</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-note">
          <span>© {new Date().getFullYear()} Access India Platform — demo rebuild.</span>
          <span>
            Independent portfolio rebuild created for a hiring assignment. Not affiliated with or
            endorsed by accessindiaplatform.com. All figures, client names and case studies are
            illustrative. Nothing on this site is legal advice.
          </span>
        </div>
      </div>
    </footer>
  );
}
