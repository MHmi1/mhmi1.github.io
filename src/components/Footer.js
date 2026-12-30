export default function Footer({ data = {} }) {
  const links = data?.socialMedias || [];

  return (
    <footer className="pt-8 border-t border-rule dark:border-rule-dark flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 font-mono text-xs text-ink-subtle dark:text-ink-darkSubtle">
      <div>Mohsen Hami · Istanbul, Türkiye · © 2026</div>

      <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5">
        {links.map((item) => {
          const ext = item.link.startsWith("http");
          return (
            <a
              key={item.key}
              href={item.link}
              target={ext ? "_blank" : undefined}
              rel={ext ? "noopener noreferrer" : undefined}
              className="hover:text-copper dark:hover:text-copper-light transition-colors"
            >
              {item.label}
            </a>
          );
        })}
      </div>
    </footer>
  );
}
