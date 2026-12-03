import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/react";
import { ConsentDefault } from "@/components/consent-default";
import { CookieConsent } from "@/components/cookie-consent";
import { GoogleTranslateProvider } from "@/components/google-translate-provider";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.blachgallery.com"),
  title: {
    default: "BLACH GALLERY | Galerie d'art contemporain & collectif d'artistes lyonnais",
    template: "%s | BLACH GALLERY"
  },
  description:
    "BLACH GALLERY, galerie d'art contemporain et collectif d'artistes lyonnais à Dardilly : originaux, sculptures, éditions limitées, enchères et fresques murales.",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1
    }
  },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: "BLACH GALLERY",
    url: "https://www.blachgallery.com",
    title: "BLACH GALLERY | Galerie d'art contemporain & collectif d'artistes lyonnais",
    description:
      "BLACH GALLERY, galerie d'art contemporain et collectif d'artistes lyonnais à Dardilly : originaux, sculptures, éditions limitées, enchères et fresques murales."
  },
  twitter: {
    card: "summary_large_image",
    title: "BLACH GALLERY | Galerie d'art contemporain & collectif d'artistes lyonnais",
    description:
      "BLACH GALLERY, galerie d'art contemporain et collectif d'artistes lyonnais à Dardilly : originaux, sculptures, éditions limitées, enchères et fresques murales."
  }
};

// ID de mesure GA4 (Vercel → Settings → Environment Variables)
const gaId = process.env.NEXT_PUBLIC_GA_ID;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body>
        <GoogleTranslateProvider />
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
        <Analytics />
        {gaId ? <ConsentDefault /> : null}
        {gaId ? <CookieConsent gaId={gaId} /> : null}
      </body>
    </html>
  );
}
