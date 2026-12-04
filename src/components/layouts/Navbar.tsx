import { useEffect, useRef, useState } from "react";
import { ChevronRight, Mail, Menu, X } from "lucide-react";
import GamingLink from "../../../src/components/ui/GamingLink";
import useActiveSection from "../../../hooks/useActiveSection";
import Container from "./Container";
import { navigationItems, sectionIds } from "../../../data/navigation";
import { cn } from "../../utils/cn";

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const activeSection = useActiveSection(sectionIds);

  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const mainNavigation = navigationItems.filter(
    (item) => item.href !== "#contact",
  );

  function closeMenu() {
    setIsMenuOpen(false);
  }

  function toggleMenu() {
    setIsMenuOpen((previous) => !previous);
  }

  // Close the mobile menu when Escape is pressed
  useEffect(() => {
    if (!isMenuOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isMenuOpen]);

  // Close the mobile menu when switching to desktop
  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 1024px)");

    function handleBreakpointChange(event: MediaQueryListEvent) {
      if (event.matches) {
        setIsMenuOpen(false);
      }
    }

    mediaQuery.addEventListener("change", handleBreakpointChange);

    return () => {
      mediaQuery.removeEventListener("change", handleBreakpointChange);
    };
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-primary/20 bg-surface/85 backdrop-blur-xl">
      <Container className="flex h-20 items-center justify-between gap-8">
        {/* Branding */}
        <a
          href="#home"
          aria-label="BLKSY — Home"
          onClick={closeMenu}
          className="group flex shrink-0 flex-col gap-2"
        >
          <span className="font-pixel text-lg text-primary transition-colors group-hover:text-secondary">
            BLKSY
            <span className="text-secondary">_</span>
          </span>

          <span className="flex items-center gap-2 font-mono text-[10px] tracking-widest text-muted">
            <span
              aria-hidden="true"
              className="size-1.5 rounded-full bg-green-400 motion-safe:animate-pulse"
            />
            SYSTEM ONLINE
          </span>
        </a>

        {/* Desktop navigation */}
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-6 lg:flex"
        >
          {mainNavigation.map(({ label, href, icon: Icon }) => {
            const isActive = activeSection === href.slice(1);

            return (
              <a
                key={href}
                href={href}
                aria-current={isActive ? "location" : undefined}
                className={cn(
                  "group relative flex items-center gap-2",
                  "font-mono text-sm uppercase tracking-wider",
                  "transition-colors duration-200",
                  "hover:text-primary focus-visible:text-primary",
                  isActive ? "text-primary" : "text-muted",
                )}
              >
                <Icon size={15} aria-hidden="true" />

                {label}

                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute -bottom-2 left-0 h-px bg-primary",
                    "transition-all duration-300",
                    "group-hover:w-full group-focus-visible:w-full",
                    "motion-reduce:transition-none",
                    isActive ? "w-full" : "w-0",
                  )}
                />
              </a>
            );
          })}
        </nav>

        {/* Desktop Contact CTA */}
        <GamingLink
          href="#contact"
          variant="primary"
          size="md"
          className="hidden font-mono text-xs uppercase tracking-wider lg:inline-flex"
        >
          <Mail size={16} aria-hidden="true" />
          Contact
        </GamingLink>

        {/* Mobile menu toggle */}
        <button
          ref={menuButtonRef}
          type="button"
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
          onClick={toggleMenu}
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md border border-primary/50 bg-primary/10 text-primary transition-colors duration-200 hover:border-primary hover:bg-primary/20 lg:hidden"
        >
          {isMenuOpen ? (
            <X size={24} aria-hidden="true" />
          ) : (
            <Menu size={24} aria-hidden="true" />
          )}
        </button>
      </Container>

      {/* Mobile navigation */}
      <nav
        id="mobile-navigation"
        aria-label="Mobile navigation"
        inert={!isMenuOpen}
        className={cn(
          "grid bg-surface lg:hidden",
          "transition-[grid-template-rows,opacity] duration-300 ease-in-out",
          "motion-reduce:transition-none",
          isMenuOpen
            ? "grid-rows-[1fr] opacity-100"
            : "grid-rows-[0fr] opacity-0",
        )}
      >
        <div className="min-h-0 overflow-hidden">
          <Container
            className={cn(
              "flex flex-col gap-2 border-t border-primary/20 py-4",
              "transition-transform duration-300 ease-out",
              "motion-reduce:transition-none",
              isMenuOpen ? "translate-y-0" : "-translate-y-2",
            )}
          >
            {navigationItems.map(({ label, href, icon: Icon }) => (
              <a
                key={href}
                href={href}
                onClick={closeMenu}
                className={cn(
                  "group flex items-center gap-3 rounded-md border border-border px-4 py-3",
                  "font-mono text-sm uppercase tracking-wider text-muted",
                  "transition-colors hover:border-primary/50 hover:bg-primary/10 hover:text-foreground",
                  "focus-visible:outline-2 focus-visible:outline-primary",
                  href === "#contact" &&
                    "mt-2 border-primary/50 bg-primary/10 text-primary",
                )}
              >
                <Icon size={18} aria-hidden="true" className="text-primary" />

                <span>{label}</span>

                <ChevronRight
                  size={16}
                  aria-hidden="true"
                  className="ml-auto transition-transform group-hover:translate-x-1 motion-reduce:transform-none motion-reduce:transition-none"
                />
              </a>
            ))}
          </Container>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
