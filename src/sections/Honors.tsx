"use client";

import { Award } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { StaggerChildren, StaggerItem } from "@/components/animations/Reveal";

export default function Honors() {
  return (
    <div id="awards" role="group" aria-labelledby="awards-heading" className="scroll-mt-24 pt-12">
      <div className="mb-8 text-left">
        <h3 id="awards-heading" className="mb-4 w-fit bg-gradient-to-r from-primary to-accent bg-clip-text font-heading text-2xl font-bold text-transparent md:text-3xl">
          Awards
        </h3>
        <div className="h-1.5 w-20 rounded-full bg-primary" />
      </div>

      <StaggerChildren className="space-y-4">
        {PORTFOLIO_DATA.honors.map((honor) => (
          <StaggerItem key={honor.title}>
            <article className="grid grid-cols-[2.25rem_minmax(0,1fr)] gap-x-4 gap-y-4 rounded-lg bg-accent/[0.07] p-4 sm:grid-cols-[3.5rem_minmax(0,1fr)_auto] sm:gap-x-6 sm:p-6 dark:bg-accent/10">
              <div aria-hidden="true" className="row-span-2 flex items-start justify-center border-r border-accent/20 pr-3 pt-1 text-accent sm:row-span-1 sm:items-center sm:pr-6 sm:pt-0">
                <Award className="h-7 w-7 shrink-0 sm:h-9 sm:w-9" strokeWidth={1.75} />
              </div>

              <div className="min-w-0">
                <h4 className="font-heading text-lg font-bold text-foreground">
                  {honor.title}
                </h4>
                <p className="mt-1 text-base leading-6 text-muted-foreground">
                  {honor.institution}
                </p>
                <p className="mt-1 text-sm leading-6 text-muted-foreground">{honor.badge}</p>
              </div>

              <dl className="col-start-2 flex flex-wrap items-end justify-between gap-x-6 gap-y-2 sm:col-start-3 sm:row-start-1 sm:block sm:text-right">
                <div>
                  <dt className="sr-only">Award period</dt>
                  <dd className="text-sm leading-6 text-muted-foreground">{honor.duration}</dd>
                </div>
                <div className="flex items-baseline gap-2 text-accent sm:mt-1 sm:flex-col sm:items-center sm:gap-0">
                  <dt className="order-2 text-sm font-bold">Semesters</dt>
                  <dd className="order-1 font-heading text-3xl font-bold leading-none sm:text-4xl">{honor.semesters}</dd>
                </div>
              </dl>
            </article>
          </StaggerItem>
        ))}
      </StaggerChildren>
    </div>
  );
}
