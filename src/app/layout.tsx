import type { Metadata, Viewport } from "next";
import { Grandstander, Nunito_Sans } from "next/font/google";
import { Analytics } from "@/components/analytics";
import { AskToTrack } from "@/components/ask-to-track";
import { SmoothScroll } from "@/components/smooth-scroll";
import { site } from "@/lib/site";
import "./globals.css";

const grandstander = Grandstander({
  variable: "--font-grandstander",
  subsets: ["latin"],
});

const nunito = Nunito_Sans({
  variable: "--font-nunito",
  subsets: ["latin"],
});

const description =
  "Pure red palm oil from our farm. No dye, no water, nothing mixed in. Order from FamBest by phone or WhatsApp.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "FamBest | Palm oil we would feed our own children",
    template: "%s | FamBest",
  },
  description,
  openGraph: {
    siteName: "FamBest",
    title: "Palm oil we would feed our own children",
    description,
    type: "website",
    locale: "en_NG",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#018420" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-NG" className={`${grandstander.variable} ${nunito.variable}`}>
      <body>
        <a
          href="#main"
          className="sr-only z-60 rounded-lg bg-butter px-4 py-3 font-bold text-forest focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          Skip to content
        </a>
        <AskToTrack />
        <SmoothScroll />
        <Analytics />
        {children}
      </body>
    </html>
  );
}
