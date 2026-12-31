import "./globals.css";
import SiteHeader from "./components/SiteHeader";
import SiteFooter from "./components/SiteFooter";

export const metadata = {
  metadataBase: new URL("https://crumblcookiespoiler.com"),
  title: {
    default: "Crumbl Cookie Spoiler",
    template: "%s | Crumbl Cookie Spoiler",
  },
  description: "Weekly Crumbl Cookies flavor spoilers, reviews and rankings.",
  robots: { index: true, follow: true },
};

export const viewport = {
  themeColor: "#3B2A1A",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,700&family=Space+Grotesk:wght@400;500;700&display=swap"
        />
      </head>
      <body>
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
