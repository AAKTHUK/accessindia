import type { Metadata } from "next";
import "@fontsource-variable/source-serif-4";
import "@fontsource-variable/public-sans";
import "@fontsource/ibm-plex-mono/400.css";
import "@fontsource/ibm-plex-mono/500.css";
import "@fontsource/ibm-plex-mono/600.css";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: {
    default: "India's Import Compliance, Simplified — Access India Platform (Demo)",
    template: "%s — Access India Platform (Demo)",
  },
  description:
    "Gazette-grounded import intelligence for every tariff line in India. BIS QCO, FMCS, CRS, CDSCO, FSSAI and other PGA regimes — with an AI compliance assistant. Demo rebuild.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main id="main-content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
