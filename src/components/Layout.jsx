import { useEffect, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { ABOUT_COPY } from "../data/profile.js";
import { smoothScrollTo } from "../utils/scroll.js";
import { Arrow, GitHub, Mail, MapPin, Moon, Sun } from "./Icons.jsx";

const navigation = [
  ["/", "Home"],
  ["/projects", "Work"],
  ["/experience", "Experience"],
  ["/about", "About"],
];

export default function Layout() {
  const { pathname, hash } = useLocation();
  const [scrollProgress, setScrollProgress] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const [dark, setDark] = useState(() => {
    try {
      const saved = localStorage.getItem("theme-mode");
      if (saved === "dark") return true;
      if (saved === "light") return false;
    } catch {
      // Storage may be unavailable; fall back to system color scheme.
    }
    return (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-color-scheme: dark)").matches
    );
  });

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? "dark" : "light";
  }, [dark]);

  useEffect(() => {
    function updateScroll() {
      const y = window.scrollY;
      setScrolled(y > 12);
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      if (maxScroll <= 0) {
        setScrollProgress(0);
        return;
      }
      setScrollProgress(Math.min(1, Math.max(0, y / maxScroll)));
    }

    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("resize", updateScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("resize", updateScroll);
    };
  }, [pathname]);

  function toggleTheme() {
    const next = !dark;
    setDark(next);
    try {
      localStorage.setItem("theme-mode", next ? "dark" : "light");
    } catch {
      // Theme state still applies in memory when persistent storage is unavailable.
    }
  }

  useEffect(() => {
    if (hash === "#contact" || hash === "#work" || hash === "#founder" || hash === "#main-content") {
      const id = hash.slice(1);
      const frame = requestAnimationFrame(() => smoothScrollTo(id));
      return () => cancelAnimationFrame(frame);
    }
    window.scrollTo(0, 0);
    return undefined;
  }, [pathname, hash]);

  function handleContactClick(event) {
    if (pathname === "/") {
      event.preventDefault();
      smoothScrollTo("contact");
    }
  }

  return (
    <>
      <a
        className="skip-link"
        href="#main-content"
        onClick={(event) => {
          event.preventDefault();
          smoothScrollTo("main-content", 76);
        }}
      >
        Skip to content
      </a>
      <header className="site-header" data-scrolled={scrolled ? "true" : "false"}>
        <div
          className="scroll-progress"
          aria-hidden="true"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
        <div className="wrap header-inner">
          <Link to="/" className="wordmark">
            <span className="monogram" aria-hidden="true">
              JP
            </span>
            <span>Jignesh Prajapati</span>
          </Link>
          <nav aria-label="Main navigation">
            {navigation.map(([to, name]) => (
              <NavLink key={to} end={to === "/"} to={to}>
                {name}
              </NavLink>
            ))}
          </nav>
          <div className="header-actions">
            <button
              type="button"
              className="theme-toggle"
              onClick={toggleTheme}
              aria-label={dark ? "Use light theme" : "Use dark theme"}
              title={dark ? "Use light theme" : "Use dark theme"}
            >
              {dark ? <Sun /> : <Moon />}
            </button>
            <Link
              className="header-contact"
              to="/#contact"
              onClick={handleContactClick}
            >
              <Mail size={15} />
              <span>Contact</span>
              <Arrow size={14} />
            </Link>
          </div>
        </div>
      </header>
      <main id="main-content" tabIndex={-1}>
        <Outlet />
      </main>
      <footer className="site-footer">
        <div className="wrap footer-inner">
          <span>© {new Date().getFullYear()} Jignesh Prajapati</span>
          <span className="footer-location">
            <MapPin size={14} />
            <span>Anand, Gujarat, India</span>
          </span>
          <div className="footer-links">
            <a
              href="https://github.com/Jignesh5049"
              target="_blank"
              rel="noopener noreferrer"
            >
              <GitHub size={14} />
              <span>GitHub</span>
            </a>
            <a href={`mailto:${ABOUT_COPY.email}`}>
              <Mail size={14} />
              <span>Email</span>
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
