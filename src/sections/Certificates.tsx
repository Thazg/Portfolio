"use client";

import { PORTFOLIO_DATA } from "@/data/portfolio";
import { Reveal } from "@/components/animations/Reveal";
import { Award } from "lucide-react";

export default function Certificates() {
  return (
    <section id="certificates" className="w-full max-w-[1200px] scroll-mt-24 px-5 pt-16 md:px-12">
      <Reveal width="100%">
        <div>
          <div className="mb-8 text-left">
            <h2 className="mb-4 w-fit bg-gradient-to-r from-primary to-accent bg-clip-text font-heading text-2xl font-bold text-transparent md:text-3xl">
              Certificates
            </h2>
            <div className="h-1.5 w-20 rounded-full bg-primary" />
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {PORTFOLIO_DATA.certificates.map((certificate) => (
              <div
                key={certificate.name}
                className="@container rounded-lg border border-border/50 bg-card/40 p-4 transition-colors hover:border-primary/50 sm:p-5"
              >
                <div className="flex min-w-0 flex-col gap-5 @sm:flex-row @sm:items-center">
                  <div className="flex min-w-0 flex-1 items-center gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary">
                      <Award className="h-6 w-6" aria-hidden="true" />
                    </div>

                    <div className="min-w-0">
                      <p className="break-words text-sm font-medium leading-snug text-muted-foreground">
                        {certificate.category}
                      </p>
                      <h3 className="mt-1 break-words font-heading text-lg font-bold text-foreground">
                        {certificate.name}
                      </h3>
                    </div>
                  </div>

                  <dl className="grid min-w-0 grid-cols-2 gap-4 text-center @sm:shrink-0 @sm:gap-6">
                    <div className="flex flex-col">
                      <dt className="order-2 mt-1 text-sm text-muted-foreground">Overall</dt>
                      <dd className="order-1 font-heading text-2xl font-bold text-primary">
                        {certificate.score}
                      </dd>
                    </div>
                    <div className="flex flex-col">
                      <dt className="order-2 mt-1 text-sm text-muted-foreground">CEFR</dt>
                      <dd className="order-1 font-heading text-2xl font-bold text-foreground">
                        {certificate.level.replace("CEFR ", "")}
                      </dd>
                    </div>
                  </dl>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
