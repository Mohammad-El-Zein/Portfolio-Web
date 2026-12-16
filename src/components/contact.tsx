"use client";

import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail, MapPin } from "lucide-react";
import { useState } from "react";
import { Reveal } from "@/components/reveal";
import { personal, personalText } from "@/data/content";
import { translations } from "@/data/translations";
import { useLanguage } from "@/lib/language-context";

export function Contact() {
  const { lang } = useLanguage();
  const t = translations.contactFinale;
  const [copied, setCopied] = useState(false);

  function copy() {
    navigator.clipboard?.writeText(personal.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  }

  return (
    <section id="contact" className="relative overflow-hidden">
      <div className="contact-glow pointer-events-none absolute inset-0" aria-hidden />
      <div className="relative mx-auto max-w-5xl xl:max-w-6xl 2xl:max-w-[84rem] px-6 py-28 sm:py-36">
        <Reveal>
          <p className="mb-6 flex items-center gap-3 font-mono-accent text-sm text-accent">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-accent" />
            </span>
            06 · {t.eyebrow[lang]}
          </p>
          <h2 className="text-balance text-5xl font-bold leading-[0.95] tracking-tight sm:text-7xl lg:text-8xl">
            {t.line1[lang]}
            <br />
            <span className="text-gradient">{t.line2[lang]}</span>
          </h2>
          <p className="mt-8 max-w-xl text-lg text-muted-foreground">{translations.contact.body[lang]}</p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-12 flex flex-col gap-4 sm:flex-row sm:items-center">
            <a
              href={`mailto:${personal.email}`}
              className="group flex items-center justify-between gap-6 rounded-2xl bg-accent px-6 py-5 text-background transition-transform hover:-translate-y-0.5 sm:min-w-[26rem]"
            >
              <span className="flex items-center gap-3 text-base font-semibold sm:text-lg">
                <Mail size={20} />
                {personal.email}
              </span>
              <ArrowUpRight size={22} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
            <button
              type="button"
              onClick={copy}
              className="flex items-center justify-center gap-2 rounded-2xl border border-border px-5 py-5 text-sm font-medium transition-colors hover:border-accent hover:text-accent"
            >
              {copied ? <Check size={16} /> : <Copy size={16} />}
              {copied ? t.copied[lang] : t.copy[lang]}
            </button>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-border pt-8 text-sm">
            <a href={personal.linkedin} target="_blank" rel="noreferrer" className="group flex items-center gap-2 font-medium transition-colors hover:text-accent">
              <Linkedin size={16} /> LinkedIn
              <ArrowUpRight size={14} className="opacity-50 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <a href={personal.github} target="_blank" rel="noreferrer" className="group flex items-center gap-2 font-medium transition-colors hover:text-accent">
              <Github size={16} /> GitHub
              <ArrowUpRight size={14} className="opacity-50 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <span className="flex items-center gap-2 text-muted-foreground">
              <MapPin size={16} /> {personalText.location[lang]}
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
