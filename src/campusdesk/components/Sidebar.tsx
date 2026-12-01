import type { ReactElement } from "react";
import type { PageId } from "../types";
import { BookOpenCheck, GraduationCap, LayoutDashboard, UsersRound, X } from "lucide-react";
import type { LucideIcon } from "lucide-react";

const LINKS: Array<{ id: PageId; label: string; icon: LucideIcon }> = [
  { id: "dashboard", label: "Overview", icon: LayoutDashboard },
  { id: "students", label: "Students", icon: UsersRound },
  { id: "courses", label: "Courses", icon: BookOpenCheck },
];

interface SidebarProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
  isOpen: boolean;
  onClose: () => void;
}

export default function Sidebar({
  activePage,
  onNavigate,
  isOpen,
  onClose,
}: SidebarProps): ReactElement {
  return (
    <>
      {isOpen && (
        <button className="sidebar-scrim" type="button" aria-label="Close menu" onClick={onClose} />
      )}
      <aside className={`sidebar ${isOpen ? "sidebar--open" : ""}`} aria-label="Main navigation">
        <div className="brand-lockup">
          <span className="brand-mark">
            <GraduationCap size={23} strokeWidth={2.3} />
          </span>
          <span className="brand-copy">
            <strong>
              campus<span>desk</span>
            </strong>
            <small>COLLEGE ADMIN</small>
          </span>
          <button
            className="icon-button sidebar-close"
            type="button"
            aria-label="Close menu"
            onClick={onClose}
          >
            <X size={18} />
          </button>
        </div>

        <p className="nav-label">WORKSPACE</p>
        <nav className="side-nav">
          {LINKS.map(({ id, label, icon: Icon }) => (
            <button
              className={`nav-link ${activePage === id ? "nav-link--active" : ""}`}
              type="button"
              key={id}
              aria-current={activePage === id ? "page" : undefined}
              onClick={() => {
                onNavigate(id);
              }}
            >
              <Icon size={19} strokeWidth={1.9} />
              <span>{label}</span>
              {id === "students" && <span className="nav-count">Records</span>}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-help-card">
            <div className="help-orbit">
              <GraduationCap size={18} />
            </div>
            <strong>Campus, in sync.</strong>
            <p>Your student records are ready when you are.</p>
          </div>
          <div className="sidebar-footer">
            <span className="sidebar-footer-dot" />
            <span>Local workspace</span>
            <span className="sidebar-footer-version">v1.0</span>
          </div>
        </div>
      </aside>
    </>
  );
}
