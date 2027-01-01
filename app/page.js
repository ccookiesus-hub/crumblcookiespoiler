import FlavorImage from "./components/FlavorImage";
import Countdown from "./components/Countdown";
import NewsletterForm from "./components/NewsletterForm";
import { getWeeks, formatRangeShort, formatDate, changes } from "../lib/weeks";
import { GUIDES, MORE_GUIDES, OFFICIAL_LINKS } from "../lib/guides";
import { SITE, AUTHOR, orgLd, personLd, websiteLd } from "../lib/site";
import data from "../data/weeks.json";

export const revalidate = 3600;

const slug = (s) =>
  s
    .toLowerCase()
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

function listText(items) {
  const names = items.map((x) => x.name);
  if (names.length < 2) return names.join("");
  return `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}`;
}

function kindOf(item) {
  if (item.slot === "rotating") return "This week only";
  return "Everyday cookie";
}

export async function generateMetadata() {
  const { current } = getWeeks();
  const range = formatRangeShort(current.start, current.end);
  const top = current.items.slice(0, 3).map((x) =>
    x.name.replace(" ft. Hershey's Cookies 'n' Creme", " ft. Hershey's").replace(" Cookie", "")
  );
  return {
    title: { absolute: `Crumbl Cookies Menu This Week: ${range} Flavors` },
    description: `This week's Crumbl menu (${range}): ${top.join(", ")} + ${current.items.length - 3} more. Calories and spoilers too.`,
    alternates: { canonical: "/" },
    openGraph: {
      type: "website",
      url: SITE,
      siteName: "Crumbl Cookie Spoiler",
      title: `Crumbl Cookies Menu This Week (${range})`,
      description: `All ${current.items.length} Crumbl flavors this week, with calories, what changed and next week's spoilers.`,
    },
  };
}

function GuideLink({ g }) {
  if (g.live) {
    return (
      <a className="guide-btn" href={g.href}>
        {g.label} →
      </a>
    );
  }
  return null;
}

