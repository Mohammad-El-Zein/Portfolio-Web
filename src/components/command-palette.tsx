"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Briefcase,
  Code2,
  Copy,
  ExternalLink,
  FolderGit2,
  Github,
  Home,
  Languages,
  Linkedin,
  Mail,
  Rocket,
  Search,
  SunMoon,
  User,
  type LucideIcon,
} from "lucide-react";
import { useTheme } from "next-themes";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { personal } from "@/data/content";
import { translations } from "@/data/translations";
import { useLanguage } from "@/lib/language-context";

type Item = { id: string; group: string; label: string; icon: LucideIcon; run: () => void; keep?: boolean };

export function openCommandPalette() {
  window.dispatchEvent(new Event("open-command-palette"));
}

export function CommandPalette() {
  const { lang, setLang } = useLanguage();
  const { resolvedTheme, setTheme } = useTheme();
  const t = translations.palette;
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const [toast, setToast] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const close = useCallback(() => {
    setOpen(false);
    setQuery("");
    setActive(0);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => !o);
      } else if (e.key === "Escape") {
        close();
      }
    };
    const onOpen = () => setOpen(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener("open-command-palette", onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("open-command-palette", onOpen);
    };
  }, [close]);

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 30);
  }, [open]);

  const items = useMemo<Item[]>(() => {
    const go = (id: string) => () => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    const ext = (url: string) => () => window.open(url, "_blank", "noopener");
    const nav = translations.nav;
    return [
      { id: "top", group: t.sections[lang], label: lang === "de" ? "Startseite" : "Home", icon: Home, run: go("top") },
      { id: "about", group: t.sections[lang], label: nav.about[lang], icon: User, run: go("about") },
      { id: "startup", group: t.sections[lang], label: nav.startup[lang], icon: Rocket, run: go("startup") },
      { id: "experience", group: t.sections[lang], label: nav.experience[lang], icon: Briefcase, run: go("experience") },
      { id: "projects", group: t.sections[lang], label: nav.projects[lang], icon: FolderGit2, run: go("projects") },
      { id: "skills", group: t.sections[lang], label: nav.skills[lang], icon: Code2, run: go("skills") },
      { id: "contact", group: t.sections[lang], label: nav.contact[lang], icon: Mail, run: go("contact") },
      {
        id: "copy",
        group: t.actions[lang],
        label: t.copyEmail[lang],
        icon: Copy,
        run: () => {
          navigator.clipboard?.writeText(personal.email);
          setToast(t.copied[lang]);
          setTimeout(() => setToast(null), 1800);
        },
      },
      {
        id: "theme",
        group: t.actions[lang],
        label: t.toggleTheme[lang],
        icon: SunMoon,
        run: () => setTheme(resolvedTheme === "dark" ? "light" : "dark"),
        keep: true,
      },
      { id: "lang", group: t.actions[lang], label: t.switchLang[lang], icon: Languages, run: () => setLang(lang === "de" ? "en" : "de"), keep: true },
      { id: "github", group: t.links[lang], label: "GitHub", icon: Github, run: ext(personal.github) },
      { id: "linkedin", group: t.links[lang], label: "LinkedIn", icon: Linkedin, run: ext(personal.linkedin) },
      { id: "bytelyn", group: t.links[lang], label: personal.company.name, icon: ExternalLink, run: ext(personal.company.url) },
    ];
  }, [lang, setLang, resolvedTheme, setTheme, t]);

  const filtered = items.filter((i) => i.label.toLowerCase().includes(query.trim().toLowerCase()));

  function runItem(item: Item | undefined) {
    if (!item) return;
    item.run();
    if (!item.keep) close();
  }

  function onInputKey(e: React.KeyboardEvent) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((a) => Math.min(a + 1, filtered.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => Math.max(a - 1, 0));
    } else if (e.key === "Enter") {
      runItem(filtered[active]);
    }
  }

  let lastGroup = "";

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[100] flex items-start justify-center bg-black/50 px-4 pt-[14vh] backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onMouseDown={close}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Command palette"
              initial={{ opacity: 0, y: -12, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.18, ease: "easeOut" }}
              onMouseDown={(e) => e.stopPropagation()}
              className="w-full max-w-xl overflow-hidden rounded-2xl border border-border bg-background shadow-[0_30px_80px_-20px_rgba(0,0,0,0.6)]"
            >
              <div className="flex items-center gap-3 border-b border-border px-4">
                <Search size={18} className="text-muted-foreground" />
                <input
                  ref={inputRef}
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setActive(0);
                  }}
                  onKeyDown={onInputKey}
                  placeholder={t.placeholder[lang]}
                  className="h-14 w-full bg-transparent text-base text-foreground outline-none placeholder:text-muted-foreground"
                />
                <kbd className="rounded-md border border-border px-1.5 py-0.5 font-mono-accent text-[10px] text-muted-foreground">ESC</kbd>
              </div>

              <ul className="max-h-[50vh] overflow-y-auto p-2">
                {filtered.length === 0 && <li className="px-3 py-8 text-center text-sm text-muted-foreground">{t.empty[lang]}</li>}
                {filtered.map((item, i) => {
                  const header = item.group !== lastGroup ? item.group : null;
                  lastGroup = item.group;
                  const Icon = item.icon;
                  const isActive = i === active;
                  return (
                    <li key={item.id}>
                      {header && (
                        <p className="px-3 pb-1 pt-3 font-mono-accent text-[11px] uppercase tracking-wider text-muted-foreground">{header}</p>
                      )}
                      <button
                        type="button"
                        onMouseEnter={() => setActive(i)}
                        onClick={() => runItem(item)}
                        className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm transition-colors"
                        style={{
                          background: isActive ? "var(--accent-soft)" : "transparent",
                          color: isActive ? "var(--accent)" : "var(--foreground)",
                        }}
                      >
                        <Icon size={16} />
                        <span className="flex-1">{item.label}</span>
                        {isActive && <ArrowRight size={14} />}
                      </button>
                    </li>
                  );
                })}
              </ul>

              <div className="flex items-center justify-between border-t border-border px-4 py-2.5 font-mono-accent text-[11px] text-muted-foreground">
                <span>↑ ↓ · Enter</span>
                <span>⌘K / Ctrl K</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            className="fixed bottom-6 left-1/2 z-[110] -translate-x-1/2 rounded-full bg-accent px-4 py-2 text-sm font-medium text-background shadow-lg"
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
