import { Bookmark, Compass, Home, Menu, UserRound } from "lucide-react";
import type { PropsWithChildren } from "react";
import { Link, NavLink } from "react-router-dom";
import { currentEdition } from "../content/data";

const navItems = [
  { to: "/", label: "Home", icon: Home, end: true },
  { to: "/topics", label: "Topics", icon: Compass },
  { to: "/saved", label: "Saved", icon: Bookmark },
  { to: "/profile", label: "You", icon: UserRound },
];

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Link className="wordmark" to="/" aria-label="MoodBoard home">
          MoodBoard<small>Editorial Folio</small>
        </Link>
        <p className="site-header__edition">
          Edition {currentEdition.editionNumber.toString().padStart(2, "0")} · {currentEdition.date}
        </p>
        <details className="site-header__menu site-header__action">
          <summary className="icon-button" aria-label="Open edition menu">
            <Menu aria-hidden="true" size={20} strokeWidth={1.8} />
          </summary>
          <nav aria-label="Edition menu">
            <Link to="/topics">Browse topics</Link>
            <Link to="/saved">Saved stories</Link>
            <Link to="/about-sources">About sources</Link>
          </nav>
        </details>
      </div>
    </header>
  );
}

export function BottomNav() {
  return (
    <nav className="bottom-nav" aria-label="Primary navigation">
      <div className="bottom-nav__inner">
        {navItems.map(({ to, label, icon: Icon, end }) => (
          <NavLink key={to} to={to} end={end ?? false}>
            <Icon aria-hidden="true" size={20} strokeWidth={1.8} />
            <span>{label}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  );
}

type AppShellProps = PropsWithChildren<{ hideBottomNav?: boolean; hideHeader?: boolean }>;

export function AppShell({ children, hideBottomNav = false, hideHeader = false }: AppShellProps) {
  return (
    <div className="app-shell">
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      {!hideHeader && <SiteHeader />}
      {children}
      {!hideBottomNav && <BottomNav />}
    </div>
  );
}
