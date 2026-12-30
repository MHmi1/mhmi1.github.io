"use client";

import { useState } from "react";
import { FiArrowUpRight, FiChevronDown, FiChevronUp } from "react-icons/fi";

const CAT_STYLES = {
  Research: "bg-sky-50 text-sky-800 border-sky-200 dark:bg-sky-950/60 dark:text-sky-300 dark:border-sky-800",
  Mobility: "bg-indigo-50 text-indigo-800 border-indigo-200 dark:bg-indigo-950/60 dark:text-indigo-300 dark:border-indigo-800",
  Book: "bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800",
  Award: "bg-emerald-50 text-emerald-800 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800",
  Grant: "bg-emerald-50 text-emerald-800 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800",
  Industry: "bg-slate-100 text-slate-700 border-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700",
  Education: "bg-navy-50 text-navy-800 border-navy-200 dark:bg-slate-800 dark:text-sky-300 dark:border-slate-700",
};

export default function News({ items = [] }) {
  const [expanded, setExpanded] = useState(false);
  const visible = expanded ? items : items.slice(0, 5);

  return (
    <section
      id="newsSection"
      className="py-14 sm:py-16 bg-white dark:bg-[#0E1629] border-b border-slate-200/80 dark:border-slate-800/80 scroll-mt-16"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-7">
          <div>
            <p className="section-kicker">Updates</p>
            <h2 className="section-heading">Recent News</h2>
          </div>
          {items.length > 5 && (
            <button
              type="button"
              onClick={() => setExpanded((v) => !v)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy-500 dark:text-sky-400 hover:text-navy-800 dark:hover:text-sky-300 transition-colors"
            >
              {expanded ? (
                <>
                  Show fewer <FiChevronUp className="w-4 h-4" />
                </>
              ) : (
                <>
                  View all {items.length} updates <FiChevronDown className="w-4 h-4" />
                </>
              )}
            </button>
          )}
        </div>

        <div className="divide-y divide-slate-100 dark:divide-slate-800/80 rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-[#FAFBFD] dark:bg-slate-900/60 overflow-hidden">
          {visible.map((item, idx) => (
            <div
              key={idx}
              className="px-4 sm:px-6 py-3.5 flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-5 hover:bg-white dark:hover:bg-slate-900 transition-colors"
            >
              <div className="flex items-center gap-2.5 shrink-0 sm:w-44">
                <span className="font-mono text-xs font-semibold text-slate-500 dark:text-slate-400 w-20">
                  {item.date}
                </span>
                <span
                  className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${
                    CAT_STYLES[item.category] || CAT_STYLES.Industry
                  }`}
                >
                  {item.category}
                </span>
              </div>

              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed flex-1">
                {item.text}
                {item.linkUrl && (
                  <a
                    href={item.linkUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ml-2 inline-flex items-center gap-0.5 text-xs font-semibold text-navy-500 dark:text-sky-400 hover:underline"
                  >
                    {item.linkLabel || "Link"}
                    <FiArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
