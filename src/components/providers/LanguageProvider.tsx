"use client";

import React, { createContext, useContext } from "react";
import { Dictionary } from "@/lib/dictionaries/types";
import { getDictionary } from "@/lib/dictionaries";

interface LanguageContextType {
  dict: Dictionary;
  lang: string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ 
  children, 
  lang 
}: { 
  children: React.ReactNode; 
  lang: string;
}) {
  const dict = getDictionary(lang);

  return (
    <LanguageContext.Provider value={{ dict, lang }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
