import Link from "next/link";
import { SITE, SITE_NAME, CONTACT_EMAIL, orgLd, websiteLd } from "../../lib/site";

const UPDATED = "2026-12-31";
const UPDATED_TEXT = "December 31, 2026";
const TITLE = "Terms of Service · Crumbl Cookie Spoiler";
const DESC =
  "The rules for using Crumbl Cookie Spoiler: how you may use and share our content, what happens to spoiler tips you send us, and linking to our pages.";

export const metadata = {
  title: { absolute: TITLE },
  description: DESC,
  alternates: { canonical: "/terms-of-service" },
  openGraph: { type: "website", url: `${SITE}/terms-of-service`, siteName: SITE_NAME, title: TITLE, description: DESC },
  twitter: { card: "summary", title: TITLE, description: DESC },
};

const TOC = [
  ["agree", "Agreeing to these terms"],
  ["use", "Using the site"],
  ["content", "Our content"],
  ["trademarks", "Crumbl names and trademarks"],
  ["tips", "Spoiler tips and messages you send"],
  ["linking", "Linking to us and framing"],
  ["links", "Links to other websites"],
  ["liability", "Disclaimer and limitation of liability"],
  ["changes", "Changes and access"],
  ["law", "Governing law"],
  ["contact", "Contact us"],
];

function H({ n, id, children }) {
  return (
    <h2 id={id} className="policy-h">
      <span className="policy-n">{n}.</span> {children}
    </h2>
  );
}

