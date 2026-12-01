"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { ProgressBarLink } from "@/components/progress-bar";
import ThemeToggle from "@/components/site/theme-toggle";
import type { NavigationLink } from "@/types/nav-bar";

interface HeaderProps {
  name: string;
  navigationLinks: NavigationLink[];
}

function Header({ name, navigationLinks }: HeaderProps) {
  const currentPath = usePathname();
  const isHome = currentPath === "/";
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [currentPath]);

  const isActive = (path: string) =>
    path === "/"
      ? currentPath === "/"
      : currentPath === path || currentPath.startsWith(`${path}/`);

  return (
    <header className={`site-header${isHome ? " over" : ""}`}>
      <div className="shell bar">
        <ProgressBarLink href="/" className="logo">
          {name}
        </ProgressBarLink>
        <button
          type="button"
          className="menu-btn"
          aria-expanded={open}
          aria-controls="nav"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? "Close" : "Menu"}
        </button>
        <nav className={`nav${open ? " open" : ""}`} id="nav" aria-label="Main">
          {navigationLinks.map((link) => (
            <ProgressBarLink
              key={link.path}
              href={link.path}
              aria-current={isActive(link.path) ? "page" : undefined}
            >
              {link.label}
            </ProgressBarLink>
          ))}
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}

export default Header;
