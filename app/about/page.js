import Link from "next/link";
import { SITE, SITE_NAME, CONTACT_EMAIL, AUTHOR, orgLd, personLd, websiteLd } from "../../lib/site";

const UPDATED = "2026-12-31";
const UPDATED_TEXT = "December 31, 2026";
const TITLE = "About Crumbl Cookie Spoiler: Who We Are & How We Verify";
const DESC =
  "Crumbl Cookie Spoiler is an independent fan site run by editor Miles Leo. See how we track Crumbl's weekly menu, label spoilers and fix mistakes.";

export const metadata = {
  title: { absolute: TITLE },
  description: DESC,
  alternates: { canonical: "/about" },
  openGraph: {
    type: "profile",
    url: `${SITE}/about`,
    siteName: SITE_NAME,
    title: TITLE,
    description: DESC,
    images: [{ url: AUTHOR.image, width: 400, height: 400, alt: "Miles Leo, author and editor of Crumbl Cookie Spoiler" }],
  },
  twitter: { card: "summary", title: TITLE, description: DESC },
};

const FINDS = [
  { t: "This week's menu", d: "Every dessert on Crumbl's menu this week, with a short description of each.", icon: "menu" },
  { t: "Next week's spoilers", d: "The coming lineup as soon as it surfaces, each flavor labeled Confirmed, Leaked or Rumor.", icon: "spoiler" },
  { t: "Every Crumbl flavor", d: "An A–Z list with a page for each flavor: when it was on the menu and when it might come back.", icon: "list" },
  { t: "Calories and nutrition", d: "Calories for this week's desserts and for every flavor we track.", icon: "leaf" },
  { t: "Prices, hours and locations", d: "Typical prices by box size, store hours, Sunday and holiday closings, and how to find a Crumbl near you.", icon: "pin" },
  { t: "Menu history", d: "Past weekly lineups, so you can see what ran and when.", icon: "clock" },
];

const LABELS = [
  { cls: "tag tag-ok", label: "Confirmed", d: "Announced by Crumbl on its website or app." },
  { cls: "tag tag-leak", label: "Leaked", d: "Reported by two or more independent sources, not yet announced by Crumbl." },
  { cls: "tag tag-rumor", label: "Rumor", d: "Seen in one source only. Treat it as a guess." },
];

const FAQS = [
  {
    q: "Is Crumbl Cookie Spoiler the official Crumbl website?",
    a: "No. It is an independent fan site and is not affiliated with Crumbl. For orders and official information, use the Crumbl app or crumblcookies.com.",
  },
  {
    q: "Who writes Crumbl Cookie Spoiler?",
    a: "Miles Leo, the site's author and editor. He tracks the menu each week, checks spoilers against several sources and edits every page before it goes live.",
  },
  {
    q: "How often is the site updated?",
    a: "Every week. Spoilers are added as they surface, the new lineup is confirmed after Crumbl announces it on Sunday evening (US time), and the homepage shows the new week by Monday.",
  },
  {
    q: "How sure are your spoilers?",
    a: "Each one has a label. Confirmed means Crumbl announced it. Leaked means two or more independent sources agree. Rumor means only one source has it.",
  },
  {
    q: "How do I report a mistake?",
    a: `Email us at ${CONTACT_EMAIL}. We check every report against a source, then fix the page and update its "last updated" date.`,
  },
];

function Icon({ name }) {
  const p = { width: 22, height: 22, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true };
  switch (name) {
    case "menu":
      return <svg {...p}><circle cx="12" cy="12" r="9" /><circle cx="9" cy="10" r="1" /><circle cx="14" cy="9" r="1" /><circle cx="13" cy="14" r="1" /><circle cx="9" cy="15" r="1" /></svg>;
    case "spoiler":
      return <svg {...p}><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" /><circle cx="12" cy="12" r="3" /></svg>;
    case "list":
      return <svg {...p}><path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01" /></svg>;
    case "leaf":
      return <svg {...p}><path d="M5 21c0-9 6-15 15-16-1 9-7 15-15 16z" /><path d="M5 21l8-8" /></svg>;
    case "pin":
      return <svg {...p}><path d="M12 22s7-6.5 7-12a7 7 0 1 0-14 0c0 5.5 7 12 7 12z" /><circle cx="12" cy="10" r="2.5" /></svg>;
    default:
      return <svg {...p}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>;
  }
}

