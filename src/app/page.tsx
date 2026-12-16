import Hero from "@/sections/Hero";
import Research from "@/sections/Research";
import Skills from "@/sections/Skills";
import Projects from "@/sections/Projects";
import Education from "@/sections/Education";
import Certificates from "@/sections/Certificates";
import { PORTFOLIO_SECTIONS } from "@/data/sections";

const SECTION_COMPONENTS = {
  about: Hero,
  projects: Projects,
  research: Research,
  education: Education,
  certificates: Certificates,
  skills: Skills,
};

export default function Home() {
  return (
    <div className="flex flex-col items-center w-full">
      {PORTFOLIO_SECTIONS.map(({ id }) => {
        const Section = SECTION_COMPONENTS[id];
        return <Section key={id} />;
      })}
    </div>
  );
}