export default function Terms() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      websiteLd,
      orgLd,
      {
        "@type": "WebPage",
        "@id": `${SITE}/terms-of-service#webpage`,
        url: `${SITE}/terms-of-service`,
        name: TITLE,
        description: DESC,
        isPartOf: { "@id": `${SITE}/#website` },
        publisher: { "@id": `${SITE}/#organization` },
        datePublished: UPDATED,
        dateModified: UPDATED,
        inLanguage: "en-US",
        breadcrumb: { "@id": `${SITE}/terms-of-service#breadcrumb` },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${SITE}/terms-of-service#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
          { "@type": "ListItem", position: 2, name: "Terms of Service", item: `${SITE}/terms-of-service` },
        ],
      },
    ],
  };

  return (
    <main className="policy">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="wrap intro">
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link> <span aria-hidden="true">›</span> <span aria-current="page">Terms of Service</span>
        </nav>
        <h1>Terms of Service</h1>
        <p className="source">
          Last updated: <time dateTime={UPDATED}>{UPDATED_TEXT}</time>
        </p>
        <p className="lead">
          These Terms of Service are the rules for using Crumbl Cookie Spoiler (crumblcookiespoiler.com). Please read them
          together with our <Link href="/privacy-policy">Privacy Policy</Link> and <Link href="/disclaimer">Disclaimer</Link>.
        </p>
        <ul className="glance" aria-label="At a glance">
          <li>
            <p className="glance-title">Fair use</p>
            <p>Read, share and link to any page. Quote a little with credit. Don't copy whole pages or scrape the site.</p>
          </li>
          <li>
            <p className="glance-title">Your tips</p>
            <p>Spoiler tips and corrections help everyone. We may use the information, but never your name without asking.</p>
          </li>
        </ul>
      </section>

      <div className="wrap policy-grid">
        <aside className="policy-toc" aria-label="On this page">
          <p className="toc-title">On this page</p>
          <ol>
            {TOC.map(([id, t]) => (
              <li key={id}>
                <a href={`#${id}`}>{t}</a>
              </li>
            ))}
          </ol>
        </aside>

        <article className="policy-body">
          <H n={1} id="agree">Agreeing to these terms</H>
          <p>
            By using this site, you agree to these terms. If you don't agree, please don't use the site. In these terms,
            "we", "us" and "our" mean Crumbl Cookie Spoiler and its author and editor, Miles Leo. "You" means anyone who
            visits or uses the site.
          </p>

          <H n={2} id="use">Using the site</H>
          <p>You may use the site for your own personal, non-commercial use. You agree not to:</p>
          <ul>
            <li>copy, scrape or download large parts of the site with bots or other automated tools, except as allowed in <a href="#content">section 3</a>,</li>
            <li>republish, sell or rent our content, or present it as your own,</li>
            <li>try to break, overload or get around the site's security,</li>
            <li>send spam, harmful code or false information through our contact form,</li>
            <li>pretend to be us, Crumbl or anyone else.</li>
          </ul>

          <H n={3} id="content">Our content</H>
          <p>
            The text, flavor descriptions, weekly lineup records, tables, spoiler labels, site design and logo on Crumbl
            Cookie Spoiler belong to us, except for names and images owned by Crumbl or others.
          </p>
          <div className="do-dont">
            <div className="do">
              <p className="dd-title">You may</p>
              <ul>
                <li>read and share any page, and link to it,</li>
                <li>quote a short part of a page (a few sentences or a single lineup) if you credit Crumbl Cookie Spoiler and link to the page.</li>
              </ul>
            </div>
            <div className="dont">
              <p className="dd-title">You may not, without our written permission</p>
              <ul>
                <li>copy whole pages or large parts of our flavor and lineup records,</li>
                <li>republish our content on another website, app or social account,</li>
                <li>sell or use our content for commercial purposes.</li>
              </ul>
            </div>
          </div>
          <p>Search engines and AI assistants are welcome to read our pages, show them in results and quote them with a link back to us.</p>

          <H n={4} id="trademarks">Crumbl names and trademarks</H>
          <p>
            Crumbl Cookie Spoiler is an independent fan site and is not affiliated with, endorsed by or sponsored by Crumbl.
            Crumbl and all flavor and product names are trademarks of their owners, used here only to identify the products
            we write about. See our <Link href="/disclaimer">Disclaimer</Link> for more.
          </p>

          <H n={5} id="tips">Spoiler tips and messages you send</H>
          <p>When you send us a spoiler tip, correction or other message:</p>
          <ul>
            <li>you confirm the information is true as far as you know, and that you're allowed to share it,</li>
            <li>you let us use the information on the site, for example to add or confirm a flavor,</li>
            <li>we will never publish your name, email or the words of your message without asking you first,</li>
            <li>we may choose not to use a tip, and we check every tip against other sources before it appears on the site.</li>
          </ul>
          <p>Please don't send anything confidential, illegal or that belongs to someone else, such as private company documents.</p>
          <p>How we handle your name and email is explained in our <Link href="/privacy-policy">Privacy Policy</Link>.</p>

          <H n={6} id="linking">Linking to us and framing</H>
          <p>
            Anyone may link to any page on our site without asking, as long as the link isn't misleading and doesn't suggest
            that we, or Crumbl, endorse you. Please don't show our pages inside a frame or iFrame on another site, or make
            them look like part of another site, without our permission. We may ask you to remove a link to our site, and you
            agree to remove it if we ask.
          </p>

          <H n={7} id="links">Links to other websites</H>
          <p>
            Our pages link to other sites, such as crumblcookies.com. We don't control them and aren't responsible for their
            content, products or privacy practices.
          </p>

          <H n={8} id="liability">Disclaimer and limitation of liability</H>
          <p>
            The site and its content are provided "as is". Our <Link href="/disclaimer">Disclaimer</Link> explains the
            limits of our spoilers, prices and nutrition information, and it is part of these terms. To the fullest extent
            allowed by law, we are not liable for any loss or damage that comes from using the site. Nothing in these terms
            limits liability that can't be limited by law, such as liability for fraud or for death or personal injury caused
            by negligence.
          </p>

          <H n={9} id="changes">Changes and access</H>
          <p>
            We may change these terms at any time. The "Last updated" date at the top shows when they last changed, and using
            the site after a change means you accept the new version. We may also change, pause or stop any part of the site,
            or block access for anyone who breaks these terms.
          </p>

          <H n={10} id="law">Governing law</H>
          <p>
            These terms are governed by the laws of the State of California, USA. Any dispute will be handled by the courts
            in Los Angeles County, California, unless the law where you live gives you the right to bring it locally.
          </p>

          <H n={11} id="contact">Contact us</H>
          <p>
            Questions about these terms, or a request to use our content: email{" "}
            <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> or use our <Link href="/contact">contact form</Link>.
          </p>
        </article>
      </div>
    </main>
  );
}
