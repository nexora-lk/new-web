import type { Metadata } from "next";
import { Sora, Manrope } from "next/font/google";
import "./globals.css";

import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { AnnouncementBar } from "@/components/layout/announcement-bar";
import { SmoothScroll } from "@/components/animation/smooth-scroll";
import { SITE } from "@/lib/data";

const sora = Sora({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-sora",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://nextora.io"),
  title: {
    default: "Nextora — Software that moves your business forward",
    template: "%s · Nextora",
  },
  description: SITE.description,
  keywords: [
    "software development",
    "cloud",
    "DevOps",
    "AI",
    "custom software",
    "Nextora",
  ],
  openGraph: {
    title: "Nextora — Software · Cloud · AI",
    description: SITE.description,
    type: "website",
    siteName: "Nextora",
  },
  icons: {
    icon: "/brand/nextora-mark.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${sora.variable} ${manrope.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* Gate reveal-hiding CSS on JS availability to avoid FOUC / no-JS hiding */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "document.documentElement.classList.add('js');",
          }}
        />
      </head>
      <body className="min-h-screen bg-white text-charcoal antialiased">
        <SmoothScroll>
          <AnnouncementBar />
          <SiteHeader />
          {children}
          <SiteFooter />
        </SmoothScroll>
      </body>
    </html>
  );
}
