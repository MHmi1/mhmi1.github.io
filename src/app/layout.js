import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { getData } from "../../lib/getData";

export const metadata = {
  metadataBase: new URL("https://mhmi1.github.io"),
  title: "Mohsen Hami — AI / ML Researcher & Engineer",
  description:
    "Mohsen Hami — M.Sc. student in Artificial Intelligence at Amirkabir University of Technology and AI/ML Engineer specializing in NLP, Contextual ASR, Multimodal LLMs, Agentic RAG, and Computer Vision.",
  icons: {
    icon: "/favicon.svg",
  },
  openGraph: {
    title: "Mohsen Hami — AI / ML Researcher & Engineer",
    description:
      "NLP, Speech Recognition, Agentic RAG, Multimodal LLMs & Computer Vision. Published book co-author, 5 papers & manuscripts, 3+ years production ML experience.",
    url: "https://mhmi1.github.io/",
    siteName: "Mohsen Hami",
    type: "website",
    images: [{ url: "/images/mohsen-hami.jpg", alt: "Mohsen Hami" }],
  },
};

export default function RootLayout({ children }) {
  const socialData = getData("socialMedia.json");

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
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&family=Newsreader:ital,opsz,wght@0,6..72,400..700;1,6..72,400..600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('mh-theme');if(t==='dark'){document.documentElement.classList.add('dark');}}catch(e){}})();`,
          }}
        />
      </head>
      <body className="font-sans antialiased min-h-screen flex flex-col">
        <Header cvLink={socialData?.cv || "/CV/Mohsen_Hami_CV_Dec2026_v3.pdf"} />
        <main className="flex-1">{children}</main>
        <Footer data={socialData} />
      </body>
    </html>
  );
}
