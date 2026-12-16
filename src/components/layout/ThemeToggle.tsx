"use client";

import { useSyncExternalStore } from "react";
import { flushSync } from "react-dom";
import { Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";

const THEME_KEY = "portfolio-theme";
const THEME_EVENT = "portfolio-theme-change";
let activeTransition: ViewTransition | null = null;
let requestedDark: boolean | null = null;
let themeRevision = 0;

function cancelTransition() {
  // Skipping a view transition still runs its update callback; invalidate it too.
  themeRevision += 1;
  activeTransition?.skipTransition();
  activeTransition = null;
  requestedDark = null;
  delete document.documentElement.dataset.themeTransition;
}

function toggleTheme() {
  const nextDark = !(requestedDark ?? isDarkTheme());
  cancelTransition();
  const revision = themeRevision;
  const applyTheme = () => {
    if (revision !== themeRevision) return;
    setTheme(nextDark);
  };

  if (
    !document.startViewTransition ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
    document.hidden
  ) {
    applyTheme();
    return;
  }

  requestedDark = nextDark;
  document.documentElement.dataset.themeTransition = "curtain";
  try {
    const transition = document.startViewTransition(() => flushSync(applyTheme));
    activeTransition = transition;
    // A cancelled animation rejects ready even when its DOM update succeeds.
    void transition.ready.catch(() => {});
    void transition.finished.catch(() => {}).finally(() => {
      if (activeTransition !== transition) return;
      activeTransition = null;
      requestedDark = null;
      delete document.documentElement.dataset.themeTransition;
    });
  } catch {
    cancelTransition();
    setTheme(nextDark);
  }
}

function setTheme(nextDark: boolean) {
  document.documentElement.classList.toggle("dark", nextDark);
  try {
    localStorage.setItem(THEME_KEY, nextDark ? "dark" : "light");
  } catch {
    // Persistent storage is optional.
  }
  window.dispatchEvent(new Event(THEME_EVENT));
}

function isDarkTheme() {
  return document.documentElement.classList.contains("dark");
}

function getServerTheme() {
  return false;
}

function subscribe(onChange: () => void) {
  const onStorage = (event: StorageEvent) => {
    if (event.key === THEME_KEY || event.key === null) {
      cancelTransition();
      document.documentElement.classList.toggle("dark", event.newValue === "dark");
      onChange();
    }
  };

  window.addEventListener(THEME_EVENT, onChange);
  window.addEventListener("storage", onStorage);
  return () => {
    window.removeEventListener(THEME_EVENT, onChange);
    window.removeEventListener("storage", onStorage);
  };
}

export default function ThemeToggle() {
  const isDark = useSyncExternalStore(subscribe, isDarkTheme, getServerTheme);
  const label = isDark ? "Switch to light mode" : "Switch to dark mode";

  return (
    <Button
      type="button"
      variant="ghost"
      size="icon"
      aria-label={label}
      title={label}
      onClick={toggleTheme}
      className="h-10 w-10 rounded-full text-muted-foreground hover:bg-secondary/80 hover:text-foreground"
    >
      {isDark ? <Sun className="size-5" aria-hidden="true" /> : <Moon className="size-5" aria-hidden="true" />}
    </Button>
  );
}
