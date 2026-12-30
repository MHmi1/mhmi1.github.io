import { FiArrowUpRight, FiDownload } from "react-icons/fi";

export default function TalksPresentations({ items = [] }) {
  const featured = items.filter((t) => Boolean(t.download));
  const archive = items.filter((t) => !t.download);

  return (
    <section
      id="TalksSection"
      className="py-14 sm:py-16 border-t border-rule dark:border-rule-dark scroll-mt-16 lg:scroll-mt-6"
    >
      <div className="section-header">
        <span className="section-index">05</span>
        <h2 className="section-title">Talks &amp; Presentations</h2>
      </div>

      {/* Featured Fall 2026 Downloadable Decks */}
      {featured.length > 0 && (
        <div className="grid md:grid-cols-2 gap-6 mb-10">
          {featured.map((talk, idx) => (
            <article
              key={idx}
              className="group flex flex-col justify-between border-b border-rule dark:border-rule-dark pb-5"
            >
              <div>
                <a
                  href={talk.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block aspect-[2/1] rounded-[4px] overflow-hidden border border-rule-strong dark:border-rule-darkStrong bg-[#F8FAFC] p-1 mb-4"
                >
                  <img
                    src={talk.image}
                    alt={talk.title}
                    loading="lazy"
                    className="w-full h-full object-contain group-hover:scale-[1.015] transition-transform duration-300"
                  />
                </a>

                <p className="font-mono text-[11px] uppercase tracking-wider text-copper dark:text-copper-light">
                  {talk.year} · {talk.context}
                </p>

                <h3 className="mt-1.5 font-serif text-[19px] font-medium text-ink dark:text-ink-dark leading-snug">
                  <a
                    href={talk.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-copper dark:hover:text-copper-light transition-colors"
                  >
                    {talk.title}
                  </a>
                </h3>

                {talk.subtitle && (
                  <p className="mt-1 text-[13px] text-ink-muted dark:text-ink-darkMuted leading-relaxed">
                    {talk.subtitle}
                  </p>
                )}

                <p className="mt-1 text-xs text-ink-subtle dark:text-ink-darkSubtle">
                  {talk.institution}
                </p>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-4 font-mono text-xs">
                <a
                  href={talk.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-ink dark:text-ink-dark hover:text-copper dark:hover:text-copper-light hover:underline"
                >
                  {talk.linkLabel || "View Slides"}
                  <FiArrowUpRight className="w-3.5 h-3.5" />
                </a>
                {talk.download && (
                  <a
                    href={talk.download}
                    download
                    className="inline-flex items-center gap-1 text-copper dark:text-copper-light hover:underline"
                  >
                    <FiDownload className="w-3.5 h-3.5" />
                    Download PDF
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Earlier Talks & Seminars */}
      {archive.length > 0 && (
        <div className="grid sm:grid-cols-3 gap-6">
          {archive.map((talk, idx) => (
            <a
              key={idx}
              href={talk.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group block"
            >
              <div className="aspect-[16/10] rounded-[4px] overflow-hidden border border-rule dark:border-rule-dark bg-paper-card dark:bg-obsidian-alt mb-3">
                <img
                  src={talk.image}
                  alt={talk.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                />
              </div>
              <p className="font-mono text-[10.5px] uppercase tracking-wider text-ink-subtle dark:text-ink-darkSubtle">
                {talk.year} · {talk.context}
              </p>
              <h3 className="mt-1 font-serif text-[16px] font-medium text-ink dark:text-ink-dark group-hover:text-copper dark:group-hover:text-copper-light leading-snug transition-colors">
                {talk.title}
              </h3>
              <p className="mt-0.5 text-xs text-ink-subtle dark:text-ink-darkSubtle">
                {talk.institution}
              </p>
              <span className="mt-2 inline-flex items-center gap-0.5 font-mono text-[11px] text-copper dark:text-copper-light">
                {talk.linkLabel || "Open"}
                <FiArrowUpRight className="w-3 h-3" />
              </span>
            </a>
          ))}
        </div>
      )}
    </section>
  );
}
