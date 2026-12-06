"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { cn } from "@/lib/utils";
import { MoonIcon, SunIcon } from "lucide-react";
import { useTheme } from "next-themes";

const navigationItems = [
  { id: "home", label: "Início", href: "#home" },
  { id: "about", label: "Sobre", href: "#about" },
  { id: "projects", label: "Projetos", href: "#projects" },
  { id: "contact", label: "Contato", href: "#contact" },
] as const;

export type NavBarProps = {
  className?: string;
};

export function NavBar({ className }: NavBarProps) {
  const { resolvedTheme, setTheme } = useTheme();
  const [activeSection, setActiveSection] = useState("home");
  const mounted = useMounted();
  useEffect(() => {
    const sections = navigationItems
      .map((item) => document.getElementById(item.id))
      .filter((section): section is HTMLElement => section !== null);

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              b.intersectionRatio - a.intersectionRatio,
          );

        if (visibleSections.length > 0) {
          setActiveSection(visibleSections[0].target.id);
        }
      },
      {
        rootMargin: "-20% 0px -60% 0px",
        threshold: 0,
      },
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b border-border bg-background px-6 sm:px-8",
        className,
      )}
    >
      <div className="mx-auto flex h-16 w-full max-w-5xl items-center justify-between">
        <a
          href="#home"
          className={cn(
            "font-heading text-base font-semibold tracking-tight text-foreground",
            "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary",
          )}
        >
          Vinny7x<span className="text-primary">.</span>dev
        </a>

        <nav aria-label="Navegação principal">
          <ul className="flex items-center gap-3.5 sm:gap-7">
            {navigationItems.map((item) => {
              const isActive = activeSection === item.id;

              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    aria-current={isActive ? "location" : undefined}
                    onClick={() => setActiveSection(item.id)}
                    className={cn(
                      "group relative block py-2 text-[13px] transition-colors duration-200",
                      "sm:text-sm",
                      isActive
                        ? "text-foreground"
                        : "text-muted-foreground hover:text-foreground",
                    )}
                  >
                    {item.label}

                    <span
                      className={cn(
                        "absolute right-0 bottom-0 left-0 h-0.5 origin-left rounded-full",
                        "bg-primary transition-transform duration-300 ease-out",
                        isActive
                          ? "scale-x-100"
                          : "scale-x-0 group-hover:scale-x-100",
                      )}
                    />
                  </a>
                </li>
              );
            })}

            <li>
              <button
                type="button"
                aria-label={
                  !mounted ? "Carregando tema..." :
                  resolvedTheme === "dark"
                    ? "Ativar tema claro"
                    : "Ativar tema escuro"
                }
                onClick={() =>
                  setTheme(resolvedTheme === "dark" ? "light" : "dark")
                }
                className={cn(
                  "flex cursor-pointer justify-center text-muted-foreground",
                  "transition-colors duration-200 hover:text-foreground",
                  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary",
                )}
              >
                {!mounted ? (
                  <span className="size-4.5" />
                ) : resolvedTheme === "dark" ? (
                  <SunIcon size={18} />
                ) : (
                  <MoonIcon size={18} />
                )}
              </button>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default NavBar;

function useMounted() {
  return useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
}
