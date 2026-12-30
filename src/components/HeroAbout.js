"use client";

import { useState } from "react";
import { FiArrowUpRight, FiChevronDown, FiChevronUp } from "react-icons/fi";

const RESEARCH_AREAS = [
  "Contextual ASR & Speech AI",
  "Agentic RAG & LLMs",
  "Multimodal VLMs",
  "Conformal Calibration",
  "Edge Computer Vision",
  "Medical Imaging",
];

export default function HeroAbout({ educations = [], news = [] }) {
  const [showAllNews, setShowAllNews] = useState(false);
  const visibleNews = showAllNews ? news : news.slice(0, 5);

  return (
    <section id="aboutSection" className="pb-16 sm:pb-20 scroll-mt-20 lg:scroll-mt-10">
      {/* Mobile / Tablet Identity Strip */}
      <div className="lg:hidden flex items-center gap-4 pb-6 mb-7 border-b border-rule dark:border-rule-dark">
        <div className="w-16 h-16 rounded-[4px] overflow-hidden border border-rule-strong dark:border-rule-darkStrong shrink-0 bg-paper-card">
          <img
            src="/images/mohsen-hami.jpg"
            alt="Mohsen Hami"
            className="w-full h-full object-cover object-top"
          />
        </div>
        <div>
          <h1 className="font-serif text-2xl font-medium text-ink dark:text-ink-dark leading-tight">
            Mohsen Hami
          </h1>
          <p className="text-xs font-medium text-copper dark:text-copper-light mt-0.5">
            AI / ML Researcher &amp; Engineer · Istanbul, Türkiye
          </p>
        </div>
      </div>

      {/* Editorial Opening Statement */}
      <div className="max-w-3xl">
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-copper dark:text-copper-light mb-3">
          01 / Profile &amp; Research Focus
        </p>

        <h2 className="font-serif text-[26px] sm:text-[32px] leading-[1.28] font-normal tracking-tight text-ink dark:text-ink-dark">
          Designing speech, language, and vision systems that reason reliably—from{" "}
          <em className="italic text-copper dark:text-copper-light">
            contextual ASR
          </em>{" "}
          and conformal calibration to edge-deployed perception.
        </h2>

        <div className="mt-6 space-y-4 text-[15px] leading-[1.72] text-ink-muted dark:text-ink-darkMuted">
          <p>
            I am an M.Sc. researcher in Artificial Intelligence at{" "}
            <a
              href="https://aut.ac.ir/en"
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-link"
            >
              Amirkabir University of Technology
            </a>{" "}
            (Gifted-Talent direct admission) and a Graduate Research Assistant at the{" "}
            <a
              href="https://slt-aut.ir/members"
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-link"
            >
              Speech &amp; Language Technology (SLT) Lab
            </a>
            . During Fall 2026–2027, I am completing a bilateral exchange semester at{" "}
            <a
              href="https://www.aydin.edu.tr/en-us/Pages/default.aspx"
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-link"
            >
              Istanbul Aydın University
            </a>{" "}
            in Istanbul, Türkiye.
          </p>

          <p>
            Across academia and 3+ years of applied engineering, I have shipped production
            agentic RAG workflows, VLM document OCR, speech recognition and synthesis
            pipelines, and quantized edge vision systems. I co-authored{" "}
            <a
              href="https://www.amazon.com/Shape-Intelligence-Transformers-trustworthy-Interactive/dp/B0HTD9GB7G"
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-link italic"
            >
              The Shape of Intelligence
            </a>{" "}
            (2026) and maintain agent modules for the open-source{" "}
            <a
              href="https://covechat.dev/"
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-link"
            >
              CoveChat AI Bots Marketplace
            </a>
            .
          </p>
        </div>

        {/* Clean Monospace Research Areas Line (No Pill Clutter) */}
        <p className="mt-6 pt-5 border-t border-rule dark:border-rule-dark font-mono text-xs leading-relaxed text-ink-subtle dark:text-ink-darkSubtle">
          <span className="uppercase tracking-wider text-ink dark:text-ink-dark mr-2.5">
            Interests:
          </span>
          {RESEARCH_AREAS.join(" · ")}
        </p>
      </div>

      {/* Education Ledger */}
      <div className="mt-12 pt-8 border-t border-rule dark:border-rule-dark">
        <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-subtle dark:text-ink-darkSubtle mb-5">
          Education
        </h3>

        <div className="divide-y divide-rule/80 dark:divide-rule-dark/80">
          {educations.map((edu, idx) => (
            <div
              key={idx}
              className="py-3.5 first:pt-0 last:pb-0 grid sm:grid-cols-12 gap-1 sm:gap-5 items-baseline"
            >
              <div className="sm:col-span-3 font-mono text-xs text-ink-subtle dark:text-ink-darkSubtle tabular-nums-mono">
                {edu.date}
              </div>
              <div className="sm:col-span-9">
                <div className="flex flex-wrap items-baseline gap-x-2">
                  {edu.url ? (
                    <a
                      href={edu.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-[15px] text-ink dark:text-ink-dark hover:text-copper dark:hover:text-copper-light transition-colors inline-flex items-center gap-1"
                    >
                      {edu.university}
                      <FiArrowUpRight className="w-3.5 h-3.5 opacity-55" />
                    </a>
                  ) : (
                    <span className="font-medium text-[15px] text-ink dark:text-ink-dark">
                      {edu.university}
                    </span>
                  )}
                  <span className="text-xs text-ink-subtle dark:text-ink-darkSubtle">
                    — {edu.location}
                  </span>
                </div>
                <p className="text-sm text-ink-muted dark:text-ink-darkMuted mt-0.5">
                  {edu.degree}
                </p>
                {edu.note && (
                  <p className="text-[13px] text-ink-subtle dark:text-ink-darkSubtle mt-1 leading-relaxed">
                    {edu.note}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Milestones Ledger */}
      {news.length > 0 && (
        <div className="mt-11 pt-8 border-t border-rule dark:border-rule-dark">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-subtle dark:text-ink-darkSubtle">
              Recent Updates
            </h3>
            {news.length > 5 && (
              <button
                type="button"
                onClick={() => setShowAllNews((v) => !v)}
                className="inline-flex items-center gap-1 font-mono text-[11px] text-copper dark:text-copper-light hover:underline"
              >
                {showAllNews ? (
                  <>
                    Show fewer <FiChevronUp className="w-3.5 h-3.5" />
                  </>
                ) : (
                  <>
                    All {news.length} updates <FiChevronDown className="w-3.5 h-3.5" />
                  </>
                )}
              </button>
            )}
          </div>

          <div className="space-y-2.5">
            {visibleNews.map((item, idx) => (
              <div
                key={idx}
                className="grid sm:grid-cols-12 gap-0.5 sm:gap-5 items-baseline text-sm"
              >
                <span className="sm:col-span-3 font-mono text-xs text-ink-subtle dark:text-ink-darkSubtle tabular-nums-mono">
                  {item.date}
                </span>
                <p className="sm:col-span-9 text-[13.5px] leading-relaxed text-ink-muted dark:text-ink-darkMuted">
                  {item.text}
                  {item.linkUrl && (
                    <a
                      href={item.linkUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ml-2 inline-flex items-center gap-0.5 font-mono text-xs text-copper dark:text-copper-light hover:underline"
                    >
                      {item.linkLabel || "Link"}
                      <FiArrowUpRight className="w-3 h-3" />
                    </a>
                  )}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
