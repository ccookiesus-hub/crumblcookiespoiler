import Link from "next/link";
import LogoStamp from "./LogoStamp";

export default function SiteHeader() {
  return (
    <header className="site-header">
      <Link href="/" className="brand" aria-label="Crumbl Cookie Spoiler, home">
        <LogoStamp size={56} id="header-stamp" decorative />
        <span className="brand-name">Crumbl Cookie Spoiler</span>
      </Link>
    </header>
  );
}
