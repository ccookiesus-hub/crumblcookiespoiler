import Link from "next/link";
import LogoStamp from "./LogoStamp";
import HeaderNav from "./HeaderNav";

export default function SiteHeader() {
  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <Link href="/" className="brand" aria-label="Crumbl Cookie Spoiler, home">
          <LogoStamp size={56} id="header-stamp" decorative />
        </Link>
        <HeaderNav />
      </div>
    </header>
  );
}
