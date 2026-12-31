import "@fontsource/fraunces/latin-700.css";
import "@fontsource/space-grotesk/latin-400.css";
import "@fontsource/space-grotesk/latin-500.css";
import "@fontsource/space-grotesk/latin-700.css";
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
      <body>
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
