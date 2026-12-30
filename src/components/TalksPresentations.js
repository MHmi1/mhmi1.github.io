import { FiExternalLink } from "react-icons/fi";

export default function TalksPresentations({ items = [] }) {
  return (
    <section id="TalksSection" className="py-16 sm:py-20 scroll-mt-16">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="mb-8">
          <p className="section-kicker">Seminars &amp; Lectures</p>
          <h2 className="section-heading">Talks &amp; Presentations</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          {items.map((talk, idx) => (
            <a
              key={idx}
              href={talk.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-2xl overflow-hidden bg-white dark:bg-slate-900/90 border border-slate-200/80 dark:border-slate-800 shadow-sm hover:shadow-soft hover:border-navy-300 dark:hover:border-sky-700 transition-all flex flex-col"
            >
              <div className="aspect-[16/10] bg-slate-100 dark:bg-slate-800 overflow-hidden border-b border-slate-100 dark:border-slate-800">
                <img
                  src={talk.image}
                  alt={talk.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                />
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <div className="font-mono text-[11px] font-semibold text-navy-500 dark:text-sky-400">
                    {talk.year} · {talk.context}
                  </div>
                  <h3 className="mt-1.5 font-semibold text-sm sm:text-[15px] text-navy-800 dark:text-white group-hover:text-navy-500 dark:group-hover:text-sky-400 leading-snug">
                    {talk.title}
                  </h3>
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                    {talk.institution}
                  </p>
                </div>

                <div className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-navy-500 dark:text-sky-400">
                  {talk.linkLabel || "Open Slides"}
                  <FiExternalLink className="w-3.5 h-3.5" />
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
