import Hero from "@/sections/Hero";
import Research from "@/sections/Research";
import Skills from "@/sections/Skills";
import Projects from "@/sections/Projects";
import Education from "@/sections/Education";
import Certificates from "@/sections/Certificates";

export default function Home() {
  return (
    <div className="flex flex-col items-center w-full">
      <Hero />
      <Research />
      <Projects />
      <Education />
      <Certificates />
      <Skills />
    </div>
  );
}
