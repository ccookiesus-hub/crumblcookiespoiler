import Link from "next/link";
import LogoStamp from "./LogoStamp";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-inner">
        <LogoStamp size={64} id="footer-stamp" decorative />
        <div>
          <p className="footer-name">Crumbl Cookie Spoiler</p>
          <p>
            An independent fan site that tracks Crumbl's weekly menu and spoilers. Not affiliated with, endorsed by or
            sponsored by Crumbl. Crumbl and all flavor and product names belong to their owners.
          </p>
          <nav className="footer-links" aria-label="Site">
            <Link href="/">Home</Link>
            <Link href="/about">About</Link>
            <Link href="/contact">Contact</Link>
            <Link href="/privacy-policy">Privacy Policy</Link>
            <Link href="/disclaimer">Disclaimer</Link>
            <Link href="/terms-of-service">Terms of Service</Link>
          </nav>
          <p>© {new Date().getFullYear()} crumblcookiespoiler.com</p>
        </div>
      </div>
    </footer>
  );
}
