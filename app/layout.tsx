import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { ThemeProvider } from "@/components/ThemeProvider";
import { OfflineScreen } from "@/components/OfflineScreen";
import { PwaRegister } from "@/components/PwaRegister";
import { SmoothScroll } from "@/components/SmoothScroll";
import { VisitorTracker } from "@/modules/vis/components/VisitorTracker";
import "./globals.css";

// Bespoke Studio Typography (Indian Type Foundry - 100% Non-Google Custom Fonts)
const generalSans = localFont({
  src: [
    {
      path: "../public/fonts/general-sans-600.woff2",
      weight: "600",
      style: "normal",
    },
    {
      path: "../public/fonts/general-sans-700.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-heading",
  fallback: ["Satoshi", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "sans-serif"],
  display: "swap",
});

const satoshi = localFont({
  src: [
    {
      path: "../public/fonts/satoshi-400.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../public/fonts/satoshi-500.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../public/fonts/satoshi-700.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-sans",
  fallback: ["Plus Jakarta Sans", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "sans-serif"],
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  viewportFit: "cover",
  themeColor: "#0f4c81",
};

import { JsonLd } from "@/components/seo/JsonLd";
import {
  medicalOrganizationSchema,
  webSiteSchema,
  globalFaqSchema,
  howToVerificationSchema,
  SITE_URL,
} from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Med Global Network (MGN) — Official Healthcare Professional Network & CME Platform",
    template: "%s | Med Global Network (MGN)",
  },
  description:
    "Official Med Global Network (MGN). Verified network connecting doctors, surgeons, and therapists for accredited CME, clinical case discussions, and medical jobs.",
  keywords: [
    "Med Global Network",
    "MedGlobalNetwork",
    "MGN",
    "MGN.life",
    "mgn life",
    "med global network login",
    "med global network official",
    "medical network",
    "verified doctors",
    "CME courses",
    "healthcare jobs",
    "medical camps",
    "clinical case discussions",
    "surgery webinars",
    "medical research collaboration",
    "physiotherapy rehabilitation",
    "telemedicine",
    "medical directory",
    "hospital recruitment",
    "doctor social network",
    "physician networking",
    "medical conferences",
  ],
  authors: [{ name: "MedGlobalNetwork Editorial & Medical Advisory Board", url: SITE_URL }],
  creator: "MedGlobalNetwork",
  publisher: "MedGlobalNetwork",
  category: "Health & Medicine",
  classification: "Medical Network & Healthcare Education",
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: "Med Global Network",
    title: "Med Global Network (MGN) — Healthcare Professional Network & CME Platform",
    description:
      "Global verified network connecting doctors, surgeons, physical therapists, and researchers on Med Global Network (MGN).",
    images: [
      {
        url: "/auth-hero-3d.jpg",
        width: 1200,
        height: 630,
        alt: "Med Global Network Healthcare Professional Ecosystem",
      },
      {
        url: "/icon-512.png",
        width: 512,
        height: 512,
        alt: "Med Global Network Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@MedGlobalNet",
    creator: "@MedGlobalNet",
    title: "Med Global Network (MGN) — Healthcare Professional Network & CME Platform",
    description:
      "Global verified social and continuous medical learning ecosystem connecting healthcare professionals, doctors, surgeons, physical therapists, and researchers.",
    images: ["/auth-hero-3d.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  manifest: "/manifest.webmanifest",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "MGN",
  },
  icons: {
    icon: "/icon-192.png",
    apple: "/icon-192.png",
  },
  verification: {
    google:
      process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ||
      process.env.GOOGLE_SITE_VERIFICATION ||
      "",
    other: {
      "msvalidate.01":
        process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION ||
        process.env.BING_SITE_VERIFICATION ||
        "",
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${satoshi.variable} ${generalSans.variable} h-full antialiased`}
    >
      <head>
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="MGN" />
        <link rel="apple-touch-icon" href="/icon-192.png" />
        <link rel="manifest" href="/manifest.json" />
        <JsonLd schema={[medicalOrganizationSchema, webSiteSchema, globalFaqSchema, howToVerificationSchema]} />
        <script
          suppressHydrationWarning
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var s=localStorage.getItem('mgn_theme');var t=s||'light';var d=t==='dark'||(t==='system'&&window.matchMedia('(prefers-color-scheme: dark)').matches);if(d){document.documentElement.classList.add('dark');document.documentElement.style.colorScheme='dark';}else{document.documentElement.classList.remove('dark');document.documentElement.style.colorScheme='light';}}catch(e){}})();`,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col font-sans bg-[#faf9f8] dark:bg-[#0d1117] text-[#171717] dark:text-[#f0f6fc] antialiased selection:bg-[#0f4c81]/15 selection:text-[#0f4c81]">
        <ThemeProvider>
          <SmoothScroll />
          <OfflineScreen />
          <PwaRegister />
          <VisitorTracker />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
