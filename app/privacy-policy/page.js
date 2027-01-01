import Link from "next/link";
import { SITE, SITE_NAME, CONTACT_EMAIL, orgLd, websiteLd } from "../../lib/site";

const UPDATED = "2026-12-31";
const UPDATED_TEXT = "December 31, 2026";
const TITLE = "Privacy Policy · Crumbl Cookie Spoiler";
const DESC =
  "How Crumbl Cookie Spoiler handles your information: what we collect, the cookies and services we use, and your privacy rights in the US and EU.";

export const metadata = {
  title: { absolute: TITLE },
  description: DESC,
  alternates: { canonical: "/privacy-policy" },
  openGraph: { type: "website", url: `${SITE}/privacy-policy`, siteName: SITE_NAME, title: TITLE, description: DESC },
  twitter: { card: "summary", title: TITLE, description: DESC },
};

const TOC = [
  ["who", "Who we are"],
  ["collect", "Information we collect"],
  ["use", "How we use information"],
  ["cookies", "Cookies"],
  ["services", "Services we use"],
  ["ads", "Advertising and analytics"],
  ["share", "How we share information"],
  ["retention", "How long we keep information"],
  ["security", "Security"],
  ["rights", "Your privacy rights"],
  ["children", "Children's privacy"],
  ["links", "Links to other websites"],
  ["changes", "Changes to this policy"],
  ["contact", "Contact us"],
];

const Mail = () => <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>;

function H({ n, id, children }) {
  return (
    <h2 id={id} className="policy-h">
      <span className="policy-n">{n}.</span> {children}
    </h2>
  );
}

