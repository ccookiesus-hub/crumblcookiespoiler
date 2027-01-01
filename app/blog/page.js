import { MORE_GUIDES } from "../../lib/guides";

export const metadata = {
  title: "Crumbl Blog: Guides, News and Flavor Reviews",
  description: "Guides, news and reviews about Crumbl Cookies from Crumbl Cookie Spoiler, an independent fan site.",
  alternates: { canonical: "/blog" },
  // Kept out of search until the first posts are published.
  robots: { index: false, follow: true },
};

export default function Blog() {
  return (
    <main className="wrap block">
      <p className="crumbs">
        <a href="/">Home</a> / Blog
      </p>
      <h1>Crumbl Blog</h1>
      <p className="lead">
        Guides, news and flavor reviews about Crumbl. Our first posts are on the way. Until then, the{" "}
        <a href="/#this-week">Crumbl menu this week</a> is updated every Monday.
      </p>
      <ul className="guide-grid">
        {MORE_GUIDES.map((g) => (
          <li key={g.title}>
            <h2 className="guide-title">{g.live ? <a href={g.href}>{g.title}</a> : g.title}</h2>
            <p>{g.text}</p>
            {!g.live && <span className="soon">Coming soon</span>}
          </li>
        ))}
      </ul>
    </main>
  );
}
