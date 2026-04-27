import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { getDictionary } from "@/lib/dictionaries";
import { absoluteUrl, siteUrl, supportedLanguages } from "@/lib/seo";
import Providers from "@/components/Providers";
import "../globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export function generateStaticParams() {
  return supportedLanguages.map((lang) => ({ lang }));
}


export async function generateMetadata(props: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const params = await props.params;
  const dict = getDictionary(params.lang);
  const canonicalPath = `/${params.lang}`;
  const canonicalUrl = absoluteUrl(canonicalPath);
  const ogLocale = params.lang === "pt" ? "pt_BR" : "en_US";
  
  return {
    title: `${dict.personalInfo.firstName} — ${dict.personalInfo.title}`,
    description: dict.personalInfo.bio,
    metadataBase: new URL(siteUrl),
    alternates: {
      canonical: canonicalPath,
      languages: {
        "pt-BR": "/pt",
        en: "/en",
        "x-default": "/en",
      },
    },
    keywords: [
      "Carlos Andre",
      "Fullstack Developer",
      "Next.js",
      "NestJS",
      "TypeScript",
      "Software Engineer",
      "Portfolio",
    ],
    category: "technology",
    authors: [{ name: dict.personalInfo.name, url: canonicalUrl }],
    creator: dict.personalInfo.name,
    publisher: dict.personalInfo.name,
    openGraph: {
      type: "website",
      url: canonicalUrl,
      title: `${dict.personalInfo.firstName} — ${dict.personalInfo.title}`,
      description: dict.personalInfo.bio,
      siteName: `${dict.personalInfo.firstName} Portfolio`,
      locale: ogLocale,
      images: [
        {
          url: absoluteUrl(dict.personalInfo.avatarPath),
          width: 512,
          height: 512,
          alt: dict.personalInfo.name,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${dict.personalInfo.firstName} — ${dict.personalInfo.title}`,
      description: dict.personalInfo.bio,
      images: [absoluteUrl(dict.personalInfo.avatarPath)],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    verification: {
      google: process.env.GOOGLE_SITE_VERIFICATION,
      other: {
        "msvalidate.01": process.env.BING_SITE_VERIFICATION || "",
      },
    },
  };
}

export default async function RootLayout(props: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const params = await props.params;
  const dict = getDictionary(params.lang);
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: dict.personalInfo.name,
    jobTitle: dict.personalInfo.title,
    description: dict.personalInfo.bio,
    url: absoluteUrl(`/${params.lang}`),
    image: absoluteUrl(dict.personalInfo.avatarPath),
    email: dict.personalInfo.email,
    address: {
      "@type": "PostalAddress",
      addressLocality: dict.personalInfo.location,
      addressCountry: params.lang === "pt" ? "BR" : "Brazil",
    },
    sameAs: dict.personalInfo.socialLinks.map((link) => link.url),
  };

  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: `${dict.personalInfo.firstName} Portfolio`,
    url: absoluteUrl("/"),
    inLanguage: params.lang === "pt" ? "pt-BR" : "en",
  };
  
  return (
    <html lang={params.lang} suppressHydrationWarning data-scroll-behavior="smooth">
      <body
        suppressHydrationWarning
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
        <Providers>{props.children}</Providers>
        <Analytics />
      </body>
    </html>
  );
}
