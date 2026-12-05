import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Libre_Franklin, Palanquin } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { profile } from "@/data/profile";
import { IntroProvider } from "@/components/providers/IntroProvider";
import { SmoothScroll } from "@/components/providers/SmoothScroll";
import { TransitionProvider } from "@/components/providers/TransitionProvider";
import { Preloader } from "@/components/Preloader";
import { Header } from "@/components/Header";
import { CustomCursor } from "@/components/CustomCursor";
import { INTRO_STORAGE_KEY } from "@/lib/motion";

const libre = Libre_Franklin({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-libre",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const palanquin = Palanquin({
  subsets: ["latin", "devanagari"],
  weight: ["300", "400", "500"],
  variable: "--font-palanquin",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.bishwashk.com.np";
const title = `${profile.name} — ${profile.identity}`;
const description = `${profile.name} is a Computer Science & Engineering undergraduate at Nepal Engineering College (2023 batch), a full-stack web developer, an AI/ML researcher working on wildlife classification for TinyML, and President of the IEEE nec Student Branch.`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: title,
    template: `%s — ${profile.name}`,
  },
  description,
  keywords: [
    profile.name,
    "Computer Science",
    "Nepal Engineering College",
    "IEEE nec Student Branch",
    "Full-stack developer",
    "TinyML",
    "Machine learning",
    "Nepal",
  ],
  authors: [{ name: profile.name, url: siteUrl }],
  creator: profile.name,
  openGraph: {
    type: "website",
    url: siteUrl,
    title,
    description,
    siteName: profile.name,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
  robots: { index: true, follow: true },
  alternates: { canonical: siteUrl },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  width: "device-width",
  initialScale: 1,
};

// Runs before first paint: decides whether the preloader should show this session
// and whether the document should be scroll-locked while it plays.
const introScript = `
(function(){try{
  var seen = sessionStorage.getItem('${INTRO_STORAGE_KEY}');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var d = document.documentElement;
  d.dataset.intro = seen ? 'seen' : 'new';
  if (!seen) d.classList.add('intro-locked');
  if (reduce) d.classList.add('no-motion');
  d.classList.add('js');
}catch(e){document.documentElement.dataset.intro='new';document.documentElement.classList.add('js');}})();
`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${libre.variable} ${cormorant.variable} ${palanquin.variable}`}
    >
      <head>
        <Script id="intro-state" strategy="beforeInteractive">
          {introScript}
        </Script>
      </head>
      <body>
        <a
          href="#main"
          className="t-ui fixed left-4 top-4 z-[200] -translate-y-24 rounded-full bg-dark px-5 py-3 text-light transition-transform focus:translate-y-0"
        >
          Skip to content
        </a>
        <IntroProvider>
          <TransitionProvider>
            <Preloader />
            <SmoothScroll />
            <CustomCursor />
            <Header />
            {children}
          </TransitionProvider>
        </IntroProvider>
      </body>
    </html>
  );
}
