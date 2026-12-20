import LogoStamp from "./components/LogoStamp";

export default function Home() {
  return (
    <main className="hero">
      <LogoStamp size={200} id="hero-stamp" />
      <h1>Crumbl Cookie Spoiler</h1>
      <p>Weekly flavor spoilers, reviews and rankings. Coming soon.</p>
      <p className="disclaimer">An independent fan site. Not affiliated with Crumbl Cookies.</p>
    </main>
  );
}
