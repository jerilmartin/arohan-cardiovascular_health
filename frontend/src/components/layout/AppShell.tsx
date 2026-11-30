"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useMemo, useState, type ReactNode } from "react";

const navigation = [
  { href: "/dashboard", label: "Overview" },
  { href: "/patient", label: "Documents" },
  { href: "/reports", label: "Reports" },
  { href: "/simulation", label: "Scenarios" },
];

const pageTitles: Record<string, string> = {
  "/": "Overview",
  "/dashboard": "Overview",
  "/patient": "Documents",
  "/reports": "Reports",
  "/simulation": "Scenarios",
};

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const title = pageTitles[pathname] ?? "Overview";
  const searchResults = useMemo(
    () => navigation.filter((item) => item.label.toLowerCase().includes(query.trim().toLowerCase())),
    [query],
  );

  return (
    <div className="app-shell">
      <header className="site-header">
        <Link className="brand" href="/dashboard" aria-label="Arohan home">
          <span className="brand-mark" aria-hidden="true"><i /><i /><i /></span>
          <span className="brand-name">AROHAN<span>.</span></span>
        </Link>

        <button className="mobile-menu-button" type="button" aria-label="Toggle navigation" aria-expanded={mobileOpen} onClick={() => setMobileOpen((open) => !open)}>
          <span /><span />
        </button>

        <nav className={`primary-nav${mobileOpen ? " mobile-open" : ""}`} aria-label="Main navigation">
          {navigation.map((item) => {
            const active = pathname === item.href || (item.href === "/dashboard" && pathname === "/");
            return <Link className={`nav-link${active ? " active" : ""}`} href={item.href} key={item.href} aria-current={active ? "page" : undefined} onClick={() => setMobileOpen(false)}>{item.label}</Link>;
          })}
        </nav>

        <div className="header-actions">
          <div className={`search-wrap${searchOpen ? " search-open" : ""}`}>
            {searchOpen && <div className="search-popover">
              <label htmlFor="workspace-search">Find a workspace</label>
              <input id="workspace-search" autoFocus value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search pages…" />
              <div className="search-results">{searchResults.length ? searchResults.map((item) => <Link key={item.href} href={item.href} onClick={() => { setSearchOpen(false); setQuery(""); }}>{item.label}<span>↗</span></Link>) : <p>No matching pages</p>}</div>
            </div>}
            <button className="search-button" type="button" aria-label={searchOpen ? "Close search" : "Search pages"} aria-expanded={searchOpen} onClick={() => { setSearchOpen((open) => !open); setQuery(""); }}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.7"/><path d="m16 16 4.2 4.2"/></svg>
            </button>
          </div>
          <Link href="/patient" className="header-cta">Upload a report <span>↗</span></Link>
        </div>
      </header>

      <div className="mobile-page-label">{title}<span>Workspace</span></div>
      <main className="page-content" key={pathname}>{children}</main>
      <footer className="app-footer"><span>AROHAN<span className="footer-period">.</span> <i>Cardiovascular intelligence</i></span><span>For educational use · Not a diagnosis or treatment recommendation</span></footer>
    </div>
  );
}
