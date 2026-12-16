"use client";

import Image from "next/image";
import {
  ArrowRight,
  Award,
  ExternalLink,
  Github,
  GraduationCap,
  Languages,
  Linkedin,
  MapPin,
} from "lucide-react";
import { useState } from "react";
import { AboutStoryModal } from "@/components/about-story-modal";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { certifications, education, languages, personal, personalText, startup } from "@/data/content";
import { translations } from "@/data/translations";
import { useLanguage } from "@/lib/language-context";
import { BASE_PATH } from "@/lib/base-path";

export function About() {
  const { lang } = useLanguage();
  const t = translations.about;
  const [storyOpen, setStoryOpen] = useState(false);

  return (
    <section id="about" className="border-b border-border">
      <div className="mx-auto max-w-5xl xl:max-w-6xl 2xl:max-w-[84rem] px-6 py-24">
        <Reveal>
          <SectionHeading index="01" title={translations.sectionTitles.about[lang]} />
        </Reveal>

        <div className="grid gap-10 lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)] lg:gap-14">
          {/* ---------- Profile card ---------- */}
          <Reveal>
            <aside className="rounded-2xl border border-border bg-surface p-8 text-center lg:sticky lg:top-24">
              <div className="photo-frame mx-auto">
                <div className="photo-spin-ring" />
                <div className="photo-spin-ring-outer" />
                <Image
                  src={`${BASE_PATH}/images/profile-sm.jpg`}
                  alt={personal.name}
                  width={320}
                  height={320}
                />
              </div>

              <h3 className="mt-8 text-2xl font-bold tracking-tight">{personal.name}</h3>
              <p className="mt-1 font-mono-accent text-sm text-accent">Software Engineer</p>
              <p className="mt-3 flex items-center justify-center gap-1.5 text-sm text-muted-foreground">
                <MapPin size={14} />
                {personalText.location[lang]}
              </p>

              <div className="mt-5 flex justify-center gap-3">
                <a
                  href={personal.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-border transition-colors hover:border-accent hover:text-accent"
                >
                  <Github size={16} />
                </a>
                <a
                  href={personal.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-border transition-colors hover:border-accent hover:text-accent"
                >
                  <Linkedin size={16} />
                </a>
              </div>

              <div className="mt-7 border-t border-border pt-6 text-left">
                <div className="mb-3 flex items-center gap-2 text-sm font-semibold">
                  <Languages size={16} className="text-accent" />
                  {t.languagesHeading[lang]}
                </div>
                <ul className="space-y-2 text-sm">
                  {languages.map((l) => (
                    <li key={l.name.de} className="flex items-center justify-between">
                      <span className="text-foreground">{l.name[lang]}</span>
                      <span className="font-mono-accent text-xs text-muted-foreground">{l.level[lang]}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </Reveal>

          {/* ---------- Story, startup, education ---------- */}
          <div className="flex min-w-0 flex-col gap-8">
            <Reveal delay={0.05}>
              <p className="mb-3 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.25em] text-accent">
                <span className="h-px w-8 bg-accent" />
                {t.whoIAm[lang]}
              </p>
              <p className="text-balance text-2xl font-semibold leading-snug tracking-tight sm:text-3xl">
                {t.lead[lang]}
              </p>
              <p className="mt-6 leading-relaxed text-muted-foreground">{t.paragraph1[lang]}</p>
              <p className="mt-4 leading-relaxed text-muted-foreground">{t.paragraph2[lang]}</p>
              <button
                type="button"
                onClick={() => setStoryOpen(true)}
                className="mt-6 inline-flex items-center gap-1.5 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-background transition-opacity hover:opacity-90"
              >
                {t.readMore[lang]}
                <ArrowRight size={14} />
              </button>
            </Reveal>

            {/* Bytelyn Technologies */}
            <Reveal delay={0.1}>
              <div className="group relative overflow-hidden rounded-2xl border border-accent/30 bg-surface p-6 sm:p-7">
                <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-accent/10 blur-3xl" />
                <div className="relative flex flex-col gap-5 sm:flex-row sm:items-start">
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl border border-border bg-white/90">
                    <Image src={startup.logo} alt="" width={48} height={48} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                      {t.founderLabel[lang]}
                    </p>
                    <h3 className="mt-1 text-xl font-bold">{startup.name}</h3>
                    <p className="text-sm text-muted-foreground">{t.founderSince[lang]}</p>
                    <p className="mt-3 leading-relaxed text-muted-foreground">{startup.tagline[lang]}</p>
                    <div className="mt-5 flex flex-wrap gap-3">
                      <a
                        href={startup.url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-accent/60 px-4 py-2 text-sm font-medium text-accent transition-colors hover:bg-accent-soft"
                      >
                        <ExternalLink size={14} />
                        {t.visitWebsite[lang]}
                      </a>
                      <a
                        href="#startup"
                        className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium text-foreground transition-colors hover:text-accent"
                      >
                        {t.learnMoreStartup[lang]}
                        <ArrowRight size={14} />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>

            <div className="grid gap-6 md:grid-cols-2">
              {/* Education timeline */}
              <Reveal delay={0.15}>
                <div className="h-full rounded-2xl border border-border bg-surface p-6">
                  <div className="mb-5 flex items-center gap-2">
                    <GraduationCap size={18} className="text-accent" />
                    <h3 className="font-semibold">{t.educationHeading[lang]}</h3>
                  </div>
                  <ol className="relative space-y-6 border-l border-border pl-5">
                    {education.map((item) => (
                      <li key={item.degree.en} className="relative">
                        <span className="absolute -left-[1.6rem] top-1.5 h-2.5 w-2.5 rounded-full bg-accent ring-4 ring-accent-soft" />
                        <p className="font-medium">{item.degree[lang]}</p>
                        <p className="text-sm text-accent">{item.school}</p>
                        <p className="mt-1 text-sm text-muted-foreground">{item.detail[lang]}</p>
                        {item.thesis && (
                          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                            <span className="font-medium text-foreground">{t.bachelorThesisLabel[lang]} </span>
                            {item.thesis[lang]}
                          </p>
                        )}
                      </li>
                    ))}
                  </ol>
                </div>
              </Reveal>

              {/* Certifications */}
              <Reveal delay={0.2}>
                <div className="h-full rounded-2xl border border-border bg-surface p-6">
                  <div className="mb-5 flex items-center gap-2">
                    <Award size={18} className="text-accent" />
                    <h3 className="font-semibold">{t.certificationsHeading[lang]}</h3>
                  </div>
                  <ul className="space-y-3">
                    {certifications.map((cert) => (
                      <li key={cert.name} className="rounded-xl border border-border p-4">
                        <p className="text-sm font-medium">{cert.name}</p>
                        <span className="mt-2 inline-block rounded-full bg-accent-soft px-2.5 py-0.5 font-mono-accent text-xs text-accent">
                          {cert.status[lang]}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </div>

      <AboutStoryModal open={storyOpen} onClose={() => setStoryOpen(false)} />
    </section>
  );
}
