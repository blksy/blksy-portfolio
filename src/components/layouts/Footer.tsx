import { ArrowUp } from "lucide-react";

import Container from "./Container";
import { navigationItems } from "../../../data/navigation";
import { socialLinks } from "../../../data/socialLinks";

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-primary/20 bg-surface">
      <Container className="py-10 sm:py-12">
        {/* Footer content */}
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {/* Branding */}
          <div className="flex flex-col items-start gap-4">
            <a
              href="#home"
              aria-label="BLKSY — Home"
              className="font-pixel text-lg text-primary"
            >
              BLKSY
              <span className="text-secondary">_</span>
            </a>

            <p className="text-sm leading-relaxed text-muted">
              Developer. Gamer. Problem solver.
            </p>

            <div className="flex items-center gap-2 font-mono text-[10px] tracking-widest text-green-400">
              <span
                aria-hidden="true"
                className="size-1.5 rounded-full bg-green-400 motion-safe:animate-pulse"
              />
              SYSTEM OPERATIONAL
            </div>
          </div>

          {/* Quick links */}
          <nav aria-label="Footer navigation">
            <h2 className="mb-4 font-mono text-xs uppercase tracking-widest text-secondary">
              Quick Links
            </h2>

            <ul className="flex flex-col gap-3">
              {navigationItems.map(({ label, href }) => (
                <li key={href}>
                  <a
                    href={href}
                    className="text-sm text-muted transition-colors hover:text-primary"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Social links */}
          <div>
            <h2 className="mb-4 font-mono text-xs uppercase tracking-widest text-secondary">
              Connect
            </h2>

            <ul className="flex flex-col gap-3">
              {socialLinks.map(({ label, href, icon: Icon, external }) => (
                <li key={href}>
                  <a
                    href={href}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noopener noreferrer" : undefined}
                    className="group inline-flex items-center gap-3 text-sm text-muted transition-colors hover:text-primary"
                  >
                    <Icon
                      size={17}
                      aria-hidden="true"
                      className="text-primary transition-colors group-hover:text-secondary"
                    />

                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 flex flex-col gap-6 border-t border-border pt-6">
          <div className="flex items-center justify-between gap-4">
            <p className="text-xs text-muted">
              &copy; {currentYear} BLKSY. All rights reserved.
            </p>

            <a
              href="#home"
              aria-label="Back to top"
              className="group flex size-10 shrink-0 items-center justify-center rounded-md border border-primary/40 bg-primary/10 text-primary transition-colors hover:border-primary hover:bg-primary/20"
            >
              <ArrowUp
                size={18}
                aria-hidden="true"
                className="transition-transform group-hover:-translate-y-0.5 motion-reduce:transform-none motion-reduce:transition-none"
              />
            </a>
          </div>

          <p className="text-center font-mono text-[10px] uppercase tracking-wider text-muted">
            Built with React
            <span className="mx-2 text-primary">·</span>
            TypeScript
            <span className="mx-2 text-primary">·</span>
            Tailwind CSS
          </p>
        </div>
      </Container>
    </footer>
  );
}

export default Footer;
