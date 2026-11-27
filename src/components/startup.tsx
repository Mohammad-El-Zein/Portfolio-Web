"use client";

import {
  ArrowUpRight,
  Bot,
  CalendarCheck,
  CircleAlert,
  CircleCheck,
  Globe,
  QrCode,
  Scissors,
  Search,
  UtensilsCrossed,
  WalletCards,
  type LucideIcon,
} from "lucide-react";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { personal, startup, type StartupIcon } from "@/data/content";
import { translations } from "@/data/translations";
import { BASE_PATH } from "@/lib/base-path";
import { useLanguage } from "@/lib/language-context";
import { cn } from "@/lib/utils";

const moduleIcon: Record<StartupIcon, LucideIcon> = {
  website: Globe,
  calendar: CalendarCheck,
  qr: QrCode,
  wallet: WalletCards,
  bot: Bot,
  search: Search,
};

const audienceIcon: LucideIcon[] = [UtensilsCrossed, Scissors];

export function Startup() {
  const { lang } = useLanguage();
  const t = translations.startup;

  return (
    <section id="startup" className="border-b border-border">
      <div className="mx-auto max-w-5xl xl:max-w-6xl 2xl:max-w-[84rem] px-6 py-24">
        <Reveal>
          <SectionHeading index="02" title={translations.sectionTitles.startup[lang]} />
        </Reveal>

        {/* Intro card */}
        <Reveal>
          <div className="featured-border rounded-2xl p-px">
            <div className="grid gap-8 rounded-2xl bg-surface p-6 sm:p-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-center lg:gap-12 lg:p-10">
              <div>
                <div className="flex items-center gap-3">
                  {/* eslint-disable-next-line @next/next/no-img-element -- static export */}
                  <img src={startup.logo} alt="" width={44} height={44} className="h-11 w-11" />
                  <div>
                    <p className="text-xl font-semibold text-foreground">{startup.name}</p>
                    <p className="font-mono-accent text-xs text-accent">{startup.badge[lang]}</p>
                  </div>
                </div>

                <p className="mt-6 text-balance text-2xl font-semibold leading-snug tracking-tight text-foreground sm:text-3xl">
                  {startup.tagline[lang]}
                </p>
                <p className="mt-4 leading-relaxed text-muted-foreground">{startup.intro[lang]}</p>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <a
                    href={startup.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-accent px-4 py-2 text-sm font-medium text-background transition-opacity hover:opacity-90"
                  >
                    {t.visit[lang]}
                    <ArrowUpRight size={14} />
                  </a>
                  <span className="rounded-lg border border-border px-4 py-2 text-sm text-foreground">
                    {personal.name} · <span className="text-accent">{personal.company.role}</span>
                  </span>
                </div>
              </div>

              <a
                href={startup.url}
                target="_blank"
                rel="noreferrer"
                className="group block overflow-hidden rounded-xl border border-border shadow-2xl"
                aria-label={startup.name}
              >
                <div className="flex items-center gap-1.5 border-b border-border bg-surface-muted px-3 py-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
                  <span className="font-mono-accent ml-3 truncate text-xs text-muted-foreground">bytelyntech.com</span>
                </div>
                {/* eslint-disable-next-line @next/next/no-img-element -- static export */}
                <img
                  src={`${BASE_PATH}/images/projects/bytelyn.webp`}
                  alt={startup.name}
                  loading="lazy"
                  className="aspect-video w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </a>
            </div>
          </div>
        </Reveal>

        {/* Key facts */}
        <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {startup.facts.map((fact, i) => (
            <Reveal key={fact.value + i} delay={i * 0.06}>
              <div className="h-full rounded-xl border border-border bg-surface p-5">
                <p className="text-3xl font-bold tracking-tight text-accent sm:text-4xl">{fact.value}</p>
                <p className="mt-1 text-sm text-muted-foreground">{fact.label[lang]}</p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Problem → solution */}
        <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
          <Reveal className="h-full">
            <div className="h-full rounded-xl border border-border bg-surface p-6">
              <h3 className="font-mono-accent text-sm text-accent">{t.problemHeading[lang]}</h3>
              <ul className="mt-4 space-y-3">
                {startup.problems[lang].map((problem) => (
                  <li key={problem} className="flex gap-3 text-sm leading-relaxed text-muted-foreground">
                    <CircleAlert size={16} className="mt-0.5 shrink-0 text-accent-2" />
                    {problem}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="h-full">
            <div className="h-full rounded-xl border border-border bg-surface p-6">
              <h3 className="font-mono-accent text-sm text-accent">{t.solutionHeading[lang]}</h3>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {startup.modules.map((mod) => {
                  const Icon = moduleIcon[mod.icon];
                  return (
                    <div
                      key={mod.title.en}
                      className="group flex gap-3 rounded-lg border border-border p-4 transition-colors hover:border-accent"
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent-soft text-accent">
                        <Icon size={18} />
                      </span>
                      <div>
                        <p className="font-medium text-foreground">{mod.title[lang]}</p>
                        <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{mod.text[lang]}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </Reveal>
        </div>

        {/* Audience · role · roadmap */}
        <div className="mt-6 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          <Reveal className="h-full">
            <div className="h-full rounded-xl border border-border bg-surface p-6">
              <h3 className="font-mono-accent text-sm text-accent">{t.audienceHeading[lang]}</h3>
              <div className="mt-4 space-y-4">
                {startup.audiences.map((audience, i) => {
                  const Icon = audienceIcon[i] ?? Globe;
                  return (
                    <div key={audience.title.en} className="flex gap-3">
                      <Icon size={18} className="mt-0.5 shrink-0 text-accent" />
                      <div>
                        <p className="font-medium text-foreground">{audience.title[lang]}</p>
                        <p className="text-sm text-muted-foreground">{audience.text[lang]}</p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <h3 className="font-mono-accent mt-8 text-sm text-accent">{t.demosHeading[lang]}</h3>
              <div className="mt-3 space-y-2">
                {startup.demos.map((demo) => (
                  <a
                    key={demo.url}
                    href={demo.url}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between gap-3 rounded-lg border border-border px-4 py-2.5 text-sm transition-colors hover:border-accent hover:text-accent"
                  >
                    <span>
                      <span className="font-medium text-foreground">{demo.name}</span>
                      <span className="text-muted-foreground"> · {demo.kind[lang]}</span>
                    </span>
                    <ArrowUpRight size={14} className="shrink-0" />
                  </a>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.06} className="h-full">
            <div className="h-full rounded-xl border border-border bg-surface p-6">
              <h3 className="font-mono-accent text-sm text-accent">{t.roleHeading[lang]}</h3>
              <ul className="mt-4 space-y-3">
                {startup.myRole[lang].map((item) => (
                  <li key={item} className="flex gap-3 text-sm leading-relaxed text-muted-foreground">
                    <CircleCheck size={16} className="mt-0.5 shrink-0 text-accent" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.12} className="h-full md:col-span-2 xl:col-span-1">
            <div className="h-full rounded-xl border border-border bg-surface p-6">
              <h3 className="font-mono-accent text-sm text-accent">{t.roadmapHeading[lang]}</h3>
              <ol className="relative mt-4 space-y-5 border-l border-border pl-5">
                {startup.roadmap.map((step) => (
                  <li key={step.stage.en} className="relative">
                    <span
                      className={cn(
                        "absolute -left-[1.6rem] top-1 h-3 w-3 rounded-full border-2",
                        step.current ? "border-accent bg-accent shadow-[0_0_10px_var(--accent)]" : "border-border bg-background",
                      )}
                    />
                    <p className="flex items-center gap-2 font-medium text-foreground">
                      {step.stage[lang]}
                      {step.current && (
                        <span className="font-mono-accent rounded-full bg-accent-soft px-2 py-0.5 text-[0.65rem] text-accent">
                          {t.now[lang]}
                        </span>
                      )}
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{step.text[lang]}</p>
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
