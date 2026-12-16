"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowDown, Github, Linkedin, Mail, MapPin, Rocket } from "lucide-react";
import { personal, personalText } from "@/data/content";
import { translations } from "@/data/translations";
import { useLanguage } from "@/lib/language-context";
import { BASE_PATH } from "@/lib/base-path";
import { TypingTitles } from "@/components/typing-titles";

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay },
});

export function Hero() {
  const { lang } = useLanguage();
  const t = translations.hero;

  return (
    // Solid dark background (themed via .hero-theme): the animated site background only shows on the other sections.
    <section id="top" className="hero-theme relative isolate overflow-hidden bg-background text-foreground">
      {/* Photo covering the right side, fading into black on the left */}
      <motion.div
        aria-hidden
        initial={{ opacity: 0, scale: 1.05 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.4, ease: "easeOut" }}
        className="hero-bg-photo pointer-events-none absolute inset-y-0 right-0 -z-10 w-full md:w-[68%]"
      >
        <Image
          src={`${BASE_PATH}/images/hero-bg.jpg`}
          alt=""
          fill
          priority
          sizes="(min-width: 768px) 68vw, 100vw"
          className="object-cover object-[62%_28%]"
        />
        <div className="absolute inset-0 bg-black/55 md:bg-black/10" />
      </motion.div>

      <div className="mx-auto flex min-h-[100svh] max-w-5xl xl:max-w-6xl 2xl:max-w-[84rem] flex-col justify-center px-6 pb-20 pt-32">
        <div className="max-w-2xl">
          <motion.a
            href="#startup"
            {...fadeUp(0)}
            className="mb-5 inline-flex w-fit items-center gap-2 rounded-full border border-accent/40 bg-accent-soft px-3 py-1.5 text-xs font-medium text-accent backdrop-blur-sm transition-colors hover:border-accent sm:text-sm"
          >
            <Rocket size={14} />
            {personal.company.role} · {personal.company.name}
          </motion.a>

          <motion.h1
            {...fadeUp(0.1)}
            className="text-balance text-4xl font-bold tracking-tight sm:text-6xl"
          >
            {personal.name}
          </motion.h1>

          <motion.div {...fadeUp(0.15)} className="mt-3 h-7 text-lg font-medium sm:text-xl">
            <TypingTitles />
          </motion.div>

          <motion.p
            {...fadeUp(0.2)}
            className="mt-4 max-w-2xl text-balance text-lg text-foreground/80 sm:text-xl"
          >
            {t.introLead[lang]}{" "}
            {t.introItems[lang].map((item, i) => (
              <span key={item}>
                <span className="text-foreground">{item}</span>
                {i < t.introItems[lang].length - 2 && ", "}
                {i === t.introItems[lang].length - 2 && ` ${t.introJoiner[lang]} `}
              </span>
            ))}
            .
          </motion.p>

          <motion.div
            {...fadeUp(0.3)}
            className="mt-6 flex items-center gap-2 text-sm text-foreground/70"
          >
            <MapPin size={14} />
            {personalText.location[lang]}
          </motion.div>

          <motion.div {...fadeUp(0.4)} className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="rounded-lg bg-accent px-5 py-2.5 text-sm font-medium text-background transition-opacity hover:opacity-90"
            >
              {t.viewProjects[lang]}
            </a>
            <a
              href="#startup"
              className="flex items-center gap-2 rounded-lg border border-accent/60 bg-black/20 px-5 py-2.5 text-sm font-medium text-accent backdrop-blur-sm transition-colors hover:bg-accent-soft"
            >
              <Rocket size={14} />
              {t.startup[lang]}
            </a>
            <a
              href={`mailto:${personal.email}`}
              className="flex items-center gap-2 rounded-lg border border-border bg-black/20 px-5 py-2.5 text-sm font-medium text-foreground backdrop-blur-sm transition-colors hover:border-accent hover:text-accent"
            >
              <Mail size={14} />
              {t.contact[lang]}
            </a>
            <a
              href={personal.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              title="GitHub"
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-black/20 text-foreground backdrop-blur-sm transition-colors hover:border-accent hover:text-accent"
            >
              <Github size={16} />
            </a>
            <a
              href={personal.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              title="LinkedIn"
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-black/20 text-foreground backdrop-blur-sm transition-colors hover:border-accent hover:text-accent"
            >
              <Linkedin size={16} />
            </a>
          </motion.div>

          <motion.a
            href="#about"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="mt-16 hidden items-center gap-2 text-sm text-foreground/70 transition-colors hover:text-accent md:flex"
          >
            <ArrowDown size={14} className="animate-bounce" />
            {t.moreInfo[lang]}
          </motion.a>
        </div>
      </div>
    </section>
  );
}
