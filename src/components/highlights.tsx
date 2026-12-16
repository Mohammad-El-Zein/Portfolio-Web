"use client";

import { animate, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { skills } from "@/data/content";
import { translations } from "@/data/translations";
import { useLanguage } from "@/lib/language-context";

function CountUp({ to, locale }: { to: number; locale: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, to, {
      duration: 1.6,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setValue(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, to]);

  return <span ref={ref}>{value.toLocaleString(locale)}</span>;
}

const TECH = skills.flatMap((g) => g.items).filter((t) => t.length < 22);

function Marquee({ items, reverse = false }: { items: string[]; reverse?: boolean }) {
  return (
    <div className="marquee group relative flex overflow-hidden">
      {[0, 1].map((copy) => (
        <ul
          key={copy}
          aria-hidden={copy === 1}
          className={`marquee-track flex shrink-0 items-center gap-10 pr-10 ${reverse ? "marquee-reverse" : ""}`}
        >
          {items.map((t) => (
            <li key={t} className="flex items-center gap-10 whitespace-nowrap text-lg font-semibold text-muted-foreground/70 sm:text-2xl">
              {t}
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            </li>
          ))}
        </ul>
      ))}
    </div>
  );
}

export function Highlights() {
  const { lang } = useLanguage();
  const stats = translations.highlights.stats;
  const half = Math.ceil(TECH.length / 2);

  return (
    <section aria-label="Highlights" className="relative border-b border-border">
      <div className="mx-auto grid max-w-5xl xl:max-w-6xl 2xl:max-w-[84rem] grid-cols-2 gap-px overflow-hidden px-6 py-16 lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label.de} className="group relative px-2 py-6 text-center lg:px-6">
            <p className="stat-number text-5xl font-bold tracking-tight sm:text-6xl">
              <CountUp to={s.value} locale={lang === "de" ? "de-DE" : "en-US"} />
              {typeof s.suffix === "string" ? s.suffix : s.suffix[lang]}
            </p>
            <p className="mx-auto mt-3 max-w-[14rem] text-sm text-muted-foreground">{s.label[lang]}</p>
          </div>
        ))}
      </div>

      <div className="marquee-mask space-y-5 pb-16">
        <Marquee items={TECH.slice(0, half)} />
        <Marquee items={TECH.slice(half)} reverse />
      </div>
    </section>
  );
}
