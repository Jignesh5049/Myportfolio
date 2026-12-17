import { Arrow } from "./Editorial.jsx";
import { useEffect, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { ABOUT_COPY } from "../data/profile.js";

const navigation = [
  ["/", "Home"], ["/projects", "Work"], ["/experience", "Experience"], ["/about", "About"],
];

export default function Layout() {
  const { pathname, hash } = useLocation();
  const [dark, setDark] = useState(() => {
    try {
      const saved = localStorage.getItem("theme-mode");
      return saved === "dark";
    } catch {
      return false;
    }
  });

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? "dark" : "light";
    try {
      localStorage.setItem("theme-mode", dark ? "dark" : "light");
    } catch {
      // The current theme still works when persistent storage is unavailable.
    }
  }, [dark]);

  useEffect(() => {
    if (hash === "#contact" || hash === "#work" || hash === "#demo" || hash === "#main-content") {
      const target = document.getElementById(hash.slice(1));
      target?.scrollIntoView();
      if (hash === "#demo") target?.focus({ preventScroll: true });
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <header className="site-header">
        <div className="wrap header-inner">
          <Link to="/" className="wordmark"><span className="monogram" aria-hidden="true">JP.</span><span>Jignesh Prajapati</span></Link>
          <nav aria-label="Main navigation">
            {navigation.map(([to, name]) => <NavLink key={to} end={to === "/"} to={to}>{name}</NavLink>)}
          </nav>
          <div className="header-actions">
            <button type="button" className="theme-toggle" onClick={() => setDark(!dark)} aria-label={dark ? "Use light theme" : "Use dark theme"} title={dark ? "Use light theme" : "Use dark theme"}>
              {dark
                ? <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4m0-14.2-1.4 1.4M6.3 17.7l-1.4 1.4"/></svg>
                : <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M20.5 15.2A8.6 8.6 0 0 1 8.8 3.5a8.7 8.7 0 1 0 11.7 11.7Z"/></svg>}
            </button>
            <Link className="header-contact" to="/#contact">Contact <Arrow /></Link>
          </div>
        </div>
      </header>
      <main id="main-content" tabIndex={-1}><Outlet /></main>
      <footer className="site-footer"><div className="wrap footer-inner">
        <span>© {new Date().getFullYear()} Jignesh Prajapati</span>
        <span>Anand, Gujarat, India</span>
        <div><a href="https://github.com/Jignesh5049">GitHub <Arrow /></a><a href={`mailto:${ABOUT_COPY.email}`}>Email <Arrow /></a></div>
      </div></footer>
    </>
  );
}
