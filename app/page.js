export default function Home() {
  return (
    <main
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        padding: "2rem",
      }}
    >
      <h1 style={{ fontSize: "2.5rem", margin: "0 0 1rem" }}>
        Crumbl Cookie Spoiler
      </h1>
      <p style={{ fontSize: "1.25rem", margin: "0 0 2rem" }}>
        Weekly flavor spoilers, reviews and rankings. Coming soon.
      </p>
      <p style={{ fontSize: "0.85rem", opacity: 0.7 }}>
        An independent fan site. Not affiliated with Crumbl Cookies.
      </p>
    </main>
  );
}
