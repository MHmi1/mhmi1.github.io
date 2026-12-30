import { getData } from "../../lib/getData";
import SidebarNav from "@/components/SidebarNav";
import HeroAbout from "@/components/HeroAbout";
import Publications from "@/components/Publications";
import ProjectsSection from "@/components/ProjectsSection";
import Experience from "@/components/Experience";
import TalksPresentations from "@/components/TalksPresentations";
import HonorsAwards from "@/components/HonorsAwards";
import Footer from "@/components/Footer";

export default function Home() {
  const educations = getData("educations.json");
  const news = getData("news.json");
  const publications = getData("publications.json");
  const projects = getData("projects.json");
  const experience = getData("Experience.json");
  const honors = getData("HonorsAwards.json");
  const talks = getData("TalksPresentations.json");
  const social = getData("socialMedia.json");

  return (
    <div className="min-h-screen max-w-[1220px] mx-auto lg:flex">
      <SidebarNav social={social} />

      <main className="flex-1 min-w-0 px-5 sm:px-9 lg:px-12 xl:px-16 pt-20 lg:pt-12 pb-16">
        <HeroAbout
          educations={educations?.educations || []}
          news={news?.news || []}
        />
        <Publications items={publications?.publications || []} />
        <ProjectsSection
          projects={projects?.projects || []}
          skills={projects?.skills || []}
        />
        <Experience
          industry={experience?.industry || []}
          teaching={experience?.teaching || []}
        />
        <TalksPresentations items={talks?.TalksPresentations || []} />
        <HonorsAwards
          awards={honors?.awards || []}
          certifications={honors?.certifications || []}
        />
        <Footer data={social} />
      </main>
    </div>
  );
}
