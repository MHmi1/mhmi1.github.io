import "./globals.css";

export const metadata = {
  metadataBase: new URL("https://mhmi1.github.io"),
  title: "Mohsen Hami — AI / ML Researcher & Engineer",
  description:
    "Mohsen Hami — M.Sc. researcher in Artificial Intelligence at Amirkabir University of Technology and AI/ML Engineer specializing in Contextual ASR, NLP, Agentic RAG, Multimodal VLMs, and Edge Computer Vision.",
  icons: {
    icon: "/favicon.svg",
  },
  openGraph: {
    title: "Mohsen Hami — AI / ML Researcher & Engineer",
    description:
      "Contextual ASR, Speech AI, Agentic RAG, Multimodal VLMs & Edge Computer Vision. Co-author of The Shape of Intelligence.",
    url: "https://mhmi1.github.io/",
    siteName: "Mohsen Hami",
    type: "website",
    images: [{ url: "/images/mohsen-hami.jpg", alt: "Mohsen Hami" }],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=IBM+Plex+Sans:ital,wght@0,400;0,500;0,600;1,400&family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,500;0,6..72,600;1,6..72,400;1,6..72,500&display=swap"
          rel="stylesheet"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('mh-theme');if(t==='dark'){document.documentElement.classList.add('dark');}}catch(e){}})();`,
          }}
        />
      </head>
      <body className="font-sans antialiased min-h-screen">{children}</body>
    </html>
  );
}
