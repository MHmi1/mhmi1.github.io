import {
  FiMail,
  FiGithub,
  FiLinkedin,
  FiFileText,
  FiMapPin,
  FiArrowUpRight,
} from "react-icons/fi";
import { FaGraduationCap } from "react-icons/fa";

const RESEARCH_TOPICS = [
  "Contextual ASR & Speech AI",
  "Agentic RAG & LLMs",
  "Multimodal VLMs",
  "Conformal Calibration",
  "Medical Imaging",
  "Trustworthy AI",
];

const KPI_CARDS = [
  { value: "3+ Years", label: "AI / ML & LLM Experience" },
  { value: "1 Book · 5 Papers", label: "2 Pub · 1 Review · 2 First-Author" },
  { value: "Top 8% (3rd)", label: "3.95 / 4.0 Last 60 Credits" },
  { value: "7 Semesters", label: "First in Dept. (B.Sc.)" },
];

const BADGE_STYLES = {
  blue: "bg-sky-50 text-sky-800 border-sky-200 dark:bg-sky-950/70 dark:text-sky-300 dark:border-sky-800",
  amber: "bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800",
  emerald: "bg-emerald-50 text-emerald-800 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800",
  slate: "bg-slate-100 text-slate-700 border-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700",
};

export default function HeroAbout({ educations = [], social = {} }) {
  const cvLink = social?.cv || "/CV/Mohsen_Hami_CV_Dec2026_v3.pdf";

  return (
    <section
      id="aboutSection"
      className="relative overflow-hidden pt-24 sm:pt-28 pb-16 sm:pb-20 border-b border-slate-200/80 dark:border-slate-800/80"
    >
      {/* Subtle editorial grid backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,_rgba(29,91,130,0.08),_transparent_55%),radial-gradient(ellipse_at_bottom_left,_rgba(14,165,233,0.06),_transparent_50%)] dark:bg-[radial-gradient(ellipse_at_top_right,_rgba(56,189,248,0.10),_transparent_55%)]"
      />

      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left 8 cols: Narrative */}
          <div className="lg:col-span-8">
            <div className="inline-flex flex-wrap items-center gap-2 px-3 py-1 rounded-full text-xs font-medium bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 shadow-sm mb-5">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              <span className="inline-flex items-center gap-1">
                <FiMapPin className="w-3.5 h-3.5 text-navy-500 dark:text-sky-400" />
                Istanbul, Türkiye
              </span>
              <span className="text-slate-300 dark:text-slate-700">·</span>
              <span>Open to PhD &amp; Research Internships (2027)</span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl font-semibold tracking-tight text-navy-800 dark:text-white leading-[1.1]">
              Mohsen Hami
            </h1>
            <p className="mt-2.5 text-base sm:text-lg font-medium text-navy-500 dark:text-sky-400">
              AI / ML Researcher &amp; Engineer — NLP, Speech &amp; Agentic Systems
            </p>

            <div className="mt-5 space-y-3.5 text-[15px] leading-relaxed text-slate-600 dark:text-slate-300">
              <p>
                I am an M.Sc. student in{" "}
                <strong className="font-semibold text-slate-900 dark:text-white">
                  Artificial Intelligence
                </strong>{" "}
                at{" "}
                <a
                  href="https://aut.ac.ir/en"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-navy-500 dark:text-sky-400 font-medium underline decoration-navy-200 dark:decoration-sky-800 underline-offset-4 hover:decoration-navy-500"
                >
                  Amirkabir University of Technology (Tehran Polytechnic)
                </a>
                , admitted via the Gifted-Talent Program without an entrance exam, and a
                Graduate Research Assistant at the{" "}
                <a
                  href="https://slt-aut.ir/members"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-navy-500 dark:text-sky-400 font-medium underline decoration-navy-200 dark:decoration-sky-800 underline-offset-4 hover:decoration-navy-500"
                >
                  Speech &amp; Language Technology (SLT) Lab
                </a>
                . During Fall 2026–2027, I am completing a bilateral exchange semester at{" "}
                <a
                  href="https://www.aydin.edu.tr/en-us/Pages/default.aspx"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-navy-500 dark:text-sky-400 font-medium underline decoration-navy-200 dark:decoration-sky-800 underline-offset-4 hover:decoration-navy-500"
                >
                  Istanbul Aydın University
                </a>{" "}
                in Istanbul, Türkiye.
              </p>

              <p>
                Previously, I graduated first in seven semesters from{" "}
                <a
                  href="https://basu.ac.ir/en"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-navy-500 dark:text-sky-400 font-medium underline decoration-navy-200 dark:decoration-sky-800 underline-offset-4 hover:decoration-navy-500"
                >
                  Bu-Ali Sina University
                </a>{" "}
                (B.Sc. Computer Engineering, ranked 3rd of 44, 3.95/4.0 last 60 credits) and
                conducted brain MRI segmentation research at the RIV Lab. Over 3+ years in
                industry and academia, I have built production{" "}
                <strong className="font-semibold text-slate-900 dark:text-white">
                  agentic RAG, Vision-Language OCR, contextual ASR/TTS, and medical imaging
                </strong>{" "}
                systems, co-authored{" "}
                <em className="text-slate-800 dark:text-slate-200">
                  The Shape of Intelligence
                </em>{" "}
                (2026), and contribute to the open-source{" "}
                <a
                  href="https://covechat.dev/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-navy-500 dark:text-sky-400 font-medium underline decoration-navy-200 dark:decoration-sky-800 underline-offset-4 hover:decoration-navy-500"
                >
                  CoveChat AI Bots Marketplace
                </a>
                .
              </p>
            </div>

            {/* Research Focus Chips */}
            <div className="mt-5 flex flex-wrap gap-2">
              {RESEARCH_TOPICS.map((topic) => (
                <span
                  key={topic}
                  className="px-2.5 py-1 rounded-md text-xs font-medium bg-navy-50 dark:bg-slate-800/90 text-navy-800 dark:text-slate-200 border border-navy-100 dark:border-slate-700"
                >
                  {topic}
                </span>
              ))}
            </div>

            {/* Primary CTA & Links */}
            <div className="mt-7 flex flex-wrap items-center gap-2.5">
              <a
                href={cvLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold bg-navy-800 text-white hover:bg-navy-700 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400 transition-colors shadow-soft"
              >
                <FiFileText className="w-4 h-4" />
                Download CV (Dec 2026)
              </a>
              <a
                href="https://scholar.google.com/citations?hl=en&user=oesQCGUAAAAJ"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-sm font-medium bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 hover:border-navy-500 dark:hover:border-sky-400 transition-colors"
              >
                <FaGraduationCap className="w-4 h-4 text-navy-500 dark:text-sky-400" />
                Scholar
              </a>
              <a
                href="https://github.com/MHmi1"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-sm font-medium bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 hover:border-navy-500 dark:hover:border-sky-400 transition-colors"
              >
                <FiGithub className="w-4 h-4 text-navy-500 dark:text-sky-400" />
                GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/mohsen-hami/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-sm font-medium bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 hover:border-navy-500 dark:hover:border-sky-400 transition-colors"
              >
                <FiLinkedin className="w-4 h-4 text-navy-500 dark:text-sky-400" />
                LinkedIn
              </a>
              <a
                href="mailto:Mohsen.hamiii@gmail.com"
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-sm font-medium bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 hover:border-navy-500 dark:hover:border-sky-400 transition-colors"
              >
                <FiMail className="w-4 h-4 text-navy-500 dark:text-sky-400" />
                Email
              </a>
            </div>
          </div>

          {/* Right 4 cols: Portrait + Compact Highlight Stats */}
          <div className="lg:col-span-4 flex flex-col items-center lg:items-end gap-5">
            <div className="relative w-52 sm:w-60 lg:w-full max-w-[270px]">
              <div
                aria-hidden="true"
                className="absolute -inset-2 rounded-2xl bg-gradient-to-br from-navy-200/70 via-sky-200/40 to-transparent dark:from-sky-500/20 dark:via-navy-700/30 blur-sm"
              />
              <div className="relative rounded-2xl overflow-hidden border border-slate-200/90 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-card">
                <img
                  src="/images/mohsen-hami.jpg"
                  alt="Mohsen Hami"
                  className="w-full aspect-square object-cover object-top"
                />
                <div className="px-4 py-2.5 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs text-slate-600 dark:text-slate-400">
                  <a
                    href="mailto:Mohsen.hamiii@gmail.com"
                    className="font-mono hover:text-navy-500 dark:hover:text-sky-400 transition-colors"
                  >
                    Mohsen.hamiii@gmail.com
                  </a>
                </div>
              </div>
            </div>

            <div className="w-full grid grid-cols-2 gap-2.5">
              {KPI_CARDS.map((kpi) => (
                <div
                  key={kpi.value}
                  className="p-3 rounded-xl bg-white dark:bg-slate-900/90 border border-slate-200/80 dark:border-slate-800 shadow-sm"
                >
                  <div className="text-sm sm:text-[15px] font-bold text-navy-800 dark:text-white tracking-tight">
                    {kpi.value}
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 leading-snug">
                    {kpi.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Always-Visible Education Row */}
        <div className="mt-12 pt-9 border-t border-slate-200/80 dark:border-slate-800/80">
          <div className="flex items-center justify-between mb-5">
            <div>
              <p className="section-kicker">Academic Background</p>
              <h2 className="font-serif text-xl sm:text-2xl font-semibold text-navy-800 dark:text-white">
                Education
              </h2>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            {educations.map((edu, idx) => (
              <div
                key={idx}
                className="p-4 sm:p-5 rounded-xl bg-white dark:bg-slate-900/90 border border-slate-200/80 dark:border-slate-800 shadow-sm hover:shadow-soft transition-shadow flex gap-3.5 items-start"
              >
                <div
                  className={`shrink-0 w-11 h-11 rounded-lg border flex items-center justify-center overflow-hidden ${
                    edu.image
                      ? "bg-white dark:bg-white/95 border-slate-200/80 dark:border-slate-700 p-0.5"
                      : "bg-slate-50 dark:bg-slate-800 border-slate-200/80 dark:border-slate-700"
                  }`}
                >
                  {edu.image ? (
                    <img
                      src={edu.image}
                      alt={edu.university}
                      className="w-9 h-9 object-contain"
                    />
                  ) : (
                    <span className="font-serif font-bold text-xs text-navy-800 dark:text-sky-300">
                      {edu.monogram}
                    </span>
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-medium text-navy-500 dark:text-sky-400">
                      {edu.date}
                    </span>
                    {edu.badge && (
                      <span
                        className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${
                          BADGE_STYLES[edu.badgeTone] || BADGE_STYLES.slate
                        }`}
                      >
                        {edu.badge}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-1 font-semibold text-sm sm:text-[15px] text-slate-900 dark:text-white leading-snug">
                    {edu.url ? (
                      <a
                        href={edu.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 hover:text-navy-500 dark:hover:text-sky-400 transition-colors"
                      >
                        {edu.university}
                        <FiArrowUpRight className="w-3.5 h-3.5 opacity-60 shrink-0" />
                      </a>
                    ) : (
                      edu.university
                    )}
                  </h3>
                  <p className="text-xs sm:text-[13px] font-medium text-slate-700 dark:text-slate-300 mt-0.5">
                    {edu.degree}
                  </p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                    {edu.location}
                  </p>

                  {edu.details?.length > 0 && (
                    <ul className="mt-2 space-y-1 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                      {edu.details.map((d, i) => (
                        <li key={i}>{d}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
