export const metadata = {
  title: "Crumbl Cookie Spoiler",
  description: "Weekly Crumbl Cookies flavor spoilers, reviews and rankings.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
          background: "#fdf6ec",
          color: "#3b2a1a",
        }}
      >
        {children}
      </body>
    </html>
  );
}
