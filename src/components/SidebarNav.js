"use client";

import { useState, useEffect } from "react";
import {
  FiMail,
  FiGithub,
  FiLinkedin,
  FiSun,
  FiMoon,
  FiMenu,
  FiX,
} from "react-icons/fi";
import { FaGraduationCap } from "react-icons/fa";

const CHAPTERS = [
  { id: "aboutSection", num: "01", label: "About" },
  { id: "publicationSection", num: "02", label: "Publications" },
  { id: "projectsSection", num: "03", label: "Projects" },
  { id: "experienceSection", num: "04", label: "Experience" },
  { id: "TalksSection", num: "05", label: "Talks" },
  { id: "HonorsSection", num: "06", label: "Honors" },
];

const SOCIAL_ICONS = {
  email: FiMail,
  scholar: FaGraduationCap,
  github: FiGithub,
  linkedin: FiLinkedin,
};

export default function SidebarNav({ social = {} }) {
  const [active, setActive] = useState("aboutSection");
  const [isDark, setIsDark] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const links = social?.socialMedias || [];

  useEffect(() => {
    setIsDark(document.documentElement.classList.contains("dark"));

    const onScroll = () => {
      const pos = window.scrollY + 150;
      for (let i = CHAPTERS.length - 1; i >= 0; i--) {
        const el = document.getElementById(CHAPTERS[i].id);
        if (el && el.offsetTop <= pos) {
          setActive(CHAPTERS[i].id);
          break;
        }
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const toggleTheme = () => {
    const next = !isDark;
    setIsDark(next);
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("mh-theme", next ? "dark" : "light");
    } catch {}
  };

  return (
    <>
      {/* Mobile / Tablet Minimal Top Bar */}
      <header className="lg:hidden fixed top-0 inset-x-0 z-50 h-14 bg-paper/95 dark:bg-obsidian/95 backdrop-blur-sm border-b border-rule dark:border-rule-dark">
        <div className="h-full px-5 flex items-center justify-between">
          <a href="#aboutSection" className="flex items-center gap-2.5">
            <span className="w-5 h-[2px] bg-copper dark:bg-copper-light inline-block" />
            <span className="font-serif text-lg font-medium text-ink dark:text-ink-dark">
              Mohsen Hami
            </span>
          </a>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle color theme"
              className="p-2 text-ink-muted dark:text-ink-darkMuted hover:text-ink dark:hover:text-ink-dark transition-colors"
            >
              {isDark ? <FiSun className="w-4 h-4" /> : <FiMoon className="w-4 h-4" />}
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle navigation menu"
              className="p-2 text-ink dark:text-ink-dark"
            >
              {mobileOpen ? <FiX className="w-5 h-5" /> : <FiMenu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="bg-paper dark:bg-obsidian border-b border-rule dark:border-rule-dark px-5 py-4 space-y-1">
            {CHAPTERS.map((ch) => (
              <a
                key={ch.id}
                href={`#${ch.id}`}
                onClick={() => setMobileOpen(false)}
                className={`flex items-center gap-3 py-2 text-sm border-b border-rule/60 dark:border-rule-dark/60 last:border-b-0 ${
                  active === ch.id
                    ? "text-copper dark:text-copper-light font-medium"
                    : "text-ink-muted dark:text-ink-darkMuted"
                }`}
              >
                <span className="font-mono text-[11px] opacity-70">{ch.num}</span>
                <span>{ch.label}</span>
              </a>
            ))}
            <div className="pt-3 flex flex-wrap gap-4">
              {links.map((item) => {
                const Icon = SOCIAL_ICONS[item.key] || FiMail;
                const ext = item.link.startsWith("http");
                return (
                  <a
                    key={item.key}
                    href={item.link}
                    target={ext ? "_blank" : undefined}
                    rel={ext ? "noopener noreferrer" : undefined}
                    className="inline-flex items-center gap-1.5 text-xs text-ink-muted dark:text-ink-darkMuted hover:text-copper dark:hover:text-copper-light"
                  >
                    <Icon className="w-3.5 h-3.5" />
                    {item.label}
                  </a>
                );
              })}
            </div>
          </div>
        )}
      </header>

      {/* Desktop Asymmetric Sticky Editorial Sidebar */}
      <aside className="hidden lg:flex lg:flex-col lg:justify-between lg:w-[272px] xl:w-[292px] shrink-0 lg:sticky lg:top-0 lg:h-screen border-r border-rule dark:border-rule-dark px-7 xl:px-8 py-10">
        <div>
          {/* Signature Copper Rule (echoing The Shape of Intelligence cover) */}
          <div className="w-9 h-[2px] bg-copper dark:bg-copper-light mb-6" />

          {/* Clean Architectural Portrait */}
          <div className="w-32 h-32 rounded-[4px] overflow-hidden border border-rule-strong dark:border-rule-darkStrong bg-paper-card dark:bg-obsidian-alt mb-5">
            <img
              src="/images/mohsen-hami.jpg"
              alt="Mohsen Hami"
              className="w-full h-full object-cover object-top"
            />
          </div>

          <h1 className="font-serif text-[27px] font-medium tracking-tight text-ink dark:text-ink-dark leading-tight">
            Mohsen Hami
          </h1>
          <p className="mt-1.5 text-[13px] font-medium text-copper dark:text-copper-light">
            AI / ML Researcher &amp; Engineer
          </p>
          <p className="mt-2 text-xs leading-relaxed text-ink-muted dark:text-ink-darkMuted">
            SLT Lab · Amirkabir University
            <br />
            Exchange · Istanbul Aydın Univ.
            <br />
            <span className="text-ink-subtle dark:text-ink-darkSubtle">
              Istanbul, Türkiye
            </span>
          </p>

          {/* Numbered Chapter Index */}
          <nav
            aria-label="Sections"
            className="mt-8 pt-6 border-t border-rule dark:border-rule-dark space-y-1"
          >
            {CHAPTERS.map((ch) => {
              const isCurrent = active === ch.id;
              return (
                <a
                  key={ch.id}
                  href={`#${ch.id}`}
                  className={`group flex items-center gap-3 py-1.5 text-[13px] transition-colors ${
                    isCurrent
                      ? "text-ink dark:text-ink-dark font-medium"
                      : "text-ink-muted dark:text-ink-darkMuted hover:text-ink dark:hover:text-ink-dark"
                  }`}
                >
                  <span
                    className={`w-3.5 h-[1.5px] transition-all ${
                      isCurrent
                        ? "bg-copper dark:bg-copper-light w-5"
                        : "bg-rule-strong dark:bg-rule-darkStrong group-hover:bg-ink-muted"
                    }`}
                  />
                  <span className="font-mono text-[11px] text-ink-subtle dark:text-ink-darkSubtle tabular-nums-mono">
                    {ch.num}
                  </span>
                  <span>{ch.label}</span>
                </a>
              );
            })}
          </nav>
        </div>

        {/* Minimal Footer Links & Theme Switch */}
        <div className="pt-6 border-t border-rule dark:border-rule-dark space-y-4">
          <div className="grid grid-cols-2 gap-y-2 gap-x-3">
            {links.map((item) => {
              const Icon = SOCIAL_ICONS[item.key] || FiMail;
              const ext = item.link.startsWith("http");
              return (
                <a
                  key={item.key}
                  href={item.link}
                  target={ext ? "_blank" : undefined}
                  rel={ext ? "noopener noreferrer" : undefined}
                  className="inline-flex items-center gap-1.5 text-xs text-ink-muted dark:text-ink-darkMuted hover:text-copper dark:hover:text-copper-light transition-colors"
                >
                  <Icon className="w-3.5 h-3.5 shrink-0" />
                  <span className="truncate">{item.label}</span>
                </a>
              );
            })}
          </div>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle color theme"
            className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-ink-subtle dark:text-ink-darkSubtle hover:text-ink dark:hover:text-ink-dark transition-colors"
          >
            {isDark ? (
              <>
                <FiSun className="w-3.5 h-3.5 text-copper-light" />
                <span>Paper Mode</span>
              </>
            ) : (
              <>
                <FiMoon className="w-3.5 h-3.5 text-copper" />
                <span>Obsidian Mode</span>
              </>
            )}
          </button>
        </div>
      </aside>
    </>
  );
}
