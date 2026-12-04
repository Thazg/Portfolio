"use client";

import { motion } from "framer-motion";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { Button } from "@/components/ui/button";
import { ArrowRight, FileText } from "lucide-react";
import Image from "next/image";

export default function Hero() {
  return (
    <section id="about" className="relative flex w-full max-w-[1200px] scroll-mt-24 items-center justify-center overflow-hidden px-5 pb-0 pt-28 md:px-12 md:pt-32">
      {/* Keep the ambient light on the copy side so the portrait edge stays clean. */}
      <div className="absolute top-1/2 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-[#60A5FA]/[0.03] rounded-full blur-[100px] -z-10" />

      <div className="grid w-full grid-cols-1 items-center gap-8 md:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:grid-cols-12 lg:gap-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col text-left lg:col-span-7 z-10 space-y-5"
        >
          <h1 className="flex flex-wrap items-baseline gap-x-3 gap-y-1 font-heading text-[1.75rem] leading-tight font-bold tracking-[-0.01em] text-foreground sm:text-[2rem] lg:text-[2.5rem]">
            <span className="whitespace-nowrap text-[1.875rem] sm:text-[2.125rem] lg:text-[2.75rem]">
              {PORTFOLIO_DATA.displayName}
            </span>
            <span lang="vi" className="whitespace-nowrap text-[0.7em] font-normal tracking-normal text-muted-foreground">
              {PORTFOLIO_DATA.nativeName}
            </span>
          </h1>

          <div className="space-y-3">
            <p className="text-base leading-7 font-normal text-muted-foreground sm:text-lg">
              {PORTFOLIO_DATA.role}
            </p>

            <p className="max-w-[38rem] text-left text-base font-normal leading-7 text-foreground/90 [&_strong]:font-bold [&_strong]:text-foreground">
              I am a {PORTFOLIO_DATA.intro.studyYear} undergraduate student in{" "}
              <strong>{PORTFOLIO_DATA.intro.program}</strong> at{" "}
              <a
                href={PORTFOLIO_DATA.intro.universityUrl}
                target="_blank"
                rel="noreferrer"
                className="text-primary underline-offset-4 transition-colors hover:text-foreground hover:underline focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
              >
                {PORTFOLIO_DATA.intro.university}
              </a>{" "}
              (GPA: <strong>{PORTFOLIO_DATA.intro.gpa}</strong>), where I work as an
              Undergraduate Researcher at <strong>{PORTFOLIO_DATA.intro.lab}</strong>{" "}
              advised by {PORTFOLIO_DATA.intro.advisor}. My research focuses on{" "}
              <strong>{PORTFOLIO_DATA.intro.researchFocus}</strong>.
            </p>
            <p className="max-w-[38rem] text-left text-base font-normal leading-7 text-foreground/90">
              {PORTFOLIO_DATA.intro.engineeringExperience}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-4">
            <Button size="lg" className="rounded-md h-11 px-5 text-base font-semibold shadow-lg hover:shadow-[#60A5FA]/20 transition-all hover:-translate-y-1 bg-foreground text-background hover:bg-foreground/90" asChild>
              <a href="#projects">
                View Projects <ArrowRight className="ml-2 w-4 h-4" />
              </a>
            </Button>
            <Button size="lg" variant="outline" className="rounded-md h-11 px-5 text-base font-semibold border-border/60 bg-card/60 hover:bg-secondary/70 dark:border-white/10 dark:bg-white/5 dark:hover:bg-white/10 backdrop-blur-md transition-all hover:-translate-y-1" asChild>
              <a href="/Nguyen-Tam-Thang-CV.pdf" target="_blank" rel="noreferrer">
                <FileText className="mr-2 w-4 h-4" /> View My CV
              </a>
            </Button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
          className="relative flex min-w-0 justify-center md:justify-end lg:col-span-5"
        >
          {/* Personal Image */}
          <div className="relative aspect-[3/4] w-full max-w-[310px] md:max-w-[250px] lg:max-w-[310px]">
            <div className="absolute inset-0 rounded-xl bg-card/40 border border-border/60 shadow-xl shadow-slate-900/10 dark:border-white/10 dark:shadow-2xl dark:shadow-black/25 overflow-hidden p-2">
              <div className="relative w-full h-full rounded-md overflow-hidden bg-gradient-to-tr from-white/5 to-white/10">
                <Image
                  src="/profile-white.webp"
                  alt="Nguyen Tam Thang"
                  fill
                  sizes="(min-width: 1024px) 310px, (min-width: 768px) 250px, (max-width: 349px) calc(100vw - 40px), 310px"
                  className="object-cover hover:scale-105 transition-transform duration-700 ease-in-out"
                  priority
                />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
