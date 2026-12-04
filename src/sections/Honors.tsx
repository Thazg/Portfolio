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

      <div className="relative">
        <div
          aria-hidden="true"
          className="absolute inset-y-0 left-3 w-0.5 -translate-x-1/2 bg-border/50 md:left-[3.75rem]"
        />
        <StaggerChildren className="space-y-12">
          {PORTFOLIO_DATA.honors.map((honor) => (
            <StaggerItem
              key={honor.title}
              className="relative grid grid-cols-[1.5rem_minmax(0,1fr)] gap-4 md:grid-cols-[3rem_minmax(0,1fr)] md:gap-12"
            >
              <div aria-hidden="true" className="relative z-10 flex justify-center">
                <div className="hidden h-11 w-12 items-center justify-center rounded-full border-[3px] border-accent bg-card text-accent shadow-[0_0_20px_rgba(139,92,246,0.3)] md:flex">
                  <Award className="h-5 w-5" />
                </div>
                <div className="mt-2 h-6 w-6 rounded-full border-[3px] border-accent bg-card md:hidden" />
              </div>

              <div className="min-w-0 rounded-lg border border-border/50 bg-card/40 p-5 shadow-lg backdrop-blur-md transition-colors hover:border-accent/50">
                <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
                  <div className="min-w-0">
                    <h4 className="font-heading text-lg font-bold text-foreground">
                      {honor.title}
                    </h4>
                    <p className="mt-1 text-base font-medium text-accent">
                      {honor.institution}
                    </p>
                  </div>
                  <div className="flex flex-col items-start gap-2 lg:min-w-56 lg:items-center">
                    <span className="w-fit rounded-md bg-secondary px-3 py-1.5 text-sm font-medium text-muted-foreground">
                      {honor.duration}
                    </span>
                    <span className="text-sm font-medium text-foreground lg:text-center">
                      {honor.badge}
                    </span>
                  </div>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerChildren>
      </div>
    </div>
  );
}
