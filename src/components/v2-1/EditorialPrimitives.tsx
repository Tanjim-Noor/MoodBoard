import { Bell, Bookmark, Grid2X2, Home, UserRound } from "lucide-react";
import type { CSSProperties, PropsWithChildren, ReactNode } from "react";
import { Link, NavLink } from "react-router-dom";
import { updatePreferences, usePreferences } from "../../lib/preferences";

export function EditorialRule({ className = "" }: { className?: string }) {
  return <span className={`v21-rule ${className}`.trim()} aria-hidden="true" />;
}

export function BlueEditorialStroke({ className = "" }: { className?: string }) {
  return <span className={`v21-blue-stroke ${className}`.trim()} aria-hidden="true" />;
}

export function GridFragment({ className = "" }: { className?: string }) {
  return <span className={`v21-grid-fragment ${className}`.trim()} aria-hidden="true" />;
}

export function TapeMark({ className = "" }: { className?: string }) {
  return <span className={`v21-tape ${className}`.trim()} aria-hidden="true" />;
}

export function PaperSurface({
  children,
  className = "",
  style,
}: PropsWithChildren<{ className?: string; style?: CSSProperties }>) {
  return (
    <div className={`v21-paper ${className}`.trim()} style={style}>
      {children}
    </div>
  );
}

export function CategoryLabel({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return <span className={`v21-category ${className}`.trim()}>{children}</span>;
}

export function StoryNumber({ children }: { children: ReactNode }) {
  return (
    <span className="v21-story-number" aria-hidden="true">
      {children}
    </span>
  );
}

export function FolioMetadata({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={`v21-folio-meta ${className}`.trim()}>{children}</div>;
}

export function BookmarkButton({
  storyId,
  className = "",
}: {
  storyId: string;
  className?: string;
}) {
  const { savedStoryIds } = usePreferences();
  const saved = savedStoryIds.includes(storyId);

  const toggle = () => {
    updatePreferences((current) => ({
      ...current,
      savedStoryIds: saved
        ? current.savedStoryIds.filter((id) => id !== storyId)
        : [...current.savedStoryIds, storyId],
    }));
  };

  return (
    <button
      type="button"
      className={`v21-bookmark ${className}`.trim()}
      aria-label={saved ? "Remove story from saved" : "Save story"}
      aria-pressed={saved}
      onClick={toggle}
    >
      <Bookmark
        aria-hidden="true"
        size={19}
        strokeWidth={1.8}
        fill={saved ? "currentColor" : "none"}
      />
    </button>
  );
}

export function ReferenceHeader() {
  return (
    <header className="v21-site-header">
      <div className="v21-site-header__inner">
        <Link
          to="/reference/v2-1"
          className="v21-wordmark"
          aria-label="MoodBoard V2.1 reference home"
        >
          MoodBoard <span aria-hidden="true">◆</span>
        </Link>
        <div className="v21-site-header__actions">
          <Link to="/about-sources" className="v21-icon-link" aria-label="Open source notes">
            <Bell aria-hidden="true" size={20} strokeWidth={1.8} />
          </Link>
          <Link to="/profile" className="v21-profile-link" aria-label="Open profile">
            <UserRound aria-hidden="true" size={19} strokeWidth={1.8} />
          </Link>
        </div>
      </div>
    </header>
  );
}

const referenceNav = [
  { to: "/reference/v2-1", label: "Home", icon: Home, end: true },
  { to: "/topics", label: "Topics", icon: Grid2X2 },
  { to: "/saved", label: "Saved", icon: Bookmark },
  { to: "/profile", label: "Profile", icon: UserRound },
];

export function ReferenceBottomNav() {
  return (
    <nav className="v21-bottom-nav" aria-label="Primary navigation">
      {referenceNav.map(({ to, label, icon: Icon, end }) => (
        <NavLink key={to} to={to} end={end ?? false}>
          <Icon aria-hidden="true" size={20} strokeWidth={1.9} />
          <span>{label}</span>
        </NavLink>
      ))}
    </nav>
  );
}
