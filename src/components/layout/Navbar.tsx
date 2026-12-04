"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Mail, Menu, Phone, X } from "lucide-react";
import NextLink from "next/link";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { Button } from "@/components/ui/button";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import ThemeToggle from "@/components/layout/ThemeToggle";

const NAV_LINKS = [
  { name: "About", href: "#about" },
  { name: "Research", href: "#research" },
  { name: "Projects", href: "#projects" },
  { name: "Education", href: "#education" },
  { name: "Skills", href: "#skills" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const desktopQuery = window.matchMedia("(min-width: 1024px)");
    const handleDesktopChange = (event: MediaQueryListEvent) => {
      if (event.matches) setMobileMenuOpen(false);
    };

    desktopQuery.addEventListener("change", handleDesktopChange);
    return () => desktopQuery.removeEventListener("change", handleDesktopChange);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? "hidden" : "";

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleEscape);
    };
  }, [mobileMenuOpen]);

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        className={cn(
          "fixed top-0 left-0 right-0 z-50 flex items-center justify-center w-full transition-all duration-300",
          scrolled ? "py-2.5" : "py-6"
        )}
      >
        <div
          className={cn(
            "flex items-center justify-between w-full max-w-[1200px] px-5 py-2.5 transition-all duration-300 rounded-lg",
            scrolled
              ? "bg-background/80 backdrop-blur-xl border border-border/50 shadow-lg shadow-slate-900/5 dark:shadow-black/10 mx-4 md:mx-6"
              : "bg-transparent border-transparent mx-4 md:mx-6"
          )}
        >
          <NextLink
            href="/"
            className="text-lg sm:text-xl font-bold font-heading text-primary tracking-tight"
            onClick={closeMobileMenu}
          >
            Nguyen Tam Thang
          </NextLink>

          <nav className="hidden lg:flex items-center gap-4 xl:gap-6">
            {NAV_LINKS.map((link) => (
              <NextLink
                key={link.name}
                href={link.href}
                className="whitespace-nowrap text-sm font-semibold tracking-wide text-muted-foreground hover:text-foreground transition-colors"
              >
                {link.name}
              </NextLink>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-2 xl:gap-3">
            <Button variant="ghost" size="icon" className="rounded-full w-10 h-10 hover:bg-secondary/80 hover:text-foreground transition-colors" asChild>
              <NextLink href="https://github.com/Thazg" target="_blank" rel="noreferrer">
                <FaGithub className="w-5 h-5" />
                <span className="sr-only">GitHub</span>
              </NextLink>
            </Button>
            <Button variant="ghost" size="icon" className="rounded-full w-10 h-10 hover:bg-secondary/80 hover:text-foreground transition-colors" asChild>
              <NextLink href="https://www.linkedin.com/in/thangnguyen0512/" target="_blank" rel="noreferrer">
                <FaLinkedin className="w-5 h-5" />
                <span className="sr-only">LinkedIn</span>
              </NextLink>
            </Button>
            <Button variant="ghost" size="icon" className="rounded-full w-10 h-10 hover:bg-secondary/80 hover:text-foreground transition-colors" asChild>
              <a href={`mailto:${PORTFOLIO_DATA.contact.email}`} title={PORTFOLIO_DATA.contact.email}>
                <Mail className="w-5 h-5" aria-hidden="true" />
                <span className="sr-only">Email: {PORTFOLIO_DATA.contact.email}</span>
              </a>
            </Button>
            <Button variant="ghost" className="h-10 gap-2 rounded-md px-2.5 text-sm font-medium whitespace-nowrap hover:bg-secondary/80 hover:text-foreground transition-colors" asChild>
              <a href={PORTFOLIO_DATA.contact.phoneHref} title={PORTFOLIO_DATA.contact.phone}>
                <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{PORTFOLIO_DATA.contact.phone}</span>
              </a>
            </Button>
            <ThemeToggle />
          </div>

          <div className="flex items-center gap-1 lg:hidden">
            <ThemeToggle />
            <Button
              type="button"
              variant="ghost"
              size="icon"
              aria-label={mobileMenuOpen ? "Close mobile navigation menu" : "Open mobile navigation menu"}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation-menu"
              className="lg:hidden rounded-full w-10 h-10 hover:bg-secondary/80 hover:text-foreground transition-colors"
              onClick={() => setMobileMenuOpen((open) => !open)}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
            </Button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.button
              type="button"
              aria-label="Close mobile navigation menu"
              className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={closeMobileMenu}
            />

            <motion.nav
              id="mobile-navigation-menu"
              aria-label="Mobile navigation"
              className="fixed left-4 right-4 top-24 z-50 overflow-hidden rounded-lg border border-border/60 bg-background/95 p-3 shadow-2xl shadow-slate-900/10 dark:shadow-black/30 backdrop-blur-xl lg:hidden"
              initial={{ opacity: 0, y: -16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -16, scale: 0.98 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
            >
              <div className="grid gap-1.5">
                {NAV_LINKS.map((link) => (
                  <NextLink
                    key={link.name}
                    href={link.href}
                    className="rounded-md px-4 py-3 text-sm font-semibold tracking-wide text-muted-foreground transition-colors hover:bg-secondary/80 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60"
                    onClick={closeMobileMenu}
                  >
                    {link.name}
                  </NextLink>
                ))}
              </div>
              <div className="mt-2 grid gap-1.5 rounded-md bg-secondary/40 p-1">
                <a
                  href={`mailto:${PORTFOLIO_DATA.contact.email}`}
                  onClick={closeMobileMenu}
                  className="flex min-h-11 min-w-0 items-center gap-3 rounded-md px-3 py-2 text-sm text-foreground transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60"
                >
                  <Mail className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  <span className="break-all">{PORTFOLIO_DATA.contact.email}</span>
                </a>
                <a
                  href={PORTFOLIO_DATA.contact.phoneHref}
                  onClick={closeMobileMenu}
                  className="flex min-h-11 items-center gap-3 rounded-md px-3 py-2 text-sm text-foreground transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60"
                >
                  <Phone className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  {PORTFOLIO_DATA.contact.phone}
                </a>
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
