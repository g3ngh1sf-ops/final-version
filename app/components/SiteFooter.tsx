import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-inner">
        <p>Leonida Field Notes · An independent fan page</p>
        <p><Link href="/about">About</Link><span aria-hidden="true"> · </span><Link href="/contact">Contact</Link></p>
      </div>
    </footer>
  );
}
