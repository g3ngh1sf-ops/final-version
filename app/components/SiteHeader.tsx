import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="wrap topbar">
      <Link className="brand" href="/" aria-label="Leonida Field Notes home">
        <span className="brand-mark" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none">
            <path d="M5 18 12 5l7 13M8 13h8" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        <span>LEONIDA FIELD NOTES</span>
      </Link>
      <nav className="topnav" aria-label="Main navigation">
        <Link href="/#story">The story</Link>
        <Link href="/#launch">Release details</Link>
        <Link href="/about">About</Link>
        <Link className="nav-contact" href="/contact">Contact</Link>
      </nav>
    </header>
  );
}
