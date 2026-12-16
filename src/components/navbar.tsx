"use client";

import { useEffect, useState } from "react";
import { Command, Menu, X } from "lucide-react";
import { openCommandPalette } from "@/components/command-palette";
import { ThemeToggle } from "@/components/theme-toggle";
import { LanguageToggle } from "@/components/language-toggle";
import { useLanguage } from "@/lib/language-context";
import { translations } from "@/data/translations";

const sectionIds = ["top", "about", "startup", "experience", "projects", "skills", "contact"];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const { lang } = useLanguage();
  // Transparent (and always dark) while the navbar sits over the hero photo.
  const [overHero, setOverHero] = useState(true);

  useEffect(() => {
    const onScroll = () => setOverHero(window.scrollY < window.innerHeight - 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const links = [
    { id: "about", label: translations.nav.about[lang] },
    { id: "startup", label: translations.nav.startup[lang] },
    { id: "experience", label: translations.nav.experience[lang] },
    { id: "projects", label: translations.nav.projects[lang] },
    { id: "skills", label: translations.nav.skills[lang] },
    { id: "contact", label: translations.nav.contact[lang] },
  ];

  useEffect(() => {
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible) {
          setActive(visible.target.id === "top" ? null : `#${visible.target.id}`);
        }
      },
      { threshold: 0.5 }
    );

    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-300 ${
        overHero && !open
          ? "hero-theme bg-transparent"
          : "border-b border-border bg-background/80 backdrop-blur-md"
      }`}
    >
      <nav className="mx-auto flex max-w-5xl xl:max-w-6xl 2xl:max-w-[84rem] items-center justify-between px-6 py-4">
        <a href="#top" className="flex items-baseline gap-1.5 text-base transition-opacity hover:opacity-80">
          <span className="font-medium text-foreground">Mohammad</span>
          <span className="font-bold text-accent">El Zein</span>
        </a>

        <div className="hidden items-center gap-8 lg:flex">
          {links.map((link) => {
            const isActive = active === `#${link.id}`;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                className="relative py-1 text-sm transition-colors"
                style={{ color: isActive ? "var(--accent)" : overHero ? "var(--foreground)" : "var(--muted-foreground)" }}
              >
                {link.label}
                <span
                  className="absolute -bottom-px left-0 h-0.5 rounded-full bg-accent transition-all duration-300"
                  style={{ width: isActive ? "100%" : "0%" }}
                />
              </a>
            );
          })}
          <LanguageToggle />
          <ThemeToggle />
          <button
            type="button"
            onClick={openCommandPalette}
            aria-label="Command palette"
            title="⌘K / Ctrl K"
            className="flex h-9 items-center gap-1.5 rounded-lg border border-border px-2.5 font-mono-accent text-xs text-muted-foreground transition-colors hover:border-accent hover:text-accent"
          >
            <Command size={13} />K
          </button>
        </div>

        <div className="flex items-center gap-3 lg:hidden">
          <LanguageToggle />
          <ThemeToggle />
          <button
            type="button"
            aria-label="Toggle menu"
            onClick={() => setOpen((v) => !v)}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-border text-foreground"
          >
            {open ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="border-t border-border bg-background px-6 py-4 lg:hidden">
          <div className="flex flex-col gap-4">
            {links.map((link) => {
              const isActive = active === `#${link.id}`;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={() => setOpen(false)}
                  className="text-sm transition-colors"
                  style={{ color: isActive ? "var(--accent)" : "var(--muted-foreground)" }}
                >
                  {link.label}
                </a>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
}
