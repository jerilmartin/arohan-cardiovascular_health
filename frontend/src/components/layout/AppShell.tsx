"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

const navigation = [
  { href: "/dashboard", label: "Overview", icon: "◫" },
  { href: "/patient", label: "Patients & documents", icon: "♧" },
  { href: "/reports", label: "Reports", icon: "▤" },
  { href: "/simulation", label: "Simulation", icon: "♡" },
];

const pageTitles: Record<string, string> = {
  "/": "Workspace",
  "/dashboard": "Clinical overview",
  "/patient": "Patients & documents",
  "/reports": "Reports",
  "/simulation": "Simulation",
};

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const title = pageTitles[pathname] ?? "Workspace";

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <Link className="brand" href="/dashboard" aria-label="Arohan overview">
          <span className="brand-mark">A</span>
          <span className="brand-name">arohan<span>.</span></span>
        </Link>

        <div className="workspace-switcher">
          <span className="workspace-avatar">CV</span>
          <span className="workspace-copy"><strong>Cardio workspace</strong><small>Sprint 1 prototype</small></span>
          <span className="workspace-chevron">⌄</span>
        </div>

        <p className="nav-caption">WORKSPACE</p>
        <nav className="primary-nav" aria-label="Main navigation">
          {navigation.map((item) => {
            const active = pathname === item.href || (item.href === "/dashboard" && pathname === "/");
            return (
              <Link className={`nav-link${active ? " active" : ""}`} href={item.href} key={item.href} aria-current={active ? "page" : undefined}>
                <span className="nav-icon" aria-hidden="true">{item.icon}</span>
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="sidebar-bottom">
          <div className="privacy-note"><span className="privacy-dot" />Prototype mode<br /><small>Use synthetic data for demos</small></div>
          <div className="user-profile"><span className="user-avatar">M</span><span><strong>Project member</strong><small>Development workspace</small></span><span className="more-icon">···</span></div>
        </div>
      </aside>

      <div className="main-column">
        <header className="topbar">
          <div className="breadcrumb"><span>AROHAN</span><i>/</i><strong>{title}</strong></div>
          <div className="topbar-actions"><span className="environment-badge"><span />Local demo</span><button className="help-button" type="button" aria-label="Help">?</button></div>
        </header>
        <main className="page-content">{children}</main>
        <footer className="app-footer"><span>Arohan · Sprint 1 prototype</span><span>Decision support demo · Not for diagnosis or treatment</span></footer>
      </div>
    </div>
  );
}
