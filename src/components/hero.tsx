"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowDown, Github, Linkedin, Mail, MapPin, Rocket } from "lucide-react";
import { personal, personalText } from "@/data/content";
import { translations } from "@/data/translations";
import { useLanguage } from "@/lib/language-context";
import { BASE_PATH } from "@/lib/base-path";
import { TypingTitles } from "@/components/typing-titles";

export function Hero() {
  const { lang } = useLanguage();
  const t = translations.hero;

  // Soft spotlight that follows the cursor; positioned via CSS variables to avoid re-renders.
  function handleMouseMove(e: React.MouseEvent<HTMLElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--spot-x", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--spot-y", `${e.clientY - rect.top}px`);
  }

  return (
    <section
      id="top"
      onMouseMove={handleMouseMove}
      className="hero-spotlight relative overflow-hidden border-b border-border"
    >
      {/* Full-bleed background photo on the right, fading into the page background */}
      <motion.div
        aria-hidden
        initial={{ opacity: 0, scale: 1.04 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        style={{ position: "absolute" }}
        className="hero-bg-photo pointer-events-none inset-y-0 right-0 w-full md:w-[62%]"
      >
        <Image
          src={`${BASE_PATH}/images/hero-bg.jpg`}
          alt=""
          fill
          priority
          sizes="(min-width: 768px) 62vw, 100vw"
          className="object-cover object-[60%_30%]"
        />
        {/* Darkening veil for text contrast on small screens */}
        <div className="absolute inset-0 bg-background/60 md:bg-background/10" />
      </motion.div>

      <div className="mx-auto flex min-h-[88vh] max-w-5xl xl:max-w-6xl 2xl:max-w-[84rem] flex-col justify-center gap-12 px-6 py-24">
        <div className="flex max-w-2xl flex-col md:flex-1">
          <motion.a
            href="#startup"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-5 inline-flex w-fit items-center gap-2 rounded-full border border-accent/40 bg-accent-soft px-3 py-1.5 text-xs font-medium text-accent transition-colors hover:border-accent sm:text-sm"
          >
            <Rocket size={14} />
            {personal.company.role} · {personal.company.name}
          </motion.a>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-balance text-4xl font-bold tracking-tight sm:text-6xl"
          >
            {personal.name}
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="mt-3 h-7 text-lg font-medium sm:text-xl"
          >
            <TypingTitles />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-4 max-w-2xl text-balance text-lg text-muted-foreground sm:text-xl"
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
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-6 flex items-center gap-2 text-sm text-muted-foreground"
          >
            <MapPin size={14} />
            {personalText.location[lang]}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <a
              href="#projects"
              className="rounded-lg bg-accent px-5 py-2.5 text-sm font-medium text-background transition-opacity hover:opacity-90"
            >
              {t.viewProjects[lang]}
            </a>
            <a
              href="#startup"
              className="flex items-center gap-2 rounded-lg border border-accent/60 px-5 py-2.5 text-sm font-medium text-accent transition-colors hover:bg-accent-soft"
            >
              <Rocket size={14} />
              {t.startup[lang]}
            </a>
            <a
              href={`mailto:${personal.email}`}
              className="flex items-center gap-2 rounded-lg border border-border px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-accent hover:text-accent"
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
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-border text-foreground transition-colors hover:border-accent hover:text-accent"
            >
              <Github size={16} />
            </a>
            <a
              href={personal.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              title="LinkedIn"
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-border text-foreground transition-colors hover:border-accent hover:text-accent"
            >
              <Linkedin size={16} />
            </a>
          </motion.div>

          <motion.a
            href="#about"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="mt-16 hidden items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-accent md:flex"
          >
            <ArrowDown size={14} className="animate-bounce" />
            {t.moreInfo[lang]}
          </motion.a>
        </div>

      </div>
    </section>
  );
}
