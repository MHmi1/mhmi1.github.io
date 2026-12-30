"use client";

import { useState, useEffect } from "react";
import { FiMenu, FiX, FiSun, FiMoon, FiFileText } from "react-icons/fi";

const NAV_ITEMS = [
  { id: "aboutSection", label: "About" },
  { id: "newsSection", label: "News" },
  { id: "publicationSection", label: "Publications" },
  { id: "projectsSection", label: "Projects" },
  { id: "experienceSection", label: "Experience" },
  { id: "HonorsSection", label: "Awards" },
  { id: "TalksSection", label: "Talks" },
];

export default function Header({ cvLink = "/CV/Mohsen_Hami_CV_Dec2026_v3.pdf" }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("aboutSection");
  const [scrolled, setScrolled] = useState(false);
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    setIsDark(document.documentElement.classList.contains("dark"));

    const onScroll = () => {
      setScrolled(window.scrollY > 12);
      const scrollPos = window.scrollY + 140;
      for (let i = NAV_ITEMS.length - 1; i >= 0; i--) {
        const el = document.getElementById(NAV_ITEMS[i].id);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(NAV_ITEMS[i].id);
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
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-200 ${
        scrolled
          ? "bg-white/90 dark:bg-[#0B1120]/90 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800/80 shadow-sm"
          : "bg-[#FAFBFD]/80 dark:bg-[#0B1120]/80 backdrop-blur-sm border-b border-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
        <a
          href="#aboutSection"
          className="flex items-center gap-2.5 group focus:outline-none"
        >
          <span className="w-8 h-8 rounded-lg bg-navy-800 dark:bg-sky-500/20 dark:border dark:border-sky-400/30 text-white dark:text-sky-300 font-serif font-bold text-sm flex items-center justify-center tracking-wide shadow-sm group-hover:bg-navy-700 transition-colors">
            MH
          </span>
          <span className="font-semibold text-navy-800 dark:text-white tracking-tight text-sm sm:text-base">
            Mohsen Hami
          </span>
        </a>

        <nav className="hidden lg:flex items-center gap-1" aria-label="Primary">
          {NAV_ITEMS.map((item) => {
            const active = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                  active
                    ? "text-navy-800 dark:text-sky-300 bg-navy-50 dark:bg-sky-950/60"
                    : "text-slate-600 dark:text-slate-400 hover:text-navy-800 dark:hover:text-white hover:bg-slate-100/80 dark:hover:bg-slate-800/60"
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={cvLink}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-navy-800 text-white hover:bg-navy-700 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400 transition-colors shadow-sm"
          >
            <FiFileText className="w-3.5 h-3.5" />
            CV
          </a>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle color theme"
            className="p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            {isDark ? <FiSun className="w-4 h-4" /> : <FiMoon className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            className="lg:hidden p-2 rounded-lg text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            {mobileOpen ? <FiX className="w-5 h-5" /> : <FiMenu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-b border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-[#0B1120]/95 backdrop-blur-md">
          <div className="max-w-6xl mx-auto px-5 py-3 flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const active = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setMobileOpen(false)}
                  className={`px-3 py-2 rounded-lg text-sm font-medium ${
                    active
                      ? "bg-navy-50 dark:bg-sky-950/60 text-navy-800 dark:text-sky-300"
                      : "text-slate-700 dark:text-slate-300"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <a
              href={cvLink}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="mt-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg text-sm font-semibold bg-navy-800 text-white dark:bg-sky-500 dark:text-slate-950"
            >
              <FiFileText className="w-4 h-4" />
              Download CV (PDF)
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
