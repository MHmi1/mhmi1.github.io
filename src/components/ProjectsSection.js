"use client";

import { useState } from "react";
import { FiArrowUpRight } from "react-icons/fi";

const CATEGORIES = ["All", "Agents & Systems", "NLP & LLMs", "Speech & Vision"];

export default function ProjectsSection({ projects = [], skills = [] }) {
  const [category, setCategory] = useState("All");

  const visible =
    category === "All"
      ? projects
      : projects.filter((p) => p.category === category);

  return (
    <section
      id="projectsSection"
      className="py-14 sm:py-16 border-t border-rule dark:border-rule-dark scroll-mt-16 lg:scroll-mt-6"
    >
      <div className="section-header">
        <span className="section-index">03</span>
        <h2 className="section-title">Selected Projects</h2>
      </div>

      {/* Minimal Underline Filter */}
      <div className="flex flex-wrap gap-x-6 gap-y-2 mb-8 border-b border-rule/70 dark:border-rule-dark/70">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategory(cat)}
            className={`pb-2.5 -mb-px text-xs font-mono tracking-wide whitespace-nowrap border-b-2 transition-colors ${
              category === cat
                ? "border-copper dark:border-copper-light text-ink dark:text-ink-dark font-medium"
                : "border-transparent text-ink-subtle dark:text-ink-darkSubtle hover:text-ink dark:hover:text-ink-dark"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Editorial Numbered Index */}
      <div className="divide-y divide-rule dark:divide-rule-dark">
        {visible.map((proj, idx) => (
          <div
            key={proj.title}
            className="py-5 first:pt-1 last:pb-1 grid sm:grid-cols-12 gap-2 sm:gap-5 items-start"
          >
            <div className="sm:col-span-3">
              <div className="font-mono text-xs text-ink-subtle dark:text-ink-darkSubtle tabular-nums-mono">
                <span className="text-copper dark:text-copper-light mr-2">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                {proj.date}
              </div>
              <div className="text-xs text-ink-muted dark:text-ink-darkMuted mt-1">
                {proj.context}
              </div>
            </div>

            <div className="sm:col-span-9">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-serif text-[18px] sm:text-[19px] font-medium text-ink dark:text-ink-dark leading-snug">
                  {proj.title}
                </h3>

                <div className="flex items-center gap-3 font-mono text-xs shrink-0">
                  {proj.github && (
                    <a
                      href={proj.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-0.5 text-ink dark:text-ink-dark hover:text-copper dark:hover:text-copper-light hover:underline"
                    >
                      GitHub
                      <FiArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}
                  {proj.live && (
                    <a
                      href={proj.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-0.5 text-copper dark:text-copper-light hover:underline"
                    >
                      Live
                      <FiArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>

              <p className="mt-2 text-[13.5px] leading-relaxed text-ink-muted dark:text-ink-darkMuted">
                {proj.description}
              </p>

              {proj.tech?.length > 0 && (
                <p className="mt-2.5 font-mono text-[11px] text-ink-subtle dark:text-ink-darkSubtle">
                  {proj.tech.join(" · ")}
                </p>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Compact Technical Stack Table */}
      {skills.length > 0 && (
        <div className="mt-10 pt-7 border-t border-rule dark:border-rule-dark">
          <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-subtle dark:text-ink-darkSubtle mb-4">
            Technical Stack
          </h3>
          <div className="space-y-2.5">
            {skills.map((s) => (
              <div
                key={s.group}
                className="grid sm:grid-cols-12 gap-0.5 sm:gap-5 text-[13.5px] items-baseline"
              >
                <span className="sm:col-span-3 font-mono text-xs text-ink dark:text-ink-dark">
                  {s.group}
                </span>
                <span className="sm:col-span-9 text-ink-muted dark:text-ink-darkMuted">
                  {s.items}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
