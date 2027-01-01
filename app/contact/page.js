import Link from "next/link";
import ContactForm from "./ContactForm";
import { SITE, SITE_NAME, CONTACT_EMAIL, WEB3FORMS_KEY, AUTHOR, orgLd, personLd, websiteLd } from "../../lib/site";

const UPDATED = "2026-12-31";
const TITLE = "Contact Crumbl Cookie Spoiler: Corrections, Tips & Questions";
const DESC =
  "Email Crumbl Cookie Spoiler at ccookiesus@gmail.com or use our form to send a correction, a spoiler tip or a business inquiry. We reply within 48 hours.";

export const metadata = {
  title: { absolute: TITLE },
  description: DESC,
  alternates: { canonical: "/contact" },
  openGraph: { type: "website", url: `${SITE}/contact`, siteName: SITE_NAME, title: TITLE, description: DESC, images: [{ url: "/logo.png", width: 512, height: 512, alt: "Crumbl Cookie Spoiler logo" }] },
  twitter: { card: "summary", title: TITLE, description: DESC },
};

const HELP = [
  { t: "Corrections", d: "Spotted a wrong flavor, price, date or calorie figure? Tell us the page and what's wrong." },
  { t: "Spoiler tips", d: "Seen next week's lineup somewhere? Send the link or where you saw it. We never name you without asking." },
  { t: "Feedback", d: "Ideas for the site, a flavor page you'd like to see, or anything that's hard to find." },
  { t: "Business and advertising", d: "Partnership or advertising questions. Ads never change what we write." },
];

const FAQS = [
  {
    q: "Can you help with my Crumbl order, refund or gift card?",
    a: "No. We are an independent fan site, not Crumbl, so we can't see or change orders, refunds, rewards or gift cards. Contact Crumbl through the Crumbl app or crumblcookies.com.",
  },
  {
    q: "How fast will you reply?",
    a: "We usually reply within 48 hours, Monday to Friday. Messages sent on the weekend are answered on Monday.",
  },
  {
    q: "How do I send a spoiler tip?",
    a: "Choose \"Spoiler tip\" in the form and add a link or tell us where you saw it. We check every tip against other sources before it goes on the site, and we never publish your name without asking.",
  },
  {
    q: "I found a mistake. What happens next?",
    a: "We check your report against a source. If it's confirmed, we fix the page and update its \"last updated\" date.",
  },
];

export default function Contact() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      websiteLd,
      {
        ...orgLd,
        contactPoint: [
          {
            "@type": "ContactPoint",
            contactType: "editorial",
            email: CONTACT_EMAIL,
            areaServed: "US",
            availableLanguage: "English",
          },
        ],
      },
      personLd,
      {
        "@type": "ContactPage",
        "@id": `${SITE}/contact#webpage`,
        url: `${SITE}/contact`,
        name: TITLE,
        description: DESC,
        isPartOf: { "@id": `${SITE}/#website` },
        about: { "@id": `${SITE}/#organization` },
        dateModified: UPDATED,
        inLanguage: "en-US",
        breadcrumb: { "@id": `${SITE}/contact#breadcrumb` },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${SITE}/contact#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
          { "@type": "ListItem", position: 2, name: "Contact", item: `${SITE}/contact` },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${SITE}/contact#faq`,
        mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
    ],
  };

  return (
    <main className="contact-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="wrap intro">
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link> <span aria-hidden="true">›</span> <span aria-current="page">Contact</span>
        </nav>
        <h1>Contact Crumbl Cookie Spoiler</h1>
        <p className="lead">
          Questions, corrections or spoiler tips? Email us at{" "}
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> or use the form below. We usually reply within 48
          hours, Monday to Friday.
        </p>
      </section>

      <section className="wrap contact-grid" aria-label="Ways to reach us">
        <div className="contact-main">
          <h2 id="form-h">Send us a message</h2>
          <ContactForm email={CONTACT_EMAIL} accessKey={WEB3FORMS_KEY} />
        </div>

        <aside className="contact-side">
          <div className="side-card">
            <h2 className="side-h">Email us directly</h2>
            <p>
              <a className="side-email" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
            </p>
            <p className="muted">Replies within 48 hours.</p>
          </div>
          <div className="side-card">
            <h2 className="side-h">When we reply</h2>
            <p>Monday to Friday, 9:00 AM to 6:00 PM Pacific Time</p>
            <p className="muted">Weekend messages are answered on Monday.</p>
          </div>
          <div className="side-card person">
            <img src={AUTHOR.image} alt="Miles Leo, author and editor of Crumbl Cookie Spoiler" title="Miles Leo, author and editor of Crumbl Cookie Spoiler" width="56" height="56" />
            <div>
              <p className="side-name">Miles Leo</p>
              <p className="muted">Author &amp; Editor, reads every message</p>
              <Link href="/about">About Miles</Link>
            </div>
          </div>
        </aside>
      </section>

      <section className="wrap" aria-labelledby="help-h">
        <h2 id="help-h">What we can help with</h2>
        <ul className="standards help-grid">
          {HELP.map((h) => (
            <li key={h.t}>
              <h3>{h.t}</h3>
              <p>{h.d}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="wrap" aria-labelledby="notice-h">
        <div className="indie">
          <h2 id="notice-h">We're not Crumbl</h2>
          <p>
            <strong>Crumbl Cookie Spoiler is an independent fan site, not affiliated with Crumbl.</strong> We can't help with
            orders, refunds, delivery, rewards, gift cards or a problem at a store.
          </p>
          <p>
            For those, contact Crumbl through the Crumbl app or{" "}
            <a href="https://crumblcookies.com" rel="noopener">crumblcookies.com</a>.
          </p>
        </div>
      </section>

      <section className="wrap" aria-labelledby="faq-h">
        <h2 id="faq-h">Frequently asked questions</h2>
        <div className="faq">
          {FAQS.map((f) => (
            <details key={f.q}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </section>
    </main>
  );
}
