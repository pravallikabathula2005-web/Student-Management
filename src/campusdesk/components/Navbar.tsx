import type { ReactElement } from "react";
import type { PageId } from "../types";
import { Menu, Search, X } from "lucide-react";

const PAGE_META: Record<PageId | "details", { title: string; eyebrow: string }> = {
  dashboard: { title: "Overview", eyebrow: "YOUR CAMPUS AT A GLANCE" },
  students: { title: "Students", eyebrow: "STUDENT DIRECTORY" },
  details: { title: "Student profile", eyebrow: "STUDENT DIRECTORY" },
  courses: { title: "Courses", eyebrow: "ACADEMIC CATALOG" },
};

interface NavbarProps {
  page: PageId | "details";
  searchQuery: string;
  setSearchQuery: (value: string) => void;
  onSearchSubmit: () => void;
  onMenuClick: () => void;
}

export default function Navbar({
  page,
  searchQuery,
  setSearchQuery,
  onSearchSubmit,
  onMenuClick,
}: NavbarProps): ReactElement {
  const meta = PAGE_META[page];
  const today = new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date());

  return (
    <header className="topbar">
      <div className="topbar-heading">
        <button
          className="icon-button menu-toggle"
          type="button"
          aria-label="Open navigation"
          onClick={onMenuClick}
        >
          <Menu size={21} />
        </button>
        <div>
          <span className="eyebrow">{meta.eyebrow}</span>
          <h1>{meta.title}</h1>
        </div>
      </div>

      <div className="topbar-actions">
        <form
          className="global-search"
          role="search"
          onSubmit={(event) => {
            event.preventDefault();
            onSearchSubmit();
          }}
        >
          <Search size={17} />
          <input
            type="search"
            value={searchQuery}
            onChange={(event) => {
              setSearchQuery(event.target.value);
            }}
            placeholder="Search students..."
            aria-label="Search students by name, ID, email, or phone"
          />
          {searchQuery && (
            <button
              className="search-clear"
              type="button"
              aria-label="Clear student search"
              onClick={() => {
                setSearchQuery("");
              }}
            >
              <X size={15} />
            </button>
          )}
          <kbd>↵</kbd>
        </form>
        <div className="topbar-date">
          <span className="date-dot" />
          {today}
        </div>
        <div className="profile-chip" aria-label="Signed in as campus administrator">
          <span className="profile-avatar">CA</span>
          <span className="profile-name">Campus Admin</span>
        </div>
      </div>
    </header>
  );
}
