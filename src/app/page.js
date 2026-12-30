import { getData } from "../../lib/getData";
import HeroAbout from "@/components/HeroAbout";
import News from "@/components/News";
import Publications from "@/components/Publications";
import ProjectsSection from "@/components/ProjectsSection";
import Experience from "@/components/Experience";
import HonorsAwards from "@/components/HonorsAwards";
import TalksPresentations from "@/components/TalksPresentations";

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
    <div>
      <HeroAbout educations={educations?.educations || []} social={social} />
      <News items={news?.news || []} />
      <Publications items={publications?.publications || []} />
      <ProjectsSection
        projects={projects?.projects || []}
        skills={projects?.skills || []}
      />
      <Experience
        industry={experience?.industry || []}
        teaching={experience?.teaching || []}
      />
      <HonorsAwards
        awards={honors?.awards || []}
        certifications={honors?.certifications || []}
      />
      <TalksPresentations items={talks?.TalksPresentations || []} />
    </div>
  );
}
