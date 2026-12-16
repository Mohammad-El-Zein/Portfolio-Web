"use client";

import { ArrowUp } from "lucide-react";
import { personal } from "@/data/content";
import { translations } from "@/data/translations";
import { useLanguage } from "@/lib/language-context";

export function Footer() {
  const { lang } = useLanguage();

  return (
    <footer className="relative overflow-hidden border-t border-border">
      <div className="mx-auto flex max-w-5xl xl:max-w-6xl 2xl:max-w-[84rem] flex-col items-center justify-between gap-3 px-6 pt-8 text-sm text-muted-foreground sm:flex-row">
        <p>
          © {new Date().getFullYear()} {personal.name}
        </p>
        <p className="font-mono-accent">{translations.footer.builtWith[lang]}</p>
        <a href="#top" className="flex items-center gap-1.5 transition-colors hover:text-accent">
          <ArrowUp size={14} /> {lang === "de" ? "Nach oben" : "Back to top"}
        </a>
      </div>
      <p aria-hidden className="footer-wordmark select-none whitespace-nowrap text-center font-bold leading-none tracking-tighter">
        EL ZEIN
      </p>
    </footer>
  );
}
