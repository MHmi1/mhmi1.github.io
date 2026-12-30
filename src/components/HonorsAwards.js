import { FiAward, FiExternalLink, FiCheckCircle } from "react-icons/fi";

export default function HonorsAwards({ awards = [], certifications = [] }) {
  return (
    <section
      id="HonorsSection"
      className="py-16 sm:py-20 bg-white dark:bg-[#0E1629] border-b border-slate-200/80 dark:border-slate-800/80 scroll-mt-16"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-10">
          {/* Left 7 cols: Honors & Awards */}
          <div className="lg:col-span-7">
            <p className="section-kicker">Recognition</p>
            <h2 className="section-heading mb-6">Honors, Grants &amp; Awards</h2>

            <div className="space-y-3">
              {awards.map((award, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl bg-[#FAFBFD] dark:bg-slate-900/90 border border-slate-200/80 dark:border-slate-800 flex gap-3.5 items-start"
                >
                  <div className="shrink-0 mt-0.5">
                    <span className="inline-block font-mono text-[11px] font-bold px-2 py-0.5 rounded bg-navy-800 text-white dark:bg-sky-500/20 dark:text-sky-300 dark:border dark:border-sky-500/30 min-w-[74px] text-center">
                      {award.date}
                    </span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-semibold text-sm sm:text-[15px] text-navy-800 dark:text-white leading-snug">
                      {award.title}
                    </h3>
                    <p className="text-xs font-medium text-navy-500 dark:text-sky-400 mt-0.5">
                      {award.org}
                    </p>
                    <p className="text-xs sm:text-[13px] text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">
                      {award.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right 5 cols: Verified Certifications */}
          <div className="lg:col-span-5">
            <p className="section-kicker">Continuous Learning</p>
            <h2 className="section-heading mb-6">Verified Certifications</h2>

            <div className="space-y-2.5">
              {certifications.map((cert, idx) => (
                <a
                  key={idx}
                  href={cert.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group p-3.5 rounded-xl bg-[#FAFBFD] dark:bg-slate-900/90 border border-slate-200/80 dark:border-slate-800 hover:border-navy-500 dark:hover:border-sky-500 transition-colors flex items-start justify-between gap-3"
                >
                  <div className="flex items-start gap-2.5 min-w-0">
                    <FiCheckCircle className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                    <div className="min-w-0">
                      <h3 className="text-xs sm:text-[13px] font-semibold text-slate-900 dark:text-white group-hover:text-navy-500 dark:group-hover:text-sky-400 leading-snug">
                        {cert.title}
                      </h3>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                        {cert.issuer} · {cert.date}
                      </p>
                    </div>
                  </div>
                  <FiExternalLink className="w-3.5 h-3.5 text-slate-400 group-hover:text-navy-500 dark:group-hover:text-sky-400 shrink-0 mt-0.5" />
                </a>
              ))}
            </div>

            <div className="mt-5 p-4 rounded-xl bg-navy-50/70 dark:bg-slate-900 border border-navy-100 dark:border-slate-800 flex items-center gap-3">
              <FiAward className="w-5 h-5 text-navy-500 dark:text-sky-400 shrink-0" />
              <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                <strong className="text-navy-800 dark:text-white">Languages:</strong>{" "}
                Turkish (Native) · Persian (Native) · English (Advanced) · Arabic (Beginner)
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
