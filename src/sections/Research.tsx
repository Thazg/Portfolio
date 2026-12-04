"use client";

import { PORTFOLIO_DATA } from "@/data/portfolio";

export default function Research() {
  const research = PORTFOLIO_DATA.research;

  return (
    <section id="research" aria-labelledby="research-heading" className="w-full max-w-[1200px] scroll-mt-24 px-5 pt-16 md:px-12">
      <div className="mb-8 text-left">
        <h2 id="research-heading" className="mb-4 w-fit bg-gradient-to-r from-primary to-accent bg-clip-text font-heading text-2xl font-bold text-transparent md:text-3xl">
          Research Experience
        </h2>
        <div className="h-1.5 w-20 rounded-full bg-primary" />
      </div>

      <div className="grid gap-5 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-10">
        <div className="space-y-1 text-base leading-7">
          <p className="font-bold text-foreground">{research.role}</p>
          <p className="text-primary">{research.lab}</p>
          <p className="text-sm text-muted-foreground">{research.status}</p>
        </div>
        <div className="min-w-0 space-y-3">
          <h3 className="font-heading text-xl leading-7 font-bold text-foreground">
            {research.title}
          </h3>
          <p className="text-sm leading-6 text-muted-foreground">
            Advisor: {research.advisor}
          </p>
          <p className="max-w-[68ch] text-base leading-7 text-foreground/85">
            {research.description}
          </p>
          <p className="text-sm leading-6 text-muted-foreground">
            <span className="font-bold text-foreground/90">Current focus:</span>{" "}
            {research.methods.join(" · ")}
          </p>
        </div>
      </div>
    </section>
  );
}