export default function About() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      websiteLd,
      orgLd,
      personLd,
      {
        "@type": "AboutPage",
        "@id": `${SITE}/about#webpage`,
        url: `${SITE}/about`,
        name: TITLE,
        description: DESC,
        isPartOf: { "@id": `${SITE}/#website` },
        about: { "@id": `${SITE}/#organization` },
        mainEntity: { "@id": `${SITE}/#miles-leo` },
        dateModified: UPDATED,
        inLanguage: "en-US",
        breadcrumb: { "@id": `${SITE}/about#breadcrumb` },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${SITE}/about#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
          { "@type": "ListItem", position: 2, name: "About", item: `${SITE}/about` },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${SITE}/about#faq`,
        mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
    ],
  };

  return (
    <main className="about">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="wrap intro">
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link> <span aria-hidden="true">›</span> <span aria-current="page">About</span>
        </nav>
        <h1>About Crumbl Cookie Spoiler</h1>
        <p className="lead">
          Crumbl Cookie Spoiler is an independent fan site that tracks Crumbl's weekly menu. Every week we post the current
          lineup, next week's spoilers with a clear label for how sure we are, and the details people look up most:
          calories, prices, hours and where to find a store. We are not affiliated with Crumbl.
        </p>
        <p className="source">
          Last updated: <time dateTime={UPDATED}>{UPDATED_TEXT}</time>
        </p>
      </section>

      <section className="wrap" aria-labelledby="who-h">
        <h2 id="who-h">Who runs Crumbl Cookie Spoiler</h2>
        <article className="author-card">
          <img
            src={AUTHOR.image}
            alt="Miles Leo, author and editor of Crumbl Cookie Spoiler"
            title="Miles Leo, author and editor of Crumbl Cookie Spoiler"
            width="160"
            height="160"
            className="author-photo"
          />
          <div className="author-body">
            <p className="author-name">Miles Leo</p>
            <p className="author-role">Author &amp; Editor</p>
            <ul className="badges" aria-label="About Miles">
              <li>Author &amp; Editor</li>
              <li>Based in Los Angeles, CA</li>
              <li>Updates every Monday</li>
              <li>Active since 2026</li>
            </ul>
            <p>
              Hi, I'm Miles Leo, the author and editor of Crumbl Cookie Spoiler. I live in Los Angeles, California, and I'm
              a Crumbl regular: I visit Crumbl often, and most weeks I'm there to try the new flavors as soon as they drop.
            </p>
            <p>
              I check the lineup every week. Before Crumbl announces it, I compare spoilers from several sources, so I can
              tell you honestly how sure each one is. Every flavor description on this site is written by me, in my own
              words.
            </p>
            <p>
              If you spot something wrong, tell me. I read every message, check it against a source, and fix the page once
              the mistake is confirmed.
            </p>
            <p className="favorites">
              <span className="fav-label">My favorites so far</span>
              <span className="fav">Pink Sugar Cookie</span>
              <span className="fav">Dubai-Style Chocolate Brownie</span>
            </p>
          </div>
        </article>
      </section>

      <section className="wrap" aria-labelledby="find-h">
        <h2 id="find-h">What you'll find here</h2>
        <ul className="finds">
          {FINDS.map((f) => (
            <li key={f.t}>
              <span className="find-icon"><Icon name={f.icon} /></span>
              <div>
                <h3>{f.href ? <Link href={f.href}>{f.t}</Link> : f.t}</h3>
                <p>{f.d}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="wrap" aria-labelledby="track-h">
        <h2 id="track-h">How we track the Crumbl menu each week</h2>

        <h3 className="h3">Where our information comes from</h3>
        <ul className="sources">
          <li>
            <strong>Weekly menus: Crumbl's official app and website.</strong> Every week we check the lineup in the official
            Crumbl app and on Crumbl's official website,{" "}
            <a href="https://crumblcookies.com" rel="noopener">crumblcookies.com</a>. A week is marked Confirmed only after the
            lineup appears there.
          </li>
          <li>
            <strong>Spoilers: several independent sources.</strong> Before Crumbl confirms the next lineup, we compare what
            fan trackers and social posts report, and we only count sources that don't copy each other.
          </li>
          <li>
            <strong>Nutrition: Crumbl's published information</strong> for calories, serving sizes and allergens.
          </li>
        </ul>

        <h3 className="h3">What our spoiler labels mean</h3>
        <table className="labels">
          <thead>
            <tr>
              <th scope="col">Label</th>
              <th scope="col">What it means</th>
            </tr>
          </thead>
          <tbody>
            {LABELS.map((l) => (
              <tr key={l.label}>
                <td><span className={l.cls}>{l.label}</span></td>
                <td>{l.d}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="note">Every spoiler list shows its label, where it came from and when we last checked it.</p>

        <h3 className="h3">When we update</h3>
        <ol className="steps">
          <li>
            <span className="step-when">During the week</span>
            We collect and label spoilers for the coming week.
          </li>
          <li>
            <span className="step-when">Sunday evening, US time</span>
            Crumbl usually reveals the new lineup, and we switch the week to Confirmed.
          </li>
          <li>
            <span className="step-when">Monday</span>
            The new week is on our homepage when the menu changes in stores.
          </li>
        </ol>
        <p className="note">Every page shows a "last updated" date, and we change it only when the content actually changes.</p>

        <h3 className="h3">What we can't guarantee</h3>
        <ul className="cautions">
          <li><strong>Availability varies by store.</strong> A store can sell out of a flavor or skip it.</li>
          <li><strong>Prices vary by location.</strong> Our prices are typical ranges, not quotes. Check the Crumbl app for your store's price.</li>
          <li className="caution-strong">
            <strong>Nutrition and allergens can change.</strong> If you have a food allergy or celiac disease, check with
            Crumbl and your store before you order. Don't rely on this site alone.
          </li>
          <li><strong>Spoilers can be wrong.</strong> That is what the Leaked and Rumor labels are for.</li>
        </ul>

        <h3 className="h3">Corrections</h3>
        <p className="prose">
          If you spot a mistake, email us at <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> or use our{" "}
          <Link href="/contact">contact form</Link>. We check every report
          against a source before changing anything. When a fix is confirmed, we update the page and its "last updated" date.
        </p>
      </section>

      <section className="wrap" aria-labelledby="standards-h">
        <h2 id="standards-h">Our editorial standards</h2>
        <ul className="standards">
          <li>
            <h3>Our own words</h3>
            <p>Flavor descriptions and articles are written by us, not copied from Crumbl or other sites.</p>
          </li>
          <li>
            <h3>Facts with a source</h3>
            <p>Every lineup, price and calorie figure comes from a source we can name, and we say when something is reported rather than confirmed.</p>
          </li>
          <li>
            <h3>Ads never decide what we write</h3>
            <p>If the site shows ads, no advertiser can pay for a better ranking, a better review or a spot in a list.</p>
          </li>
        </ul>
      </section>

      <section className="wrap" aria-labelledby="indie-h">
        <div className="indie">
          <h2 id="indie-h">Independent and unofficial</h2>
          <p>
            <strong>Crumbl Cookie Spoiler is an independent fan site. It is not affiliated with, endorsed by or sponsored by Crumbl.</strong>{" "}
            Crumbl and all flavor and product names are trademarks of their owners and are used here only to describe the menu.
          </p>
          <p>
            To order, find official prices or contact Crumbl, use the Crumbl app or{" "}
            <a href="https://crumblcookies.com" rel="noopener">crumblcookies.com</a>. Read our full{" "}
            <Link href="/disclaimer">Disclaimer</Link>.
          </p>
        </div>
      </section>

      <section className="wrap" aria-labelledby="contact-h">
        <h2 id="contact-h">Contact us</h2>
        <div className="contact">
          <p>Questions, corrections or spoiler tips: reach Miles by email or through our contact form. We read every message.</p>
          <a className="btn" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
          <Link className="btn btn-ghost" href="/contact">Contact form</Link>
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
