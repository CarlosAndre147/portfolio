"use client";

import Link from "next/link";
import Navbar from "@/components/ui/Navbar";
import Footer from "@/components/ui/Footer";
import { useLanguage } from "@/components/providers/LanguageProvider";

export default function Blog() {
  const { dict, lang } = useLanguage();
  const { common } = dict;

  return (
    <>
      <Navbar />
      <main className="min-h-[80vh] flex flex-col items-center justify-center pt-20 px-6">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-[var(--text-primary)] mb-6 text-center">
          {common.blogComingSoon}
        </h1>
        <p className="text-[var(--text-secondary)] text-lg mb-8 max-w-md text-center">
          {common.blogDescription}
        </p>
        <Link 
          href={`/${lang}`}
          className="px-6 py-3 bg-[var(--surface)] border border-[var(--border-color)] text-[var(--text-primary)] font-semibold rounded-lg hover:border-[var(--border-hover)] transition-all"
        >
          {common.backToPortfolio}
        </Link>
      </main>
      <Footer />
    </>
  );
}
