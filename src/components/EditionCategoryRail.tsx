import { Link } from "react-router-dom";
import "../styles/reference-v2-1.css";

export type EditionCategory = "for-you" | "campus" | "campus-v2";

const editionCategoryLinks: Array<{
  id: EditionCategory | "tech" | "world" | "culture" | "business";
  label: string;
  to: string;
}> = [
  { id: "for-you", label: "For You", to: "/" },
  { id: "campus", label: "Campus", to: "/campus" },
  { id: "campus-v2", label: "Campus V2", to: "/campus-v2" },
  { id: "tech", label: "Tech", to: "/topics" },
  { id: "world", label: "World", to: "/topics" },
  { id: "culture", label: "Culture", to: "/topics" },
  { id: "business", label: "Business", to: "/topics" },
];

export function EditionCategoryRail({ current }: { current: EditionCategory }) {
  return (
    <nav className="v21-category-rail" aria-label="Edition categories">
      {editionCategoryLinks.map(({ id, label, to }) => (
        <Link key={id} to={to} aria-current={id === current ? "page" : undefined}>
          {label}
        </Link>
      ))}
    </nav>
  );
}
