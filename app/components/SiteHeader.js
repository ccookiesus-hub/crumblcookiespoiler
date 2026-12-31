import Link from "next/link";
import LogoStamp from "./LogoStamp";

export default function SiteHeader() {
  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <Link href="/" className="brand" aria-label="Crumbl Cookie Spoiler, home">
          <LogoStamp size={48} id="header-stamp" decorative />
          <span className="brand-name">Crumbl Cookie Spoiler</span>
        </Link>
        <nav className="nav" aria-label="Site">
          <a href="/">Home</a>
          <a href="/about">About</a>
          <a href="/contact">Contact</a>
        </nav>
      </div>
    </header>
  );
}
