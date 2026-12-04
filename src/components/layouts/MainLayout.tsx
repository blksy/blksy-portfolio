import type { ReactNode } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";

interface MainLayoutProps {
  children: ReactNode;
}

function MainLayout({ children }: MainLayoutProps) {
  return (
    <div className="flex min-h-screen flex-col bg-surface text-foreground">
      <a
        href="#main-content"
        className="
           sr-only focus:not-sr-only
           focus:fixed focus:left-4 focus:top-4
           focus:z-100
           focus:rounded-md focus:bg-surface
           focus:px-4 focus:py-3
           focus:font-mono focus:text-secondary
        "
      >
        Skip to main content
      </a>
      <Navbar />

      <main id="main-content" className="flex-1">
        {children}
      </main>

      <Footer />
    </div>
  );
}

export default MainLayout;
