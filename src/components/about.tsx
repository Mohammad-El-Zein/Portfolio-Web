"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { GraduationCap, Award } from "lucide-react";
import { useState } from "react";
import { AboutStoryModal } from "@/components/about-story-modal";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { certifications, education, languages, personal } from "@/data/content";
import { BASE_PATH } from "@/lib/base-path";
import { translations } from "@/data/translations";
import { useLanguage } from "@/lib/language-context";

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

        <div className="grid gap-12 md:grid-cols-2">
          <Reveal>
            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7 }}
              className="photo-frame mx-auto mb-12 md:mx-0"
            >
              <div className="photo-spin-ring" />
              <div className="photo-spin-ring-outer" />
              <Image
                src={`${BASE_PATH}/images/profile-sm.jpg`}
                alt={personal.name}
                width={320}
                height={320}
              />
            </motion.div>
            <p className="text-balance leading-relaxed text-muted-foreground">
              {t.paragraph1[lang]}
            </p>
            <p className="mt-4 text-balance leading-relaxed text-muted-foreground">
              {t.paragraph2[lang]}
            </p>
            <button
              type="button"
              onClick={() => setStoryOpen(true)}
              className="mt-5 inline-flex items-center gap-1.5 rounded-full border border-border px-4 py-2 text-sm font-medium text-foreground transition-colors hover:border-accent hover:text-accent"
            >
              {t.readMore[lang]}
            </button>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="rounded-xl border border-border bg-surface p-6">
              <div className="mb-4 flex items-center gap-2 text-accent">
                <GraduationCap size={18} />
                <h3 className="font-semibold text-foreground">{t.educationHeading[lang]}</h3>
              </div>
              <div className="space-y-5">
                {education.map((item) => (
                  <div key={item.degree.en}>
                    <p className="font-medium text-foreground">{item.degree[lang]}</p>
                    <p className="text-sm text-muted-foreground">{item.school}</p>
                    <p className="mt-1 text-sm text-muted-foreground">{item.detail[lang]}</p>
                    {item.thesis && (
                      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                        <span className="font-medium text-foreground">{t.bachelorThesisLabel[lang]} </span>
                        {item.thesis[lang]}
                      </p>
                    )}
                  </div>
                ))}
              </div>

              <div className="mt-6 flex items-center gap-2 text-accent">
                <Award size={18} />
                <h3 className="font-semibold text-foreground">{t.certificationsHeading[lang]}</h3>
              </div>
              <ul className="mt-3 space-y-1.5 text-sm text-muted-foreground">
                {certifications.map((cert) => (
                  <li key={cert.name} className="flex items-center justify-between gap-2">
                    <span>{cert.name}</span>
                    <span className="font-mono-accent text-xs text-accent">{cert.status[lang]}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap gap-2">
                {languages.map((langItem) => (
                  <span
                    key={langItem.name.de}
                    className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground"
                  >
                    {langItem.name[lang]} · {langItem.level[lang]}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      <AboutStoryModal open={storyOpen} onClose={() => setStoryOpen(false)} />
    </section>
  );
}
