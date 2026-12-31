import Link from "next/link";
import { SITE, SITE_NAME, CONTACT_EMAIL, orgLd, websiteLd } from "../../lib/site";

const UPDATED = "2026-12-31";
const UPDATED_TEXT = "December 31, 2026";
const TITLE = "Disclaimer · Crumbl Cookie Spoiler";
const DESC =
  "Crumbl Cookie Spoiler is an independent fan site. Read how to use our spoilers, prices and nutrition info, and the limits of what we can promise.";

export const metadata = {
  title: { absolute: TITLE },
  description: DESC,
  alternates: { canonical: "/disclaimer" },
  openGraph: { type: "website", url: `${SITE}/disclaimer`, siteName: SITE_NAME, title: TITLE, description: DESC },
  twitter: { card: "summary", title: TITLE, description: DESC },
};

const TOC = [
  ["independent", "Independent fan site"],
  ["spoilers", "Spoilers and weekly menus"],
  ["prices", "Prices"],
  ["nutrition", "Nutrition and allergen information"],
  ["recipes", "Copycat recipes and tips"],
  ["links", "Links, ads and affiliate links"],
  ["warranty", "No warranty"],
  ["liability", "Limitation of liability"],
  ["changes", "Changes to this disclaimer"],
  ["questions", "Questions"],
];

function H({ n, id, children }) {
  return (
    <h2 id={id} className="policy-h">
      <span className="policy-n">{n}.</span> {children}
    </h2>
  );
}

export default function Disclaimer() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      websiteLd,
      orgLd,
      {
        "@type": "WebPage",
        "@id": `${SITE}/disclaimer#webpage`,
        url: `${SITE}/disclaimer`,
        name: TITLE,
        description: DESC,
        isPartOf: { "@id": `${SITE}/#website` },
        publisher: { "@id": `${SITE}/#organization` },
        datePublished: UPDATED,
        dateModified: UPDATED,
        inLanguage: "en-US",
        breadcrumb: { "@id": `${SITE}/disclaimer#breadcrumb` },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${SITE}/disclaimer#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
          { "@type": "ListItem", position: 2, name: "Disclaimer", item: `${SITE}/disclaimer` },
        ],
      },
    ],
  };

  return (
    <main className="policy">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="wrap intro">
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link> <span aria-hidden="true">›</span> <span aria-current="page">Disclaimer</span>
        </nav>
        <h1>Disclaimer</h1>
        <p className="source">
          Last updated: <time dateTime={UPDATED}>{UPDATED_TEXT}</time>
        </p>
        <p className="lead">
          Crumbl Cookie Spoiler shares Crumbl menu news, spoilers and guides for fans. This page explains how to use that
          information, and the limits of what we can promise. By using the site, you agree to this disclaimer.
        </p>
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
          <H n={1} id="independent">Independent fan site</H>
          <div className="in-short">
            <p>
              <strong>
                Crumbl Cookie Spoiler is an independent fan site. It is not affiliated with, endorsed by or sponsored by
                Crumbl or any of its owners or franchisees.
              </strong>
            </p>
          </div>
          <p>
            Crumbl, the Crumbl logo and all flavor and product names are trademarks of their owners. We use them only to
            identify the products we write about.
          </p>
          <p>
            For orders, official prices, store hours or customer service, use the Crumbl app or{" "}
            <a href="https://crumblcookies.com" rel="noopener">crumblcookies.com</a>.
          </p>

          <H n={2} id="spoilers">Spoilers and weekly menus</H>
          <ul>
            <li>
              <strong>Spoilers can be wrong.</strong> Before Crumbl announces a lineup, we label each flavor{" "}
              <span className="tag tag-ok">Confirmed</span>, <span className="tag tag-leak">Leaked</span> or{" "}
              <span className="tag tag-rumor">Rumor</span>. Only Confirmed flavors have been announced by Crumbl. Leaked and
              Rumor flavors may change or never appear.
            </li>
            <li>
              <strong>Weekly menus are checked against Crumbl's official app and website</strong>, but Crumbl can change a
              lineup at any time without notice.
            </li>
            <li>
              <strong>Availability varies by store.</strong> A store may sell out of a flavor, skip it, or serve it on
              different days.
            </li>
          </ul>

          <H n={3} id="prices">Prices</H>
          <p>
            Prices on this site are typical ranges, not quotes. Real prices vary by store, city and state, and can change at
            any time. Taxes, delivery fees, app-only prices and promotions can change what you pay. Always check the Crumbl
            app for your store's current price.
          </p>

          <H n={4} id="nutrition">Nutrition and allergen information</H>
          <p>
            Calories, nutrition facts and allergen notes on this site come from Crumbl's published information and are for
            general guidance only. <strong>They are not medical or dietary advice.</strong>
          </p>
          <ul>
            <li>Recipes, serving sizes and ingredients can change without notice.</li>
            <li>
              Crumbl desserts are made in shared kitchens, so cross-contact with allergens such as nuts, wheat, milk, eggs
              and soy is possible.
            </li>
          </ul>
          <div className="allergy-box" role="note">
            <p className="allergy-title">Food allergy or celiac disease?</p>
            <p>
              Check with Crumbl and your local store before you order. Don't rely on this site alone.
            </p>
          </div>
          <p>
            We are not responsible for any reaction or health problem that results from using the nutrition or allergen
            information on this site.
          </p>

          <H n={5} id="recipes">Copycat recipes and tips</H>
          <p>
            Our copycat recipes are our own versions, made to taste like Crumbl desserts. They are not Crumbl's official
            recipes. Home results vary with ingredients, ovens and altitude. Storage, freezing and reheating tips are
            general advice: follow basic food safety, and throw out anything that looks or smells spoiled.
          </p>

          <H n={6} id="links">Links, ads and affiliate links</H>
          <ul>
            <li>
              Our pages link to other websites, such as crumblcookies.com. We don't control those sites and aren't
              responsible for their content, prices or privacy practices. A link isn't an endorsement.
            </li>
            <li>
              We don't show ads or use affiliate links today. If we add ads (such as Google AdSense) or affiliate links
              later, we'll say so clearly on the pages where they appear and update our{" "}
              <Link href="/privacy-policy">Privacy Policy</Link> first. Ads and affiliate links never decide what we write.
            </li>
          </ul>

          <H n={7} id="warranty">No warranty</H>
          <p>
            We work hard to keep the site accurate and up to date, but all content is provided "as is" and "as available",
            without warranties of any kind. We don't promise that the site will always be accurate, complete, current or
            free of errors, or that it will always be available.
          </p>

          <H n={8} id="liability">Limitation of liability</H>
          <p>
            To the fullest extent allowed by law, Crumbl Cookie Spoiler and its author are not liable for any loss or damage
            that comes from using this site or relying on its content. That includes money spent, a trip to a store for a
            flavor that isn't there, a health problem, or a dispute with a store or with Crumbl.
          </p>

          <H n={9} id="changes">Changes to this disclaimer</H>
          <p>
            We may update this disclaimer at any time. The "Last updated" date at the top shows when it last changed.
            Continuing to use the site means you accept the current version.
          </p>

          <H n={10} id="questions">Questions</H>
          <p>
            If you have a question about this disclaimer, or you spot a mistake on the site, email{" "}
            <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> or use our <Link href="/contact">contact form</Link>.
          </p>
        </article>
      </div>
    </main>
  );
}
