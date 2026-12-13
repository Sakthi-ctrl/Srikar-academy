import type { Metadata } from "next";
import { DM_Sans, IBM_Plex_Mono, IBM_Plex_Sans } from "next/font/google";
import Script from "next/script";
import { ACADEMY_INFO } from "@/lib/brand";
import { getCategories, getCourses, getSiteContentMap } from "@/lib/db";
import { buildOrganizationJsonLd } from "@/lib/seo";
import { SiteChrome } from "@/components/layout/SiteChrome";
import "./globals.css";

const ibmPlexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-ibm-plex-sans",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-ibm-plex-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(ACADEMY_INFO.siteUrl),
  title: {
    default: "Srikara Academy | Training And Placement Academy in Coimbatore",
    template: "%s | Srikara Academy",
  },
  description:
    "Srikara Academy is a practical corporate education and career development academy in Coimbatore offering training in Software Development, Data Science, AI & ML, Accounting, Tally, Zoho Books, GST, Digital Marketing, and UX/UI Design.",
  keywords: [
    "Srikara Academy",
    "Training and Placement Academy Coimbatore",
    "Java Full Stack Training Coimbatore",
    "Python Full Stack GenAI",
    "Data Analytics Course",
    "Tally Prime GST Zoho Books Training",
    "AI Digital Marketing Course",
    "UX UI Design Course",
  ],
  openGraph: {
    type: "website",
    siteName: ACADEMY_INFO.name,
    locale: "en_IN",
    images: ["/images/hero-students.jpg"],
  },
};

export const dynamic = "force-dynamic";

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [categories, courses, siteContent] = await Promise.all([
    getCategories(),
    getCourses({ publishedOnly: true }),
    getSiteContentMap(),
  ]);
  const orgJsonLd = buildOrganizationJsonLd();
  const gaId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;

  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${ibmPlexSans.variable} ${dmSans.variable} ${ibmPlexMono.variable}`}
    >
      <body
        suppressHydrationWarning
        className="min-h-screen bg-white font-sans text-[#111111] antialiased"
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-lg focus:bg-[#B90012] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />

        {gaId && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
              strategy="afterInteractive"
            />
            <Script id="ga4-init" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', '${gaId}');`}
            </Script>
          </>
        )}

        <SiteChrome
          categories={categories}
          courses={courses}
          announcementText={siteContent.announcement_bar_text}
        >
          {children}
        </SiteChrome>
      </body>
    </html>
  );
}
