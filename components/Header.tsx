"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/hsn", label: "HSN" },
  { href: "/is", label: "Standards" },
  { href: "/industry", label: "Industries" },
  { href: "/knowledge", label: "Knowledge" },
  { href: "/assistant", label: "Assistant" },
  { href: "/about", label: "About" },
];

export default function Header() {
  const pathname = usePathname();
  return (
    <header className="site-header">
      <div className="wrap bar">
        <Link href="/" className="brand" aria-label="Access India Platform — home">
          <span className="brand-mark">Āi</span>
          <span className="brand-name">
            <b>Access India</b>
            <span>PLATFORM</span>
          </span>
        </Link>
        <nav className="nav" aria-label="Primary">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className={pathname.startsWith(l.href) ? "active" : ""}>
              {l.label}
            </Link>
          ))}
        </nav>
        <Link href="/contact" className="btn header-cta">Speak to an expert</Link>
      </div>
    </header>
  );
}
