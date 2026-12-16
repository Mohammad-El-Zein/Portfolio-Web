"use client";

import Image from "next/image";
import { ArrowRight, Award, ExternalLink, GraduationCap, Languages } from "lucide-react";
import { useState } from "react";
import { AboutStoryModal } from "@/components/about-story-modal";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { certifications, education, languages, personal, startup } from "@/data/content";
import { translations } from "@/data/translations";
import { useLanguage } from "@/lib/language-context";
import { BASE_PATH } from "@/lib/base-path";

const card = "spotlight flex h-full flex-col rounded-2xl border border-border bg-surface p-6";

function CardTitle({ icon, children }: { icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="mb-5 flex items-center gap-2.5">
      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent-soft text-accent">{icon}</span>
      <h3 className="font-semibold">{children}</h3>
    </div>
  );
}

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

        {/* ---------- Photo + intro ---------- */}
        <div className="grid items-center gap-12 md:grid-cols-[auto_minmax(0,1fr)] md:gap-16">
          <Reveal>
            <div className="photo-frame about-photo mx-auto">
              <div className="photo-spin-ring" />
              <div className="photo-spin-ring-outer" />
              <Image src={`${BASE_PATH}/images/profile-sm.jpg`} alt={personal.name} width={360} height={360} />
            </div>
          </Reveal>

          <Reveal delay={0.05}>
            <p className="mb-4 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.25em] text-accent">
              <span className="h-px w-8 bg-accent" />
              {t.whoIAm[lang]}
            </p>
            <h3 className="text-balance text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
              {t.lead[lang]}
            </h3>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">{t.paragraph1[lang]}</p>
            <button
              type="button"
              onClick={() => setStoryOpen(true)}
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-background transition-opacity hover:opacity-90"
            >
              {t.readMore[lang]}
              <ArrowRight size={15} />
            </button>
          </Reveal>
        </div>

        {/* ---------- Three equal cards ---------- */}
        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {/* Startup */}
          <Reveal className="h-full">
            <div className={`${card} relative overflow-hidden border-accent/40`}>
              <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-accent/15 blur-3xl" />
              <div className="relative flex items-center gap-4">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-white">
                  <Image src={startup.logo} alt="" width={42} height={42} />
                </div>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">
                    {t.founderLabel[lang]}
                  </p>
                  <h3 className="text-lg font-bold leading-tight">{startup.name}</h3>
                  <p className="text-sm text-muted-foreground">{t.founderSince[lang]}</p>
                </div>
              </div>
              <p className="relative mt-5 flex-1 leading-relaxed text-muted-foreground">{startup.tagline[lang]}</p>
              <div className="relative mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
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
                  className="inline-flex items-center gap-1.5 text-sm font-medium transition-colors hover:text-accent"
                >
                  {t.learnMoreStartup[lang]}
                  <ArrowRight size={14} />
                </a>
              </div>
            </div>
          </Reveal>

          {/* Education */}
          <Reveal delay={0.08} className="h-full">
            <div className={card}>
              <CardTitle icon={<GraduationCap size={17} />}>{t.educationHeading[lang]}</CardTitle>
              <ol className="relative flex-1 space-y-6 border-l border-border pl-5">
                {education.map((item) => (
                  <li key={item.degree.en} className="relative">
                    <span className="absolute -left-[1.6rem] top-1.5 h-2.5 w-2.5 rounded-full bg-accent ring-4 ring-accent-soft" />
                    <p className="font-semibold">{item.degree[lang]}</p>
                    <p className="text-sm text-accent">{item.school}</p>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{item.detail[lang]}</p>
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>

          {/* Certifications + languages */}
          <Reveal delay={0.16} className="h-full md:col-span-2 lg:col-span-1">
            <div className={card}>
              <CardTitle icon={<Award size={17} />}>{t.certificationsHeading[lang]}</CardTitle>
              <ul className="space-y-3">
                {certifications.map((cert) => (
                  <li key={cert.name} className="flex items-start justify-between gap-3">
                    <span className="text-sm">{cert.name}</span>
                    <span className="shrink-0 rounded-full bg-accent-soft px-2.5 py-0.5 font-mono-accent text-[11px] text-accent">
                      {cert.status[lang]}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="min-h-6 flex-1" />
              <div className="border-t border-border pt-5">
                <div className="mb-3 flex items-center gap-2 text-sm font-semibold">
                  <Languages size={15} className="text-accent" />
                  {t.languagesHeading[lang]}
                </div>
                <div className="flex flex-wrap gap-2">
                  {languages.map((l) => (
                    <span key={l.name.de} className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground">
                      <span className="text-foreground">{l.name[lang]}</span> · {l.level[lang]}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      <AboutStoryModal open={storyOpen} onClose={() => setStoryOpen(false)} />
    </section>
  );
}
