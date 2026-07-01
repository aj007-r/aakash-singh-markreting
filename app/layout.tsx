import type { Metadata } from "next";
import { Sora, Inter, Manrope } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import AIChatbot from "@/components/AIChatbot";
import { site } from "@/lib/data";

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | ${site.title}`,
    template: `%s | ${site.name}`,
  },
  description:
    "Aakash Singh is an AI-Powered Marketing Consultant, Growth Strategist, and Founder helping ambitious brands scale revenue with data-driven, AI-first marketing systems.",
  keywords: [
    "Aakash Singh",
    "AI Marketing Consultant",
    "Growth Strategist",
    "Fractional CMO",
    "Performance Marketing",
    "Marketing Automation",
    "Brand Strategy",
  ],
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  openGraph: {
    type: "website",
    url: site.url,
    siteName: site.name,
    title: `${site.name} | ${site.title}`,
    description:
      "AI-powered growth strategy, performance marketing, and brand positioning for founders who want to lead their category.",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: site.name }],
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} | ${site.title}`,
    description:
      "AI-powered growth strategy, performance marketing, and brand positioning for ambitious founders.",
    images: ["/og-image.jpg"],
  },
  alternates: { canonical: site.url },
  robots: { index: true, follow: true },
  icons: { icon: "/favicon.ico" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${site.url}/#person`,
      name: site.name,
      url: site.url,
      jobTitle: "AI-Powered Marketing Consultant & Growth Strategist",
      email: site.email,
      sameAs: [site.linkedin, site.twitter, site.instagram],
    },
    {
      "@type": "ProfessionalService",
      "@id": `${site.url}/#service`,
      name: `${site.name} — Growth & Marketing Consulting`,
      url: site.url,
      email: site.email,
      priceRange: "$$$",
      founder: { "@id": `${site.url}/#person` },
    },
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      url: site.url,
      name: site.name,
      publisher: { "@id": `${site.url}/#person` },
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`${sora.variable} ${inter.variable} ${manrope.variable} font-body`}>
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-brand-blue focus:text-white focus:px-4 focus:py-2 focus:rounded-full"
          >
            Skip to content
          </a>
          {children}
          <WhatsAppFloat />
          <AIChatbot />
        </ThemeProvider>
      </body>
    </html>
  );
}
