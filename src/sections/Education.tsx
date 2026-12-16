"use client";

import { PORTFOLIO_DATA } from "@/data/portfolio";
import { Reveal, StaggerChildren, StaggerItem } from "@/components/animations/Reveal";
import { GraduationCap } from "lucide-react";
import Honors from "@/sections/Honors";

export default function Education() {
  return (
    <section id="education" className="w-full max-w-[1200px] scroll-mt-24 px-5 pt-16 md:px-12">
      <Reveal>
        <div className="mb-8 text-left">
          <h2 className="text-2xl md:text-3xl font-bold font-heading mb-4 text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent w-fit">
            Education
          </h2>
          <div className="w-20 h-1.5 bg-primary rounded-full" />
        </div>
      </Reveal>

      <StaggerChildren className="space-y-4">
        {PORTFOLIO_DATA.education.map((edu) => {
          const mathCourseIndex = edu.coursework.indexOf("Probability & Statistics");
          const firstCourses = mathCourseIndex < 0 ? edu.coursework : edu.coursework.slice(0, mathCourseIndex);
          const remainingCourses = mathCourseIndex < 0 ? [] : edu.coursework.slice(mathCourseIndex);

          return (
            <StaggerItem key={`${edu.university}-${edu.degree}`}>
              <article className="grid grid-cols-[2.25rem_minmax(0,1fr)] gap-x-4 gap-y-3 rounded-lg bg-primary/[0.06] p-4 sm:grid-cols-[3.5rem_minmax(0,1fr)_auto] sm:gap-x-6 sm:gap-y-0 sm:px-6 sm:py-4 lg:gap-y-3 dark:bg-primary/10">
                <div aria-hidden="true" className="row-span-3 flex items-start justify-center border-r border-primary/20 pr-3 pt-1 text-primary sm:row-span-2 sm:items-center sm:pr-6 sm:pt-0 lg:col-start-1 lg:row-start-1">
                  <GraduationCap className="h-7 w-7 shrink-0 sm:h-9 sm:w-9" strokeWidth={1.75} />
                </div>

                <div className="min-w-0 lg:col-start-2 lg:row-start-1">
                  <h3 className="font-heading text-lg font-bold text-foreground">{edu.degree}</h3>
                  <p className="mt-1 text-base leading-6 text-muted-foreground">{edu.university}</p>
                </div>

                <dl className="col-start-2 space-y-1 text-sm leading-6 sm:col-start-3 sm:row-start-1 sm:text-right lg:row-span-2 lg:row-start-1 lg:self-start">
                  <div>
                    <dt className="sr-only">Study period</dt>
                    <dd className="text-muted-foreground">{edu.duration}</dd>
                  </div>
                  <div>
                    <dt className="sr-only">Grade point average</dt>
                    <dd className="flex flex-wrap items-baseline gap-x-2 font-heading font-bold text-primary sm:justify-end">
                      <span className="text-base sm:text-lg">GPA</span>
                      <span className="whitespace-nowrap text-2xl leading-none tabular-nums sm:text-[1.75rem]">{edu.gpa}</span>
                    </dd>
                    <dd className="text-muted-foreground">({edu.gpaTenPoint})</dd>
                  </div>
                </dl>

                <p className="col-start-2 text-sm leading-6 text-muted-foreground sm:col-span-2 sm:text-base lg:col-span-1 lg:col-start-2 lg:row-start-2">
                  <strong className="font-bold text-foreground">Relevant Coursework:</strong>{" "}
                  {firstCourses.join(", ")}{remainingCourses.length > 0 ? (
                    <>,{" "}<span className="sm:block">{remainingCourses.join(", ")}.</span></>
                  ) : "."}
                </p>
              </article>
            </StaggerItem>
          );
        })}
      </StaggerChildren>
      <Honors />
    </section>
  );
}
