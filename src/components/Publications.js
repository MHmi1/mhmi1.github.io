"use client";

import { useState, useEffect } from "react";
import {
  FiExternalLink,
  FiCode,
  FiBookOpen,
  FiCopy,
  FiCheck,
  FiX,
  FiFileText,
} from "react-icons/fi";

const FILTERS = [
  { key: "all", label: "All Works" },
  { key: "active", label: "Under Review & In Prep" },
  { key: "published", label: "Published Papers" },
  { key: "book", label: "Book" },
];

const STATUS_BADGE = {
  under_review:
    "bg-emerald-50 text-emerald-800 border-emerald-200 dark:bg-emerald-950/70 dark:text-emerald-300 dark:border-emerald-800",
  in_prep:
    "bg-navy-800 text-white border-navy-800 dark:bg-sky-500 dark:text-slate-950 dark:border-sky-400",
  book: "bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-950/70 dark:text-amber-300 dark:border-amber-800",
  paper:
    "bg-sky-50 text-sky-800 border-sky-200 dark:bg-sky-950/70 dark:text-sky-300 dark:border-sky-800",
};

export default function Publications({ items = [] }) {
  const [filter, setFilter] = useState("all");
  const [bibtexItem, setBibtexItem] = useState(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    document.body.style.overflow = bibtexItem ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [bibtexItem]);

  const filtered = items.filter((item) => {
    if (filter === "all") return true;
    if (filter === "active") return item.type === "under_review" || item.type === "in_prep";
    if (filter === "published") return item.type === "paper";
    if (filter === "book") return item.type === "book";
    return true;
  });

  const handleCopy = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {}
  };

  return (
    <section
      id="publicationSection"
      className="py-16 sm:py-20 border-b border-slate-200/80 dark:border-slate-800/80 scroll-mt-16"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8">
          <div className="max-w-2xl">
            <p className="section-kicker">Research Output</p>
            <h2 className="section-heading">Publications, Manuscripts &amp; Book</h2>
            <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
              Submitted work, active first-author manuscripts, published book, and peer-reviewed conference papers. Full profile on{" "}
              <a
                href="https://scholar.google.com/citations?hl=en&user=oesQCGUAAAAJ"
                target="_blank"
                rel="noopener noreferrer"
                className="text-navy-500 dark:text-sky-400 font-medium hover:underline"
              >
                Google Scholar
              </a>
              .
            </p>
          </div>

          <div className="flex flex-wrap sm:flex-nowrap shrink-0 gap-1.5 bg-slate-100/90 dark:bg-slate-900 p-1 rounded-xl border border-slate-200/80 dark:border-slate-800 self-start">
            {FILTERS.map((f) => {
              const active = filter === f.key;
              return (
                <button
                  key={f.key}
                  type="button"
                  onClick={() => setFilter(f.key)}
                  className={`whitespace-nowrap px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                    active
                      ? "bg-white dark:bg-slate-800 text-navy-800 dark:text-white shadow-sm"
                      : "text-slate-600 dark:text-slate-400 hover:text-navy-800 dark:hover:text-white"
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-4">
          {filtered.map((pub) => {
            const isHighlighted = pub.type === "under_review" || pub.type === "in_prep";
            return (
              <article
                key={pub.id}
                className={`rounded-2xl border p-5 sm:p-6 transition-all ${
                  isHighlighted
                    ? "bg-gradient-to-br from-white via-white to-navy-50/70 dark:from-slate-900 dark:via-slate-900 dark:to-sky-950/30 border-navy-200/90 dark:border-sky-800/70 shadow-soft border-l-4 border-l-navy-800 dark:border-l-sky-400"
                    : "bg-white dark:bg-slate-900/90 border-slate-200/80 dark:border-slate-800 shadow-sm hover:shadow-soft"
                }`}
              >
                <div className="flex flex-col md:flex-row gap-5">
                  {pub.image && (
                    <div className="md:w-52 shrink-0 rounded-xl overflow-hidden border border-slate-200/80 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 flex items-center justify-center">
                      <img
                        src={pub.image}
                        alt={pub.title}
                        loading="lazy"
                        className="w-full h-36 md:h-full object-cover"
                      />
                    </div>
                  )}

                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      <span
                        className={`text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${
                          STATUS_BADGE[pub.type] || STATUS_BADGE.paper
                        }`}
                      >
                        {pub.status}
                      </span>
                      <span className="font-mono text-xs font-medium text-slate-500 dark:text-slate-400">
                        {pub.year}
                      </span>
                    </div>

                    <h3 className="font-serif text-lg sm:text-xl font-semibold text-navy-800 dark:text-white leading-snug">
                      {pub.url ? (
                        <a
                          href={pub.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:text-navy-500 dark:hover:text-sky-400 transition-colors"
                        >
                          {pub.title}
                        </a>
                      ) : (
                        pub.title
                      )}
                    </h3>

                    <p className="mt-2 text-sm text-slate-700 dark:text-slate-300">
                      {pub.authors.map((a, idx) => (
                        <span key={idx}>
                          <span
                            className={
                              a.self
                                ? "font-bold text-navy-800 dark:text-sky-300 underline decoration-navy-200 dark:decoration-sky-700 underline-offset-4"
                                : ""
                            }
                          >
                            {a.name}
                          </span>
                          {a.self && pub.authors.length === 1 && (
                            <span className="ml-1.5 text-xs font-semibold text-navy-500 dark:text-sky-400">
                              (First Author)
                            </span>
                          )}
                          {idx < pub.authors.length - 1 ? ", " : ""}
                        </span>
                      ))}
                    </p>

                    <p className="mt-1 text-xs sm:text-[13px] italic text-slate-500 dark:text-slate-400">
                      {pub.venue}
                    </p>

                    {pub.summary && (
                      <p className="mt-2.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                        {pub.summary}
                      </p>
                    )}

                    <div className="mt-3.5 flex flex-wrap items-center justify-between gap-3">
                      <div className="flex flex-wrap gap-1.5">
                        {pub.tags?.map((tag) => (
                          <span
                            key={tag}
                            className="px-2 py-0.5 rounded-md text-[11px] font-medium bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        {pub.pdf && (
                          <a
                            href={pub.pdf}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold bg-navy-50 dark:bg-sky-950/60 text-navy-800 dark:text-sky-300 border border-navy-200 dark:border-sky-800 hover:bg-navy-100 dark:hover:bg-sky-900/60 transition-colors"
                          >
                            <FiFileText className="w-3.5 h-3.5" />
                            arXiv PDF
                          </a>
                        )}
                        {pub.doi && pub.url && (
                          <a
                            href={pub.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold bg-amber-50 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-800 hover:bg-amber-100 transition-colors"
                          >
                            <FiBookOpen className="w-3.5 h-3.5" />
                            Zenodo DOI
                            <FiExternalLink className="w-3 h-3" />
                          </a>
                        )}
                        {pub.code && (
                          <a
                            href={pub.code}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 hover:border-navy-500 transition-colors"
                          >
                            <FiCode className="w-3.5 h-3.5" />
                            Code
                          </a>
                        )}
                        {pub.bibtex && (
                          <button
                            type="button"
                            onClick={() => {
                              setCopied(false);
                              setBibtexItem(pub);
                            }}
                            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:border-navy-500 transition-colors"
                          >
                            BibTeX
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* BibTeX Modal */}
      {bibtexItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="BibTeX citation"
          className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setBibtexItem(null)}
        >
          <div
            className="w-full max-w-2xl rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-4">
              <div className="min-w-0">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-navy-500 dark:text-sky-400">
                  BibTeX Citation
                </p>
                <h4 className="font-semibold text-sm text-slate-900 dark:text-white truncate">
                  {bibtexItem.title}
                </h4>
              </div>
              <button
                type="button"
                onClick={() => setBibtexItem(null)}
                aria-label="Close BibTeX modal"
                className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <FiX className="w-5 h-5" />
              </button>
            </div>
            <div className="p-5">
              <pre className="p-4 rounded-xl bg-slate-950 text-sky-100 font-mono text-xs leading-relaxed whitespace-pre-wrap break-words overflow-x-auto">
                {bibtexItem.bibtex}
              </pre>
              <div className="mt-4 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => handleCopy(bibtexItem.bibtex)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-navy-800 text-white hover:bg-navy-700 dark:bg-sky-500 dark:text-slate-950 transition-colors"
                >
                  {copied ? (
                    <>
                      <FiCheck className="w-4 h-4" /> Copied
                    </>
                  ) : (
                    <>
                      <FiCopy className="w-4 h-4" /> Copy BibTeX
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
