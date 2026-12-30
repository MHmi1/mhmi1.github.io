"use client";

import { useState, useEffect } from "react";
import { FiArrowUpRight, FiCopy, FiCheck, FiX } from "react-icons/fi";

const FILTERS = [
  { key: "all", label: "All" },
  { key: "active", label: "Under Review & In Prep" },
  { key: "book", label: "Book" },
  { key: "published", label: "Published Papers" },
];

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
    if (filter === "active")
      return item.type === "under_review" || item.type === "in_prep";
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
      className="py-14 sm:py-16 border-t border-rule dark:border-rule-dark scroll-mt-16 lg:scroll-mt-6"
    >
      <div className="section-header justify-between flex-wrap gap-y-3">
        <div className="flex items-baseline gap-3.5">
          <span className="section-index">02</span>
          <h2 className="section-title">Publications &amp; Book</h2>
        </div>

        <a
          href="https://scholar.google.com/citations?hl=en&user=oesQCGUAAAAJ"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 font-mono text-xs text-ink-muted dark:text-ink-darkMuted hover:text-copper dark:hover:text-copper-light transition-colors"
        >
          Google Scholar
          <FiArrowUpRight className="w-3.5 h-3.5" />
        </a>
      </div>

      {/* Minimal Editorial Underline Tabs */}
      <div className="flex flex-wrap gap-x-6 gap-y-2 mb-8 border-b border-rule/70 dark:border-rule-dark/70">
        {FILTERS.map((f) => {
          const isActive = filter === f.key;
          return (
            <button
              key={f.key}
              type="button"
              onClick={() => setFilter(f.key)}
              className={`pb-2.5 -mb-px text-xs font-mono tracking-wide whitespace-nowrap border-b-2 transition-colors ${
                isActive
                  ? "border-copper dark:border-copper-light text-ink dark:text-ink-dark font-medium"
                  : "border-transparent text-ink-subtle dark:text-ink-darkSubtle hover:text-ink dark:hover:text-ink-dark"
              }`}
            >
              {f.label}
            </button>
          );
        })}
      </div>

      <div className="divide-y divide-rule dark:divide-rule-dark">
        {filtered.map((pub) => {
          const isActiveManuscript =
            pub.type === "under_review" || pub.type === "in_prep";
          const isBook = pub.type === "book";

          return (
            <article
              key={pub.id}
              className={`py-6 first:pt-2 last:pb-2 ${
                isActiveManuscript
                  ? "pl-4 sm:pl-5 border-l-2 border-l-copper dark:border-l-copper-light bg-paper-alt/45 dark:bg-obsidian-alt/50 -mx-2 px-4 sm:px-5 my-2 rounded-r-[4px]"
                  : ""
              }`}
            >
              <div
                className={`flex flex-col ${
                  isBook ? "sm:flex-row gap-6 items-start" : "md:flex-row gap-5 items-start"
                }`}
              >
                {/* Book Cover Showcase */}
                {isBook && pub.image && (
                  <a
                    href={pub.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="shrink-0 w-32 sm:w-36 block group"
                    aria-label="View book on Amazon"
                  >
                    <div className="rounded-[3px] overflow-hidden shadow-book border border-rule-strong dark:border-rule-darkStrong bg-obsidian transition-transform duration-300 group-hover:-translate-y-0.5">
                      <img
                        src={pub.image}
                        alt={pub.title}
                        loading="lazy"
                        className="w-full h-auto block"
                      />
                    </div>
                  </a>
                )}

                {/* Paper Figure Thumbnail */}
                {!isBook && pub.image && (
                  <div className="md:w-44 shrink-0 rounded-[4px] overflow-hidden border border-rule dark:border-rule-dark bg-paper-card dark:bg-obsidian-alt">
                    <img
                      src={pub.image}
                      alt={pub.title}
                      loading="lazy"
                      className="w-full h-28 md:h-28 object-cover block"
                    />
                  </div>
                )}

                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] uppercase tracking-wider mb-1.5">
                    <span
                      className={
                        isActiveManuscript || isBook
                          ? "text-copper dark:text-copper-light font-medium"
                          : "text-slateAccent dark:text-slateAccent-dark font-medium"
                      }
                    >
                      {pub.status}
                    </span>
                    <span className="text-ink-subtle dark:text-ink-darkSubtle tabular-nums-mono">
                      · {pub.year}
                    </span>
                  </div>

                  <h3 className="font-serif text-[19px] sm:text-[21px] font-medium text-ink dark:text-ink-dark leading-[1.32]">
                    {pub.url ? (
                      <a
                        href={pub.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-copper dark:hover:text-copper-light transition-colors"
                      >
                        {pub.title}
                      </a>
                    ) : (
                      pub.title
                    )}
                  </h3>

                  <p className="mt-1.5 text-[13.5px] text-ink-muted dark:text-ink-darkMuted">
                    {pub.authors.map((a, idx) => (
                      <span key={idx}>
                        <span
                          className={
                            a.self
                              ? "font-medium text-ink dark:text-ink-dark underline decoration-copper/60 dark:decoration-copper-light/60 underline-offset-[3px]"
                              : ""
                          }
                        >
                          {a.name}
                        </span>
                        {a.self && pub.authors.length === 1 && (
                          <span className="ml-1.5 font-mono text-[11px] text-ink-subtle dark:text-ink-darkSubtle">
                            (First Author)
                          </span>
                        )}
                        {idx < pub.authors.length - 1 ? ", " : ""}
                      </span>
                    ))}
                  </p>

                  <p className="mt-1 text-xs italic text-ink-subtle dark:text-ink-darkSubtle">
                    {pub.venue}
                  </p>

                  {pub.summary && (
                    <p className="mt-2.5 text-[13.5px] leading-relaxed text-ink-muted dark:text-ink-darkMuted">
                      {pub.summary}
                    </p>
                  )}

                  {/* Minimal Actions + Inline Tags */}
                  <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                    {pub.tags?.length > 0 && (
                      <span className="font-mono text-[11px] text-ink-subtle dark:text-ink-darkSubtle">
                        {pub.tags.join(" · ")}
                      </span>
                    )}

                    {(pub.pdf ||
                      pub.amazonPaperback ||
                      pub.amazonKindle ||
                      pub.doiUrl ||
                      pub.code ||
                      pub.bibtex) && (
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs">
                        {pub.amazonPaperback && (
                          <a
                            href={pub.amazonPaperback}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-0.5 text-copper dark:text-copper-light hover:underline"
                          >
                            Amazon Paperback
                            <FiArrowUpRight className="w-3.5 h-3.5" />
                          </a>
                        )}
                        {pub.amazonKindle && (
                          <a
                            href={pub.amazonKindle}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-0.5 text-ink dark:text-ink-dark hover:text-copper dark:hover:text-copper-light hover:underline"
                          >
                            Kindle
                            <FiArrowUpRight className="w-3.5 h-3.5" />
                          </a>
                        )}
                        {pub.doiUrl && (
                          <a
                            href={pub.doiUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-0.5 text-ink-muted dark:text-ink-darkMuted hover:text-copper dark:hover:text-copper-light hover:underline"
                          >
                            Zenodo Preview
                            <FiArrowUpRight className="w-3.5 h-3.5" />
                          </a>
                        )}
                        {pub.pdf && (
                          <a
                            href={pub.pdf}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-0.5 text-copper dark:text-copper-light hover:underline"
                          >
                            arXiv PDF
                            <FiArrowUpRight className="w-3.5 h-3.5" />
                          </a>
                        )}
                        {pub.code && (
                          <a
                            href={pub.code}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-0.5 text-ink dark:text-ink-dark hover:text-copper dark:hover:text-copper-light hover:underline"
                          >
                            Code
                            <FiArrowUpRight className="w-3.5 h-3.5" />
                          </a>
                        )}
                        {pub.bibtex && (
                          <button
                            type="button"
                            onClick={() => {
                              setCopied(false);
                              setBibtexItem(pub);
                            }}
                            className="text-ink-muted dark:text-ink-darkMuted hover:text-ink dark:hover:text-ink-dark underline decoration-rule-strong underline-offset-4"
                          >
                            BibTeX
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* BibTeX Citation Dialog */}
      {bibtexItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="BibTeX citation"
          className="fixed inset-0 z-50 bg-obsidian/70 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setBibtexItem(null)}
        >
          <div
            className="w-full max-w-2xl rounded-[6px] bg-paper dark:bg-obsidian-alt border border-rule-strong dark:border-rule-darkStrong shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-4 border-b border-rule dark:border-rule-dark flex items-center justify-between gap-4">
              <div className="min-w-0">
                <p className="font-mono text-[10px] uppercase tracking-widest text-copper dark:text-copper-light">
                  BibTeX Citation
                </p>
                <h4 className="font-serif text-base font-medium text-ink dark:text-ink-dark truncate mt-0.5">
                  {bibtexItem.title}
                </h4>
              </div>
              <button
                type="button"
                onClick={() => setBibtexItem(null)}
                aria-label="Close BibTeX modal"
                className="p-1.5 text-ink-muted hover:text-ink dark:hover:text-ink-dark"
              >
                <FiX className="w-5 h-5" />
              </button>
            </div>
            <div className="p-5">
              <pre className="p-4 rounded-[4px] bg-obsidian text-ink-dark font-mono text-xs leading-relaxed whitespace-pre-wrap break-words border border-rule-dark">
                {bibtexItem.bibtex}
              </pre>
              <div className="mt-4 flex justify-end">
                <button
                  type="button"
                  onClick={() => handleCopy(bibtexItem.bibtex)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-[4px] font-mono text-xs bg-copper text-white hover:bg-copper-hover transition-colors"
                >
                  {copied ? (
                    <>
                      <FiCheck className="w-3.5 h-3.5" /> Copied
                    </>
                  ) : (
                    <>
                      <FiCopy className="w-3.5 h-3.5" /> Copy BibTeX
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
