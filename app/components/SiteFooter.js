import Link from "next/link";
import LogoStamp from "./LogoStamp";
import SocialIcon from "./SocialIcon";
import { LEGAL, SOCIAL } from "../../lib/nav";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div className="footer-col footer-about">
          <Link href="/" aria-label="Crumbl Cookie Spoiler, home">
            <LogoStamp size={72} id="footer-stamp" decorative />
          </Link>
          <p>
            <strong>Disclaimer:</strong> Crumbl Cookie Spoiler is an independent fan site that tracks Crumbl's weekly menu
            and spoilers. We are not affiliated with, endorsed by or sponsored by Crumbl. Crumbl and all flavor and product
            names belong to their owners.
          </p>
        </div>
        <nav className="footer-col footer-legal" aria-label="Legal pages">
          <p className="footer-h">Legal Pages</p>
          <ul>
            {LEGAL.map((l) => (
              <li key={l.href}>
                <Link href={l.href}>{l.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="footer-col footer-social">
          <p className="footer-h">Follow Us</p>
          <ul>
            {SOCIAL.map((s) => (
              <li key={s.name}>
                {s.url ? (
                  <a href={s.url} rel="noopener me" target="_blank" aria-label={`Crumbl Cookie Spoiler on ${s.name}`}>
                    <SocialIcon name={s.name} />
                  </a>
                ) : (
                  <span className="social-soon" title={`${s.name}: coming soon`} aria-label={`${s.name}, coming soon`}>
                    <SocialIcon name={s.name} />
                  </span>
                )}
              </li>
            ))}
          </ul>
          {SOCIAL.every((s) => !s.url) && <p className="footer-note">Our social pages are coming soon.</p>}
        </div>
      </div>
      <div className="footer-bottom">
        <div className="wrap">© {new Date().getFullYear()} crumblcookiespoiler.com · All rights reserved.</div>
      </div>
    </footer>
  );
}
