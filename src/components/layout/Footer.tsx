import { PORTFOLIO_DATA } from "@/data/portfolio";

export default function Footer() {
  return (
    <footer className="mt-16 w-full border-t border-border bg-card/50 py-3">
      <div className="mx-auto max-w-[1200px] px-5 text-center">
        <p className="text-[13px] leading-5 text-muted-foreground">
          © {new Date().getFullYear()} {PORTFOLIO_DATA.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
