"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowDown, ArrowRight, Github, Linkedin, Mail, MapPin, Rocket } from "lucide-react";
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
  const [firstName, ...rest] = personal.name.split(" ");
  const lastName = rest.join(" ");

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
            className="mb-6 inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.25em] text-accent transition-opacity hover:opacity-80 sm:text-sm"
          >
            <span className="h-px w-10 bg-accent" />
            {personal.company.role} · {personal.company.name}
          </motion.a>

          <motion.h1
            {...fadeUp(0.1)}
            className="text-5xl font-extrabold leading-[0.95] tracking-tight sm:text-7xl lg:text-8xl"
          >
            {firstName}
            <br />
            <span className="text-accent">{lastName}.</span>
          </motion.h1>

          <motion.div {...fadeUp(0.18)} className="mt-6 h-7 text-lg font-medium sm:text-xl">
            <TypingTitles />
          </motion.div>

          <motion.p
            {...fadeUp(0.24)}
            className="mt-4 max-w-xl text-balance text-lg text-foreground/80 sm:text-xl"
          >
            {t.introLead[lang]}{" "}
            {t.introItems[lang].map((item, i) => (
              <span key={item}>
                <span className="font-medium text-foreground">{item}</span>
                {i < t.introItems[lang].length - 2 && ", "}
                {i === t.introItems[lang].length - 2 && ` ${t.introJoiner[lang]} `}
              </span>
            ))}
            .
          </motion.p>

          <motion.div {...fadeUp(0.32)} className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="rounded-full bg-accent px-7 py-3 text-sm font-semibold uppercase tracking-wider text-background transition-opacity hover:opacity-90"
            >
              {t.viewProjects[lang]}
            </a>
            <a
              href="#startup"
              className="flex items-center gap-2 rounded-full border border-foreground/30 bg-black/30 px-6 py-3 text-sm font-semibold text-foreground backdrop-blur-sm transition-colors hover:border-accent hover:text-accent"
            >
              <Rocket size={15} />
              {t.startup[lang]}
            </a>
            <a
              href={`mailto:${personal.email}`}
              className="group flex items-center gap-1.5 border-b border-foreground/60 pb-0.5 text-sm font-medium text-foreground transition-colors hover:border-accent hover:text-accent"
            >
              <Mail size={14} />
              {t.contact[lang]}
              <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" />
            </a>
          </motion.div>

          <motion.div
            {...fadeUp(0.4)}
            className="mt-8 flex flex-wrap items-center gap-5 text-sm text-foreground/70"
          >
            <span className="flex items-center gap-2">
              <MapPin size={14} className="text-accent" />
              {personalText.location[lang]}
            </span>
            <a
              href={personal.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              title="GitHub"
              className="transition-colors hover:text-accent"
            >
              <Github size={18} />
            </a>
            <a
              href={personal.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              title="LinkedIn"
              className="transition-colors hover:text-accent"
            >
              <Linkedin size={18} />
            </a>
          </motion.div>
        </div>

        <motion.a
          href="#about"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.9 }}
          className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 items-center gap-2 text-xs uppercase tracking-[0.2em] text-foreground/60 transition-colors hover:text-accent md:flex"
        >
          <ArrowDown size={14} className="animate-bounce" />
          {t.moreInfo[lang]}
        </motion.a>
      </div>
    </section>
  );
}
