"use client";

import { useState } from "react";
import { FiArrowUpRight } from "react-icons/fi";

const TABS = [
  { key: "all", label: "All Experience" },
  { key: "industry", label: "Industry" },
  { key: "research", label: "Research Labs" },
  { key: "teaching", label: "Teaching" },
];

export default function Experience({ industry = [], teaching = [] }) {
  const [tab, setTab] = useState("all");

  const visibleMain =
    tab === "teaching"
      ? []
      : tab === "all"
      ? industry
      : industry.filter((e) => e.category === tab);

  const showTeaching = tab === "all" || tab === "teaching";

  return (
    <section
      id="experienceSection"
      className="py-16 sm:py-20 border-b border-slate-200/80 dark:border-slate-800/80 scroll-mt-16"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <p className="section-kicker">Career &amp; Mentorship</p>
            <h2 className="section-heading">Experience</h2>
          </div>

          <div className="flex flex-wrap gap-1.5 bg-slate-100/90 dark:bg-slate-900 p-1 rounded-xl border border-slate-200/80 dark:border-slate-800 self-start">
            {TABS.map((t) => (
              <button
                key={t.key}
                type="button"
                onClick={() => setTab(t.key)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  tab === t.key
                    ? "bg-white dark:bg-slate-800 text-navy-800 dark:text-white shadow-sm"
                    : "text-slate-600 dark:text-slate-400 hover:text-navy-800 dark:hover:text-white"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        {visibleMain.length > 0 && (
          <div className="space-y-4">
            {visibleMain.map((exp, idx) => (
              <div
                key={idx}
                className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-slate-900/90 border border-slate-200/80 dark:border-slate-800 shadow-sm hover:shadow-soft transition-shadow flex flex-col sm:flex-row gap-4"
              >
                <div
                  className={`shrink-0 w-12 h-12 rounded-xl border flex items-center justify-center overflow-hidden ${
                    exp.logo
                      ? "bg-white dark:bg-white/95 border-slate-200/80 dark:border-slate-700 p-1"
                      : "bg-slate-50 dark:bg-slate-800 border-slate-200/80 dark:border-slate-700"
                  }`}
                >
                  {exp.logo ? (
                    <img
                      src={exp.logo}
                      alt={exp.organization}
                      loading="lazy"
                      className="w-9 h-9 object-contain"
                    />
                  ) : (
                    <span className="font-serif font-bold text-sm text-navy-800 dark:text-sky-300">
                      {exp.monogram}
                    </span>
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-semibold text-base sm:text-[17px] text-navy-800 dark:text-white">
                      {exp.position}{" "}
                      <span className="font-normal text-slate-400 dark:text-slate-500">
                        —
                      </span>{" "}
                      {exp.url ? (
                        <a
                          href={exp.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-navy-500 dark:text-sky-400 hover:underline inline-flex items-center gap-0.5"
                        >
                          {exp.organization}
                          <FiArrowUpRight className="w-3.5 h-3.5 opacity-70" />
                        </a>
                      ) : (
                        <span className="text-navy-500 dark:text-sky-400">
                          {exp.organization}
                        </span>
                      )}
                    </h3>

                    <span className="font-mono text-xs font-semibold px-2.5 py-0.5 rounded-md bg-navy-50 dark:bg-sky-950/60 text-navy-800 dark:text-sky-300">
                      {exp.date}
                    </span>
                  </div>

                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                    {exp.location} · {exp.type}
                  </p>

                  <ul className="mt-3 space-y-1.5 text-sm text-slate-600 dark:text-slate-300 list-disc pl-4 marker:text-navy-500/60 dark:marker:text-sky-400/60">
                    {exp.information?.map((line, i) => (
                      <li key={i} className="leading-relaxed">
                        {line}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        )}

        {showTeaching && teaching.length > 0 && (
          <div className={visibleMain.length > 0 ? "mt-10" : ""}>
            <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-navy-500 dark:text-sky-400 mb-4">
              Selected Teaching Experience
            </h3>
            <div className="grid sm:grid-cols-2 gap-3.5">
              {teaching.map((t, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl bg-white dark:bg-slate-900/80 border border-slate-200/80 dark:border-slate-800 flex items-center gap-3.5"
                >
                  <div className="shrink-0 w-10 h-10 rounded-lg bg-white dark:bg-white/95 border border-slate-200/80 dark:border-slate-700 p-0.5 flex items-center justify-center overflow-hidden">
                    <img
                      src={t.logo}
                      alt={t.organization}
                      loading="lazy"
                      className="w-8 h-8 object-contain"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-baseline justify-between gap-1">
                      <h4 className="font-semibold text-sm text-slate-900 dark:text-white leading-snug">
                        {t.position}
                      </h4>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                      {t.organization} · {t.instructor}
                    </p>
                    <p className="font-mono text-[11px] text-navy-500 dark:text-sky-400 mt-0.5">
                      {t.date}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