export default function Privacy() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      websiteLd,
      orgLd,
      {
        "@type": "WebPage",
        "@id": `${SITE}/privacy-policy#webpage`,
        url: `${SITE}/privacy-policy`,
        name: TITLE,
        description: DESC,
        isPartOf: { "@id": `${SITE}/#website` },
        publisher: { "@id": `${SITE}/#organization` },
        datePublished: UPDATED,
        dateModified: UPDATED,
        inLanguage: "en-US",
        breadcrumb: { "@id": `${SITE}/privacy-policy#breadcrumb` },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${SITE}/privacy-policy#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
          { "@type": "ListItem", position: 2, name: "Privacy Policy", item: `${SITE}/privacy-policy` },
        ],
      },
    ],
  };

  return (
    <main className="policy">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="wrap intro">
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link> <span aria-hidden="true">›</span> <span aria-current="page">Privacy Policy</span>
        </nav>
        <h1>Privacy Policy</h1>
        <p className="source">
          Last updated: <time dateTime={UPDATED}>{UPDATED_TEXT}</time>
        </p>
        <p className="lead">
          This Privacy Policy explains what information Crumbl Cookie Spoiler (crumblcookiespoiler.com) collects when you
          visit the site or contact us, how we use it, and the choices you have. It applies only to this website, not to
          Crumbl or any other site we link to.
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
          <div className="in-short">
            <p className="in-short-title">In short</p>
            <ul>
              <li>You can read the whole site without giving us any personal information.</li>
              <li>We collect your name and email only if you contact us, and we use them only to reply.</li>
              <li>We don't sell or share your personal information, and we don't show ads or use analytics today.</li>
              <li>Our hosting and security providers see basic technical data, such as your IP address, to deliver and protect the site.</li>
            </ul>
          </div>

          <H n={1} id="who">Who we are</H>
          <p>
            Crumbl Cookie Spoiler is an independent fan site run by Miles Leo, its author and editor, based in Los Angeles,
            California. We are not affiliated with Crumbl. For any privacy question, email <Mail />.
          </p>

          <H n={2} id="collect">Information we collect</H>
          <h3>Information you give us</h3>
          <p>
            When you use our <Link href="/contact">contact form</Link> or email us, we receive your name, your email
            address, the topic you choose and your message, plus anything else you decide to include, such as a link or a
            screenshot for a spoiler tip.
          </p>
          <p>
            When you sign up for our weekly lineup email, we receive only your email address. We use it to send you the
            new Crumbl lineup once a week, and you can ask us to remove it at any time by replying to any email or
            writing to <Mail />.
          </p>
          <h3>Information collected automatically</h3>
          <p>
            Like almost every website, our servers and security service record basic technical information when a page
            loads: your IP address, browser and device type, the page you asked for, the page that sent you to us, and the
            date and time. We don't use this to identify you. It is used to deliver pages, keep the site secure and fix
            problems.
          </p>
          <h3>Information we don't collect</h3>
          <p>We don't ask for accounts, passwords, payment details, your exact location or any sensitive personal information.</p>

          <H n={3} id="use">How we use information</H>
          <ul>
            <li>To reply to your message, correction or spoiler tip.</li>
            <li>To check and fix mistakes you report.</li>
            <li>To run the site, keep it fast and protect it from spam, bots and attacks.</li>
            <li>To meet legal obligations, if any apply.</li>
          </ul>
          <p>We never use your contact details for marketing, and we never add you to a mailing list without asking.</p>

          <H n={4} id="cookies">Cookies</H>
          <p>
            Cookies are small files a website stores in your browser.{" "}
            <strong>Crumbl Cookie Spoiler doesn't set any cookies of its own</strong>: no tracking, advertising or analytics
            cookies.
          </p>
          <p>Our security provider, Cloudflare, may set a strictly necessary cookie to tell real visitors apart from bots:</p>
          <div className="table-wrap">
            <table className="labels">
              <thead>
                <tr>
                  <th scope="col">Cookie</th>
                  <th scope="col">Set by</th>
                  <th scope="col">Why</th>
                  <th scope="col">How long</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><code>__cf_bm</code></td>
                  <td>Cloudflare</td>
                  <td>Detects and blocks bad bots</td>
                  <td>30 minutes</td>
                </tr>
                <tr>
                  <td><code>cf_clearance</code></td>
                  <td>Cloudflare</td>
                  <td>Remembers that you passed a security check, if you were shown one</td>
                  <td>Up to a few hours</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            These cookies don't identify you and aren't used for advertising. Because they keep the site secure, they can't
            be switched off on our side. You can block or delete cookies in your browser settings, but parts of the site may
            then ask you to pass a security check again.
          </p>

          <H n={5} id="services">Services we use</H>
          <p>
            We use a few trusted companies to run the site. Each one only gets the information it needs to do its job, and
            each has its own privacy policy.
          </p>
          <div className="table-wrap">
            <table className="labels">
              <thead>
                <tr>
                  <th scope="col">Service</th>
                  <th scope="col">What it does for us</th>
                  <th scope="col">What it receives</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><a href="https://www.hostinger.com/legal/privacy-policy" rel="noopener nofollow">Hostinger</a></td>
                  <td>Hosts the website</td>
                  <td>Technical data from each page request</td>
                </tr>
                <tr>
                  <td><a href="https://www.cloudflare.com/privacypolicy/" rel="noopener nofollow">Cloudflare</a></td>
                  <td>Delivers pages quickly and protects the site from attacks</td>
                  <td>Technical data from each page request, security cookies</td>
                </tr>
                <tr>
                  <td><a href="https://web3forms.com/privacy" rel="noopener nofollow">Web3Forms</a></td>
                  <td>Delivers contact form messages and weekly email signups to our inbox</td>
                  <td>Your name, email, topic and message</td>
                </tr>
                <tr>
                  <td><a href="https://policies.google.com/privacy" rel="noopener nofollow">Google (Gmail)</a></td>
                  <td>Our email inbox, where your messages arrive and our replies are sent from</td>
                  <td>Your name, email and message</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>These companies may process data in the United States and other countries where they operate.</p>

          <H n={6} id="ads">Advertising and analytics</H>
          <p>
            We don't show ads and don't use analytics tools on this site today. If we add them later (for example Google
            Analytics or Google AdSense), we will update this policy <strong>before</strong> they go live. The update will
            name each service, the cookies it uses, and how you can opt out.
          </p>

          <H n={7} id="share">How we share information</H>
          <ul>
            <li><strong>We don't sell your personal information</strong>, and we don't share it for advertising.</li>
            <li>We share information only with the services listed above, and only so they can run the site or deliver your message.</li>
            <li>We may disclose information if the law requires it, or to protect the site, our readers or others from fraud, abuse or harm.</li>
            <li>We never publish your name or message without asking you first. That includes spoiler tips.</li>
          </ul>

          <H n={8} id="retention">How long we keep information</H>
          <div className="table-wrap">
            <table className="labels">
              <thead>
                <tr>
                  <th scope="col">Information</th>
                  <th scope="col">How long we keep it</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Contact messages and our replies</td>
                  <td>Up to 24 months, then deleted, unless an ongoing conversation needs them</td>
                </tr>
                <tr>
                  <td>Technical logs (hosting and security)</td>
                  <td>Kept by Hostinger and Cloudflare for a short period under their own policies</td>
                </tr>
                <tr>
                  <td>Security cookies</td>
                  <td>As listed in <a href="#cookies">section 4</a></td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>You can ask us to delete your messages at any time (see <a href="#rights">section 10</a>).</p>

          <H n={9} id="security">Security</H>
          <p>
            The whole site uses HTTPS, so data between your browser and our site is encrypted. Cloudflare protects the site
            against attacks and bad bots, and access to our inbox is limited to the editor. No method of sending or storing
            data online is 100% secure, but we take reasonable steps to protect what you send us.
          </p>

          <H n={10} id="rights">Your privacy rights</H>
          <h3>For every visitor</h3>
          <p>Wherever you live, you can email <Mail /> to ask us to:</p>
          <ul>
            <li>tell you what personal information we hold about you,</li>
            <li>correct it,</li>
            <li>delete it, or</li>
            <li>stop using it.</li>
          </ul>
          <p>
            We will reply within 30 days. To protect you, we may ask you to confirm the request from the same email address
            you used to contact us. There's no charge.
          </p>
          <h3>California residents (CCPA and CPRA)</h3>
          <p>
            If you live in California, you have the right to know what personal information we collect and how we use it, to
            ask us to delete or correct it, and to opt out of its sale or sharing.{" "}
            <strong>We don't sell or share personal information</strong> as those terms are defined in California law, so
            there is nothing to opt out of. We also honor Global Privacy Control (GPC) signals. We will never treat you
            differently for using your rights.
          </p>
          <h3>Visitors in the European Economic Area and the UK (GDPR)</h3>
          <p>
            You have the right to access, correct, delete, restrict or object to the use of your personal information, and to
            receive a copy of it in a portable format. We use your information on these legal bases:
          </p>
          <ul>
            <li><strong>To reply to you</strong>, because you asked us to (your request, and our legitimate interest in answering readers).</li>
            <li><strong>To run and secure the site</strong>, because of our legitimate interest in keeping it working and safe.</li>
          </ul>
          <p>You can also complain to your local data protection authority.</p>
          <h3>Other US states</h3>
          <p>
            Residents of states with their own privacy laws, such as Virginia, Colorado, Connecticut and Texas, have similar
            rights. The same email address works for any request.
          </p>

          <H n={11} id="children">Children's privacy</H>
          <p>
            Crumbl Cookie Spoiler is a general-audience site and isn't directed at children under 13. We don't knowingly
            collect personal information from children under 13. If you're a parent or guardian and believe your child has
            sent us personal information, email us and we will delete it.
          </p>

          <H n={12} id="links">Links to other websites</H>
          <p>
            Our pages link to other sites, such as crumblcookies.com and the Crumbl app. We don't control those sites, and
            this policy doesn't cover them. Please read their privacy policies.
          </p>

          <H n={13} id="changes">Changes to this policy</H>
          <p>
            We may update this policy when the site changes, for example if we add analytics or ads. The "Last updated" date
            at the top shows when it last changed. If a change affects how we use information you've already sent us, we'll
            say so clearly on this page.
          </p>

          <H n={14} id="contact">Contact us</H>
          <p>
            For any question or request about privacy, email <Mail /> or use our <Link href="/contact">contact form</Link>.
            Miles Leo, our author and editor, reads every message.
          </p>
          <p className="note">
            Crumbl Cookie Spoiler is an independent fan site and is not affiliated with, endorsed by or sponsored by Crumbl.
          </p>
        </article>
      </div>
    </main>
  );
}
