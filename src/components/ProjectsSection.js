"use client";

import { useState } from "react";
import { FiGithub, FiExternalLink, FiCpu } from "react-icons/fi";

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
      className="py-16 sm:py-20 bg-white dark:bg-[#0E1629] border-b border-slate-200/80 dark:border-slate-800/80 scroll-mt-16"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <p className="section-kicker">Engineering &amp; Open Source</p>
            <h2 className="section-heading">Selected Projects &amp; Technical Stack</h2>
          </div>

          <div className="flex flex-wrap gap-1.5 bg-slate-100/90 dark:bg-slate-900 p-1 rounded-xl border border-slate-200/80 dark:border-slate-800 self-start">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  category === cat
                    ? "bg-white dark:bg-slate-800 text-navy-800 dark:text-white shadow-sm"
                    : "text-slate-600 dark:text-slate-400 hover:text-navy-800 dark:hover:text-white"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-4 sm:gap-5">
          {visible.map((proj, idx) => (
            <div
              key={idx}
              className="p-5 sm:p-6 rounded-2xl bg-[#FAFBFD] dark:bg-slate-900/90 border border-slate-200/80 dark:border-slate-800 shadow-sm hover:shadow-soft hover:border-navy-200 dark:hover:border-sky-800/70 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-navy-500 dark:text-sky-400">
                    {proj.category}
                  </span>
                  {proj.badge && (
                    <span className="text-[10px] font-semibold px-2.5 py-0.5 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300">
                      {proj.badge}
                    </span>
                  )}
                </div>

                <h3 className="font-semibold text-base sm:text-[17px] text-navy-800 dark:text-white leading-snug">
                  {proj.title}
                </h3>

                <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {proj.description}
                </p>
              </div>

              <div className="mt-4 pt-3.5 border-t border-slate-200/70 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-1.5">
                  {proj.tech?.map((t) => (
                    <span
                      key={t}
                      className="px-2 py-0.5 rounded text-[11px] font-mono bg-white dark:bg-slate-800/90 text-slate-600 dark:text-slate-300 border border-slate-200/80 dark:border-slate-700"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  {proj.github && (
                    <a
                      href={proj.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-navy-800 dark:text-sky-300 hover:underline"
                    >
                      <FiGithub className="w-3.5 h-3.5" />
                      GitHub
                    </a>
                  )}
                  {proj.live && (
                    <a
                      href={proj.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-navy-500 dark:text-sky-400 hover:underline"
                    >
                      <FiExternalLink className="w-3.5 h-3.5" />
                      Live
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Technical Skills Strip */}
        {skills.length > 0 && (
          <div className="mt-10 p-5 sm:p-6 rounded-2xl bg-[#FAFBFD] dark:bg-slate-900/70 border border-slate-200/80 dark:border-slate-800">
            <div className="flex items-center gap-2 mb-4">
              <FiCpu className="w-4 h-4 text-navy-500 dark:text-sky-400" />
              <h3 className="text-sm font-bold uppercase tracking-wider text-navy-800 dark:text-white">
                Technical Skills
              </h3>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {skills.map((s) => (
                <div key={s.group}>
                  <div className="text-xs font-semibold text-navy-500 dark:text-sky-400 mb-2">
                    {s.group}
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {s.items.map((item) => (
                      <span
                        key={item}
                        className="px-2 py-0.5 rounded-md text-[11px] font-medium bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200/80 dark:border-slate-700"
                      >
                        {item}
                      </span>
                    ))}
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
