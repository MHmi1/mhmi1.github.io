"use client";

import { useState } from "react";
import { FiArrowUpRight, FiChevronDown, FiChevronUp } from "react-icons/fi";

export default function HonorsAwards({ awards = [], certifications = [] }) {
  const [certsOpen, setCertsOpen] = useState(false);

  return (
    <section
      id="HonorsSection"
      className="py-14 sm:py-16 border-t border-rule dark:border-rule-dark scroll-mt-16 lg:scroll-mt-6"
    >
      <div className="section-header">
        <span className="section-index">06</span>
        <h2 className="section-title">Honors, Grants &amp; Credentials</h2>
      </div>

      {/* Honors & Grants Ledger */}
      <div className="divide-y divide-rule/80 dark:divide-rule-dark/80">
        {awards.map((award, idx) => (
          <div
            key={idx}
            className="py-3.5 first:pt-0 last:pb-0 grid sm:grid-cols-12 gap-0.5 sm:gap-5 items-baseline"
          >
            <span className="sm:col-span-2 font-mono text-xs text-copper dark:text-copper-light tabular-nums-mono">
              {award.date}
            </span>
            <div className="sm:col-span-10">
              <h3 className="text-[14.5px] font-medium text-ink dark:text-ink-dark leading-snug">
                {award.title}
                <span className="font-normal text-ink-subtle dark:text-ink-darkSubtle">
                  {" "}
                  — {award.org}
                </span>
              </h3>
              <p className="text-[13px] text-ink-muted dark:text-ink-darkMuted mt-0.5">
                {award.detail}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Discreet Collapsible Verified Certifications */}
      {certifications.length > 0 && (
        <div className="mt-9 pt-6 border-t border-rule dark:border-rule-dark">
          <button
            type="button"
            onClick={() => setCertsOpen((v) => !v)}
            className="w-full flex items-center justify-between text-left group"
          >
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-subtle dark:text-ink-darkSubtle group-hover:text-ink dark:group-hover:text-ink-dark transition-colors">
              Verified Technical Certifications ({certifications.length} · DeepLearning.AI, UW, IBM)
            </span>
            <span className="inline-flex items-center gap-1 font-mono text-xs text-copper dark:text-copper-light">
              {certsOpen ? (
                <>
                  Hide <FiChevronUp className="w-3.5 h-3.5" />
                </>
              ) : (
                <>
                  Expand <FiChevronDown className="w-3.5 h-3.5" />
                </>
              )}
            </span>
          </button>

          {certsOpen && (
            <div className="mt-4 grid sm:grid-cols-2 gap-x-8 gap-y-2.5">
              {certifications.map((cert, idx) => (
                <a
                  key={idx}
                  href={cert.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-baseline justify-between gap-2 py-1.5 border-b border-rule/60 dark:border-rule-dark/60 text-xs"
                >
                  <span className="text-ink dark:text-ink-dark group-hover:text-copper dark:group-hover:text-copper-light transition-colors">
                    {cert.title}
                    <span className="text-ink-subtle dark:text-ink-darkSubtle">
                      {" "}
                      · {cert.issuer}
                    </span>
                  </span>
                  <FiArrowUpRight className="w-3 h-3 text-ink-subtle group-hover:text-copper shrink-0" />
                </a>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Languages Colophon */}
      <p className="mt-7 pt-5 border-t border-rule dark:border-rule-dark font-mono text-xs text-ink-subtle dark:text-ink-darkSubtle">
        <span className="uppercase tracking-wider text-ink dark:text-ink-dark mr-2.5">
          Languages:
        </span>
        Turkish (Native) · Persian (Native) · English (Advanced) · Arabic (Beginner)
      </p>
    </section>
  );
}
