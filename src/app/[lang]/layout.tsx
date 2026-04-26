import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { getDictionary } from "@/lib/dictionaries";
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
  return [{ lang: "pt" }, { lang: "en" }];
}


export async function generateMetadata(props: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const params = await props.params;
  const dict = getDictionary(params.lang);
  
  return {
    title: `${dict.personalInfo.firstName} — ${dict.personalInfo.title}`,
    description: dict.personalInfo.bio,
  };
}

import { LanguageProvider } from "@/components/providers/LanguageProvider";

export default async function RootLayout(props: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const params = await props.params;
  
  return (
    <html lang={params.lang} suppressHydrationWarning data-scroll-behavior="smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <LanguageProvider lang={params.lang}>
          {props.children}
        </LanguageProvider>
      </body>
    </html>
  );
}