export default function Home() {
  const { current, last, next } = getWeeks();
  const range = formatRangeShort(current.start, current.end);
  const items = current.items;
  const rotating = items.filter((x) => x.slot === "rotating");
  const everyday = items.filter((x) => x.slot !== "rotating");
  const cals = items.map((x) => x.cal).filter(Boolean);
  const minCal = Math.min(...cals);
  const maxCal = Math.max(...cals);
  const lightest = items.find((x) => x.cal === minCal);
  const heaviest = items.find((x) => x.cal === maxCal);
  const byCal = [...items].sort((a, b) => (b.cal || 0) - (a.cal || 0));
  const { added, gone } = changes(current, last);
  const nextRange = next ? formatRangeShort(next.start, next.end) : null;
  const lastRange = last ? formatRangeShort(last.start, last.end) : null;
  const checked = formatDate(current.checked || data.updated);
  const notice = data.notice && data.notice.until >= new Date().toISOString().slice(0, 10) ? data.notice : null;
  const revealDay = next?.reveal ? formatDate(next.reveal).replace(/, \d{4}$/, "") : "Sunday";

  const faqs = [
    {
      q: "What are the Crumbl cookies this week?",
      a: `From ${range}, the Crumbl cookies are ${listText(rotating)}, plus the ${listText(everyday)}.`,
    },
    {
      q: "What is the Crumbl cookie of the week?",
      a: `Crumbl doesn't pick one cookie of the week. It sells a full weekly lineup of limited-time flavors next to its everyday cookies. This week that's ${rotating.length} rotating desserts plus ${everyday.length} everyday cookies, all listed above.`,
    },
    {
      q: "When does Crumbl change their menu?",
      a: "Crumbl changes its menu every week. The new flavors go on sale Monday morning and stay until stores close on Saturday. Crumbl shows the next lineup on Sunday evening, when every bakery is closed.",
    },
    {
      q: "What day does Crumbl change their cookies?",
      a: "Monday. The new cookies are in stores from Monday morning, and last week's flavors end when the bakery closes on Saturday.",
    },
    {
      q: "When do Crumbl cookies reset?",
      a: "The menu resets on Sunday, when stores are closed and switch over to the new lineup. It's on sale from Monday morning.",
    },
    {
      q: "How often does Crumbl change their menu?",
      a: "Every week. The rotating flavors change every Monday, while the everyday cookies stay on the menu.",
    },
    {
      q: "When does Crumbl release new flavors?",
      a: "Crumbl releases its new flavors on Sunday evening in the Crumbl app and on its social media, the night before they go on sale.",
    },
    {
      q: "What time does Crumbl release new flavors?",
      a: "Crumbl posts the new lineup on Sunday at 6 PM Mountain time, which is 5 PM Pacific and 8 PM Eastern.",
    },
    {
      q: "What is on the Crumbl cookies menu?",
      a: "The Crumbl menu has this week's rotating cookies and cakes, the everyday cookies, mini versions of many flavors, drinks such as Dirty Sodas at participating bakeries, and extras like milk. This week's full list is at the top of this page.",
    },
    {
      q: "How many Crumbl cookie flavors are there?",
      a: `Crumbl has sold hundreds of flavors since it began rotating its menu. Fan trackers count more than 500. Each week only about ${items.length} are on the menu.`,
    },
    current.pick && {
      q: "What is the best Crumbl cookie this week?",
      a: `Our pick is the ${current.pick.name}. ${current.pick.why}`,
    },
    {
      q: "Is this the official Crumbl website?",
      a: "No. Crumbl Cookie Spoiler is an independent fan site. Crumbl's official site is crumblcookies.com.",
    },
  ].filter(Boolean);

  const pageUrl = `${SITE}/`;
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      websiteLd,
      orgLd,
      personLd,
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: `Crumbl Cookies Menu This Week: Flavors, Prices & Calories (${range})`,
        isPartOf: { "@id": `${SITE}/#website` },
        about: { "@id": `${pageUrl}#menu` },
        author: { "@id": `${SITE}/#miles-leo` },
        publisher: { "@id": `${SITE}/#organization` },
        dateModified: current.checked || data.updated,
        inLanguage: "en-US",
        breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}#breadcrumb`,
        itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: pageUrl }],
      },
      {
        "@type": "ItemList",
        "@id": `${pageUrl}#lineup`,
        name: `Crumbl cookies this week (${range})`,
        numberOfItems: items.length,
        itemListElement: items.map((x, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: x.name,
          url: `${pageUrl}#${slug(x.name)}`,
        })),
      },
      {
        "@type": "Menu",
        "@id": `${pageUrl}#menu`,
        name: `Crumbl weekly menu, ${range}`,
        description: "Crumbl's weekly lineup as tracked by Crumbl Cookie Spoiler, an independent fan site.",
        hasMenuSection: [
          {
            "@type": "MenuSection",
            name: "This week only",
            hasMenuItem: rotating.map((x) => ({
              "@type": "MenuItem",
              name: x.name,
              description: x.desc,
              ...(x.img ? { image: `${SITE}${x.img}` } : {}),
              ...(x.cal ? { nutrition: { "@type": "NutritionInformation", calories: `${x.cal} calories` } } : {}),
            })),
          },
          {
            "@type": "MenuSection",
            name: "Everyday cookies",
            hasMenuItem: everyday.map((x) => ({
              "@type": "MenuItem",
              name: x.name,
              description: x.desc,
              ...(x.img ? { image: `${SITE}${x.img}` } : {}),
              ...(x.cal ? { nutrition: { "@type": "NutritionInformation", calories: `${x.cal} calories` } } : {}),
            })),
          },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}#faq`,
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };

  return (
    <main className="home">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />

      {notice && (
        <div className="notice-bar" role="status">
          <div className="wrap">
            <strong>{notice.title}</strong> {notice.text}
          </div>
        </div>
      )}

      <section className="wrap hero-home">
        <div className="hero-top">
          <div className="hero-text">
            <p className="byline">
              <span>Last checked {checked}</span>
              <span aria-hidden="true">·</span>
              <span>
                By <a href="/about">{AUTHOR.name}</a>
              </span>
            </p>
            <h1>
              Crumbl Cookies Menu This Week: Flavors, Prices &amp; Calories{" "}
              <span className="h1-date">({range})</span>
            </h1>
            <p className="answer-lead">
              The Crumbl cookies menu this week ({range}) has {items.length} desserts: {listText(items)}.
            </p>
            <p className="lead">
              {current.theme} Below you'll find what each one tastes like, its calories, what changed from last week, and
              the early spoilers for next week. Whether you search for the Crumbl or the &ldquo;crumble&rdquo; cookies
              menu, this page is checked against the official Crumbl app every Monday.
            </p>
          </div>
          {current.hero && (
            <figure className="hero-figure">
              <img
                src={current.hero}
                srcSet={current.hero_small ? `${current.hero_small} 560w, ${current.hero} 900w` : undefined}
                sizes="(max-width: 900px) 90vw, 440px"
                width="440"
                height="440"
                alt={`Crumbl cookies this week, ${range}`}
                title={`Crumbl cookies this week, ${range}`}
                fetchPriority="high"
                decoding="async"
              />
            </figure>
          )}
        </div>

        <dl className="facts">
          <div>
            <dt>This week</dt>
            <dd>{range}</dd>
          </div>
          <div>
            <dt>Rotating flavors</dt>
            <dd>{rotating.length}</dd>
          </div>
          <div>
            <dt>Everyday cookies</dt>
            <dd>{everyday.length}</dd>
          </div>
          <div>
            <dt>Calories (whole item)</dt>
            <dd>
              {minCal.toLocaleString()} – {maxCal.toLocaleString()}
            </dd>
          </div>
          <div>
            <dt>New menu revealed</dt>
            <dd>Sunday, 6 PM MT</dd>
          </div>
        </dl>

        <div className="hero-grid">
          <div className="lineup-box">
            <p className="lineup-title">This week's lineup</p>
            <ol className="lineup-list">
              {items.map((x) => (
                <li key={x.name}>
                  <a href={`#${slug(x.name)}`}>{x.name}</a>
                  {x.slot !== "rotating" && <span className="answer-tag">Everyday</span>}
                </li>
              ))}
            </ol>
          </div>
          <div className="hero-side">
            <Countdown />
            <nav className="jump" aria-label="On this page">
              <a href="#this-week">This week</a>
              <a href="#spoilers">Spoilers</a>
              <a href="#prices">Prices</a>
              <a href="#calories">Calories</a>
              <a href="#allergens">Allergens</a>
              <a href="#near-me">Near me</a>
              <a href="#hours">Hours</a>
              <a href="#faq">FAQ</a>
            </nav>
          </div>
        </div>
      </section>

      <section className="wrap block" id="this-week">
        <h2>
          What Are the Crumbl Cookie Flavors This Week? <span className="h2-date">({range})</span>
        </h2>
        <p className="section-lead">
          {current.lead} Calories below are for the whole item, as listed on Crumbl's official store pages.
        </p>
        <ul className="cards">
          {items.map((x) => (
            <li key={x.name} className="card" id={slug(x.name)}>
              <div className="card-art">
                <FlavorImage item={{ name: x.name, art: x.art, img: x.img, img_small: x.img_small, alt: x.alt }} size={132} />
              </div>
              <div className="card-body">
                <p className="card-meta">
                  <span className={`chip ${x.slot === "rotating" ? "chip-rotating" : "chip-classic"}`}>
                    {x.slot === "rotating" ? "This week" : "Everyday"}
                  </span>
                  {x.tag && <span className="chip chip-soft">{x.tag}</span>}
                  {x.served && <span className="chip chip-soft">Served {x.served.toLowerCase()}</span>}
                </p>
                <h3>{x.name}</h3>
                <p className="card-facts">
                  <span>{x.kind}</span>
                  {x.cal && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span>
                        <b>{x.cal.toLocaleString()}</b> calories
                      </span>
                    </>
                  )}
                </p>
                <p>
                  {x.desc} {x.note}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="wrap block" id="lineup">
        <h2>What Is the Crumbl Lineup This Week?</h2>
        <p className="section-lead">
          Here's the whole Crumbl lineup for {range} in one table, sorted from highest to lowest calories.
        </p>
        <div className="table-wrap">
          <table className="data">
            <thead>
              <tr>
                <th scope="col">Flavor</th>
                <th scope="col">Type</th>
                <th scope="col" className="num">
                  Calories
                </th>
                <th scope="col">On the menu</th>
              </tr>
            </thead>
            <tbody>
              {byCal.map((x) => (
                <tr key={x.name}>
                  <th scope="row">
                    <a href={`#${slug(x.name)}`}>{x.name}</a>
                  </th>
                  <td>{x.kind}</td>
                  <td className="num">{x.cal ? x.cal.toLocaleString() : "—"}</td>
                  <td>{kindOf(x)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="note">
          Calories are for the whole item, from Crumbl's official store menu. Prices are set by each bakery, so check your
          store in the app.
        </p>
      </section>

      {last && (
        <section className="wrap block" id="whats-new">
          <h2>What Are the New Crumbl Cookies This Week?</h2>
          <p className="section-lead">
            {added.length === rotating.length
              ? `All ${rotating.length} rotating flavors are different from last week.`
              : `${added.length} rotating flavors are new compared with last week.`}
          </p>
          <div className="changes">
            <div>
              <h3>Added This Week</h3>
              <ul className="plain">
                {added.map((x) => (
                  <li key={x.name}>
                    <span className="plus">+</span>
                    {x.name}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3>Gone From the Menu</h3>
              <ul className="plain">
                {gone.map((x) => (
                  <li key={x.name}>
                    <span className="minus">−</span>
                    {x.name}
                  </li>
                ))}
              </ul>
            </div>
            {current.changedNote && (
              <div>
                <h3>Changed This Week</h3>
                <p>{current.changedNote}</p>
              </div>
            )}
          </div>
        </section>
      )}

      <section className="wrap block" id="classics">
        <h2>Crumbl Everyday Cookies (Classics)</h2>
        <p className="section-lead">
          {everyday.length} cookies are on the menu every day this week: {listText(everyday)}.
        </p>
        <div className="two-col">
          <div className="panel">
            <h3>Crumbl Classics in 2027: What's Changing</h3>
            <p>
              Sporked reported on Dec 17, 2026 that Crumbl will take the Pink Sugar Cookie off the everyday menu in 2027
              and bring it back only as a limited-time flavor. It also reported that the everyday chocolate chip cookie
              will switch each week between the Milk Chocolate Chip and the Semi-Sweet Chocolate Chunk. We haven't found
              an official Crumbl statement yet, so treat this as reported, not confirmed.{" "}
              <a
                href="https://sporked.com/article/these-are-all-the-changes-crumbls-making-to-win-you-back/"
                rel="noopener"
                target="_blank"
              >
                Source: Sporked
              </a>
            </p>
            <GuideLink g={GUIDES.changes2027} />
          </div>
          {current.chipNote && (
            <div className="panel">
              <h3>Did Crumbl Change Their Chocolate Chip Cookie?</h3>
              <p>{current.chipNote}</p>
            </div>
          )}
        </div>
      </section>

      {next && (
        <section className="wrap block spoiler-block" id="spoilers">
          <div className="spoiler-head">
            <h2>Crumbl Spoilers: Next Week's Menu ({nextRange})</h2>
            <span className={`tag ${next.status === "verified" ? "tag-ok" : "tag-rumor"}`}>
              {next.status === "verified" ? "Confirmed" : "Not confirmed yet"}
            </span>
          </div>
          <p className="section-lead">
            {next.status === "verified"
              ? "Crumbl has confirmed next week's lineup. "
              : "Crumbl hasn't confirmed next week's lineup yet. "}
            It reveals the new menu on {revealDay} at 6 PM Mountain (5 PM
            Pacific, 8 PM Eastern) in the Crumbl app and on its social accounts.{" "}
            {next.status === "verified"
              ? `These are the ${next.items.length} flavors:`
              : `Until then, several fan spoiler lists agree on these ${next.items.length} flavors:`}
          </p>
          <div className="table-wrap">
            <table className="data">
              <thead>
                <tr>
                  <th scope="col">Flavor</th>
                  <th scope="col">Type</th>
                  <th scope="col">Status</th>
                </tr>
              </thead>
              <tbody>
                {next.items.map((x) => (
                  <tr key={x.name}>
                    <th scope="row">{x.name}</th>
                    <td>{x.kind}</td>
                    <td>
                      <span className={`tag tag-${(x.label || "Rumor").toLowerCase()}`}>{x.label || "Rumor"}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="legend">
            <span className="tag tag-rumor">Rumor</span> on fan lists that name no source
            <span className="tag tag-leak">Leaked</span> from a source with a good track record
            <span className="tag tag-ok">Confirmed</span> posted by Crumbl
          </p>
          <p className="note">
            {next.caution ? `${next.caution} ` : ""}Checked {formatDate(next.checked)}.
          </p>
          <GuideLink g={GUIDES.spoilers} />
        </section>
      )}

      {last && (
        <section className="wrap block" id="last-week">
          <h2>Crumbl Menu Last Week ({lastRange})</h2>
          <p className="section-lead">
            Last week was {last.theme || "the previous lineup"}: {listText(last.items)}.
          </p>
          <GuideLink g={GUIDES.archive} />
        </section>
      )}

      <div className="wrap preview-grid">
        <section className="preview" id="prices">
          <h2>How Much Is This Week's Crumbl Cookie?</h2>
          <p>
            This week's cookies cost the same as any other week's. Each Crumbl bakery sets its own prices, so the cost of
            a cookie changes from city to city. A single large cookie usually costs around $4 to $5, and the 4-pack,
            6-pack and 12-cookie party box bring the price per cookie down.
          </p>
          <p>
            For example, a Rockford, Illinois bakery listed $4.78 for one cookie, $15.58 for a 4-pack, $23.98 for a
            6-pack and $40.78 for a party box when it opened (
            <a href="https://www.aol.com/know-crumbl-cookies-opening-rockford-133551628.html" rel="noopener" target="_blank">
              source
            </a>
            ). Mini cookies and some special flavors are priced differently.
          </p>
          <GuideLink g={GUIDES.prices} />
        </section>

        <section className="preview" id="calories">
          <h2>How Many Calories Are in This Week's Crumbl Cookies?</h2>
          <p>
            This week's Crumbl desserts range from {minCal.toLocaleString()} calories for the {lightest.name} to{" "}
            {maxCal.toLocaleString()} calories for the {heaviest.name}. Those numbers are for the whole item, and most
            large Crumbl desserts are meant to be shared. The calories for every flavor are in the{" "}
            <a href="#lineup">lineup table</a> above.
          </p>
          <GuideLink g={GUIDES.calories} />
        </section>

        <section className="preview" id="allergens">
          <h2>Crumbl Allergens</h2>
          <p>
            Crumbl posts allergen information for each bakery, because the menu can vary by store. Its desserts commonly
            contain wheat, milk and eggs, and Crumbl doesn't sell a gluten-free cookie. If you have a food allergy, check
            your store's allergen list in the Crumbl app or on{" "}
            <a href="https://crumblcookies.com/allergens" rel="noopener" target="_blank">
              crumblcookies.com/allergens
            </a>{" "}
            before you order.
          </p>
          <GuideLink g={GUIDES.allergens} />
        </section>

        <section className="preview" id="near-me">
          <h2>Crumbl Near Me</h2>
          <p>
            Crumbl has bakeries across the United States and Canada, and most offer in-store shopping, curbside pickup and
            delivery. To find the closest one, search your city or ZIP code in the Crumbl app or on{" "}
            <a href="https://crumblcookies.com/stores" rel="noopener" target="_blank">
              Crumbl's store finder
            </a>
            . Our state-by-state guide lists every location with its address and hours.
          </p>
          <GuideLink g={GUIDES.nearMe} />
        </section>

        <section className="preview" id="hours">
          <h2>Crumbl Hours</h2>
          <p>
            Most Crumbl bakeries open at 8 AM and close at 10 PM Monday through Thursday, and many stay open later on
            Friday and Saturday, often until 10:30 PM, 11 PM or midnight. Every Crumbl is closed on Sunday, which is when
            stores switch to the new weekly menu. You can still place an order on Sunday for pickup or delivery later in
            the week (
            <a href="https://crumblcookies.ca/blog/why-is-crumbl-closed-on-sundays" rel="noopener" target="_blank">
              Crumbl
            </a>
            ). Hours differ by store, so check yours before you go.
          </p>
          <GuideLink g={GUIDES.hours} />
        </section>

        <section className="preview" id="dirty-soda">
          <h2>Crumbl Dirty Soda</h2>
          <p>
            Crumbl also sells Dirty Sodas at participating bakeries: more than 40 drink combinations across Sodas, Coolers
            and Chargers. You pick a base (water, soda or an energy drink), add syrups, fruit or cream, and can save your
            own recipe in the Crumbl app. Popular picks include the Dirty Dr. Pepper (Diet Dr Pepper, coconut cream and
            lime) and the Electric Storm (Sprite Zero, sugar-free blue raspberry and coconut cream) (
            <a href="https://crumblcookies.com/dirty-sodas" rel="noopener" target="_blank">
              Crumbl
            </a>
            ).
          </p>
          <GuideLink g={GUIDES.dirtySoda} />
        </section>
      </div>

      <section className="wrap block" id="guides">
        <h2>More Crumbl Guides</h2>
        <p className="section-lead">Everything else about Crumbl, one tap away.</p>
        <ul className="guide-grid">
          {MORE_GUIDES.map((g) => (
            <li key={g.title}>
              <h3>{g.live ? <a href={g.href}>{g.title}</a> : g.title}</h3>
              <p>{g.text}</p>
              {!g.live && <span className="soon">Coming soon</span>}
            </li>
          ))}
          <li className="guide-official">
            <h3>Crumbl Official Website, App and Social Media</h3>
            <p>Crumbl's own links, plus customer service and the Crumbl app:</p>
            <ul className="official-links">
              {OFFICIAL_LINKS.map((l) => (
                <li key={l.href}>
                  <a href={l.href} rel="noopener" target="_blank">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </li>
        </ul>
      </section>

      <section className="wrap block" id="signup">
        <div className="signup">
          <div>
            <h2>Get Next Week's Crumbl Lineup by Email</h2>
            <p>
              Crumbl reveals the new menu every Sunday evening. Sign up and we'll email you the confirmed lineup, with
              calories and our first take, as soon as it's out.
            </p>
          </div>
          <NewsletterForm />
        </div>
      </section>

      <section className="wrap block" id="faq">
        <h2>Crumbl Menu FAQ</h2>
        <div className="faq">
          {faqs.map((f, i) => (
            <details key={f.q} open={i < 2}>
              <summary>
                <h3>{f.q}</h3>
              </summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="wrap block" id="who-checks">
        <h2>Who Checks This Page</h2>
        <div className="author-card author-card-sm">
          <img className="author-photo" src={AUTHOR.image} alt={`${AUTHOR.name}, ${AUTHOR.role}`} title={`${AUTHOR.name}, ${AUTHOR.role}`} width="120" height="120" />
          <div className="author-body">
            <p className="author-name">
              <a href="/about">{AUTHOR.name}</a>
            </p>
            <p className="author-role">
              {AUTHOR.role} · Los Angeles, CA
            </p>
            <p>
              I'm Miles Leo, and I check the Crumbl lineup every week. I compare the official Crumbl app and
              crumblcookies.com on Monday morning, update this page, and visit my local Crumbl in Los Angeles often. My
              go-to order is a Pink Sugar Cookie and a Dubai-Style Chocolate Brownie whenever it's on the menu.
            </p>
          </div>
        </div>
        <h3 className="h3-plain">How We Verify the Weekly Menu</h3>
        <p className="prose">
          We confirm every lineup against the official Crumbl app and website before we mark it Confirmed. Spoilers stay
          labeled Rumor or Leaked until Crumbl posts them. If you spot a mistake, <a href="/contact">contact us</a> and
          we'll fix it.
        </p>
        <p className="unofficial">
          Crumbl Cookie Spoiler is an independent fan site and is not affiliated with Crumbl. Prices, hours and menus can
          vary by store. <a href="/disclaimer">Read our Disclaimer</a>.
        </p>
      </section>
    </main>
  );
}
