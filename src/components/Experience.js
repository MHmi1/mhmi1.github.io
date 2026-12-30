"use client";

import { useState } from "react";
import { FiArrowUpRight } from "react-icons/fi";

const TABS = [
  { key: "all", label: "All" },
  { key: "industry", label: "Industry" },
  { key: "research", label: "Research Labs" },
  { key: "teaching", label: "Teaching & Workshops" },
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
      className="py-14 sm:py-16 border-t border-rule dark:border-rule-dark scroll-mt-16 lg:scroll-mt-6"
    >
      <div className="section-header">
        <span className="section-index">04</span>
        <h2 className="section-title">Experience &amp; Teaching</h2>
      </div>

      {/* Minimal Underline Tabs */}
      <div className="flex flex-wrap gap-x-6 gap-y-2 mb-8 border-b border-rule/70 dark:border-rule-dark/70">
        {TABS.map((t) => (
          <button
            key={t.key}
            type="button"
            onClick={() => setTab(t.key)}
            className={`pb-2.5 -mb-px text-xs font-mono tracking-wide whitespace-nowrap border-b-2 transition-colors ${
              tab === t.key
                ? "border-copper dark:border-copper-light text-ink dark:text-ink-dark font-medium"
                : "border-transparent text-ink-subtle dark:text-ink-darkSubtle hover:text-ink dark:hover:text-ink-dark"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {visibleMain.length > 0 && (
        <div className="divide-y divide-rule dark:divide-rule-dark">
          {visibleMain.map((exp, idx) => (
            <div
              key={idx}
              className="py-5 first:pt-1 last:pb-1 grid sm:grid-cols-12 gap-1.5 sm:gap-5 items-start"
            >
              <div className="sm:col-span-3">
                <div className="font-mono text-xs text-ink-subtle dark:text-ink-darkSubtle tabular-nums-mono">
                  {exp.date}
                </div>
                <div className="text-xs text-ink-subtle dark:text-ink-darkSubtle mt-0.5">
                  {exp.location}
                </div>
              </div>

              <div className="sm:col-span-9">
                <h3 className="text-[15.5px] font-medium text-ink dark:text-ink-dark leading-snug">
                  {exp.position}{" "}
                  <span className="font-normal text-ink-subtle dark:text-ink-darkSubtle">
                    —
                  </span>{" "}
                  {exp.url ? (
                    <a
                      href={exp.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-copper dark:text-copper-light hover:underline inline-flex items-center gap-0.5"
                    >
                      {exp.organization}
                      <FiArrowUpRight className="w-3.5 h-3.5 opacity-75" />
                    </a>
                  ) : (
                    <span className="text-ink-muted dark:text-ink-darkMuted font-medium">
                      {exp.organization}
                    </span>
                  )}
                </h3>

                <ul className="mt-2 space-y-1.5 text-[13.5px] leading-relaxed text-ink-muted dark:text-ink-darkMuted">
                  {exp.information?.map((line, i) => (
                    <li key={i} className="pl-3.5 relative">
                      <span
                        aria-hidden="true"
                        className="absolute left-0 top-[0.62em] w-1.5 h-px bg-copper/70 dark:bg-copper-light/70"
                      />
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
        <div
          className={
            visibleMain.length > 0
              ? "mt-10 pt-8 border-t border-rule dark:border-rule-dark"
              : ""
          }
        >
          <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-subtle dark:text-ink-darkSubtle mb-4">
            Teaching &amp; Corporate Workshops
          </h3>

          <div className="divide-y divide-rule/75 dark:divide-rule-dark/75">
            {teaching.map((t, idx) => (
              <div
                key={idx}
                className="py-3 first:pt-0 last:pb-0 grid sm:grid-cols-12 gap-0.5 sm:gap-5 items-baseline"
              >
                <span className="sm:col-span-3 font-mono text-xs text-ink-subtle dark:text-ink-darkSubtle tabular-nums-mono">
                  {t.date}
                </span>
                <div className="sm:col-span-9">
                  <span className="text-sm font-medium text-ink dark:text-ink-dark">
                    {t.position}
                  </span>
                  <span className="text-[13px] text-ink-muted dark:text-ink-darkMuted">
                    {" "}
                    · {t.organization}
                  </span>
                  {t.detail && (
                    <span className="text-xs text-ink-subtle dark:text-ink-darkSubtle">
                      {" "}
                      ({t.detail})
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
