import { FiMail, FiGithub, FiLinkedin, FiFileText } from "react-icons/fi";
import { FaGraduationCap } from "react-icons/fa";

const ICONS = {
  email: FiMail,
  scholar: FaGraduationCap,
  github: FiGithub,
  linkedin: FiLinkedin,
  cv: FiFileText,
};

export default function Footer({ data = {} }) {
  const links = data?.socialMedias || [];

  return (
    <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#090F1E]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-10 flex flex-col sm:flex-row items-center justify-between gap-5">
        <div className="text-center sm:text-left">
          <div className="font-serif font-semibold text-base text-navy-800 dark:text-white">
            Mohsen Hami
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            AI / ML Researcher &amp; Engineer · Istanbul, Türkiye · © 2026
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2">
          {links.map((item) => {
            const Icon = ICONS[item.key] || FiFileText;
            const isExternal = item.link.startsWith("http");
            return (
              <a
                key={item.key}
                href={item.link}
                target={isExternal || item.key === "cv" ? "_blank" : undefined}
                rel={isExternal || item.key === "cv" ? "noopener noreferrer" : undefined}
                aria-label={item.label}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 hover:border-navy-500 dark:hover:border-sky-400 hover:text-navy-800 dark:hover:text-white transition-colors"
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{item.label}</span>
              </a>
            );
          })}
        </div>
      </div>
    </footer>
  );
}
