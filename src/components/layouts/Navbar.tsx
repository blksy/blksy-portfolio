import { Mail } from "lucide-react";

import Container from "./Container";
import { navigationItems } from "../../../data/navigation";

function Navbar() {
  const mainNavigation = navigationItems.filter(
    (item) => item.href !== "#contact",
  );

  return (
    <header className="sticky top-0 z-50 border-b border-primary/20 bg-surface/85 backdrop-blur-xl">
      <Container className="flex h-20 items-center justify-between gap-8">
        {/* Branding */}
        <a
          href="#home"
          aria-label="BLKSY — Home"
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
          {mainNavigation.map(({ label, href, icon: Icon }) => (
            <a
              key={href}
              href={href}
              className="group relative flex items-center gap-2 font-mono text-sm uppercase tracking-wider text-muted transition-colors duration-200 hover:text-primary focus-visible:text-primary"
            >
              <Icon size={15} aria-hidden="true" />

              {label}

              <span
                aria-hidden="true"
                className="absolute -bottom-2 left-0 h-px w-0 bg-primary transition-all duration-300 group-hover:w-full group-focus-visible:w-full motion-reduce:transition-none"
              />
            </a>
          ))}
        </nav>

        {/* Contact CTA */}
        <a
          href="#contact"
          className="gaming-button gaming-button--primary hidden items-center gap-2 px-5 py-3 font-mono text-xs uppercase tracking-wider lg:inline-flex"
        >
          <Mail size={16} aria-hidden="true" />
          Contact
        </a>
      </Container>
    </header>
  );
}

export default Navbar;
