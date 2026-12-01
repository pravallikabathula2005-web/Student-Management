import type { ReactElement } from "react";
import type { Course, PageId, Stats, Student } from "../types";
import { ArrowRight, BookOpenCheck, Plus, Sparkles, UsersRound } from "lucide-react";
import DashboardCards from "../components/DashboardCards";

function initials(name: string): string {
  return name
    .split(/\s+/u)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

interface DashboardProps {
  stats: Stats;
  students: Array<Student>;
  courses: Array<Course>;
  onNavigate: (page: PageId) => void;
  onAddStudent: () => void;
  onOpenStudent: (student: Student) => void;
}

export default function Dashboard({
  stats,
  students,
  courses,
  onNavigate,
  onAddStudent,
  onOpenStudent,
}: DashboardProps): ReactElement {
  const latest = [...students]
    .toSorted((a, b) => (b.admissionDate || "").localeCompare(a.admissionDate || ""))
    .slice(0, 5);
  const courseCounts = courses.map((course) => ({
    ...course,
    count: students.filter((student) => student.course === course.name).length,
  }));
  const maxCount = Math.max(...courseCounts.map((course) => course.count), 1);
  const activeRatio = stats.total ? Math.round((stats.active / stats.total) * 100) : 0;

  return (
    <div className="page-content dashboard-page">
      <section className="welcome-banner">
        <div className="welcome-copy">
          <span className="welcome-kicker">
            <Sparkles size={14} /> A BETTER VIEW OF CAMPUS
          </span>
          <h2>
            Your campus,
            <br />
            <span>in good hands.</span>
          </h2>
          <p>Student records and academic programs, all in one considered place.</p>
          <div className="welcome-actions">
            <button className="button button--banner" type="button" onClick={onAddStudent}>
              <Plus size={17} /> Add student
            </button>
            <button
              className="banner-text-button"
              type="button"
              onClick={() => {
                onNavigate("students");
              }}
            >
              Open directory <ArrowRight size={15} />
            </button>
          </div>
        </div>
        <div className="welcome-art" aria-hidden="true">
          <div className="welcome-orbit welcome-orbit--outer" />
          <div className="welcome-orbit welcome-orbit--inner" />
          <div className="welcome-stat-float welcome-stat-float--top">
            <span className="float-icon">
              <UsersRound size={16} />
            </span>
            <span>
              <strong>{stats.total}</strong>
              <small>students</small>
            </span>
          </div>
          <div className="welcome-cap">
            <BookOpenCheck size={53} strokeWidth={1.35} />
          </div>
          <div className="welcome-stat-float welcome-stat-float--bottom">
            <span className="float-dot" />
            <span>
              <strong>{activeRatio}%</strong>
              <small>active enrollment</small>
            </span>
          </div>
          <span className="welcome-orbit-dot welcome-orbit-dot--one" />
          <span className="welcome-orbit-dot welcome-orbit-dot--two" />
        </div>
        <span className="banner-decoration banner-decoration--one" aria-hidden="true" />
        <span className="banner-decoration banner-decoration--two" aria-hidden="true" />
      </section>

      <div className="section-heading stats-section-heading">
        <div>
          <span className="eyebrow">THE BIG PICTURE</span>
          <h2>Campus snapshot</h2>
        </div>
        <span className="updated-label">
          <span /> Live overview
        </span>
      </div>
      <DashboardCards stats={stats} />

      <div className="overview-lower">
        <section className="surface-card recent-card">
          <div className="card-heading">
            <div>
              <span className="eyebrow">DIRECTORY</span>
              <h2>Student records</h2>
            </div>
            <button
              className="text-link"
              type="button"
              onClick={() => {
                onNavigate("students");
              }}
            >
              View directory <ArrowRight size={15} />
            </button>
          </div>
          {latest.length > 0 ? (
            <div className="recent-list">
              {latest.map((student, index) => (
                <button
                  className="recent-row"
                  type="button"
                  key={student.id}
                  onClick={() => {
                    onOpenStudent(student);
                  }}
                >
                  <span className={`student-avatar student-avatar--tone-${index % 5}`}>
                    {initials(student.name)}
                  </span>
                  <span className="recent-student-copy">
                    <strong>{student.name}</strong>
                    <small>{student.course}</small>
                  </span>
                  <span className={`status-pill status-pill--${student.status.toLowerCase()}`}>
                    <span />
                    {student.status}
                  </span>
                  <ArrowRight className="recent-arrow" size={15} />
                </button>
              ))}
            </div>
          ) : (
            <div className="empty-state empty-state--compact">
              <h3>No students yet</h3>
              <p>Add a student to see directory activity here.</p>
            </div>
          )}
        </section>

        <section className="surface-card programs-card">
          <div className="card-heading">
            <div>
              <span className="eyebrow">ACADEMICS</span>
              <h2>Program enrollment</h2>
            </div>
            <span className="round-heading-icon">
              <BookOpenCheck size={17} />
            </span>
          </div>
          {courseCounts.length > 0 ? (
            <div className="program-list">
              {courseCounts.map((course, index) => (
                <div className="program-row" key={course.id}>
                  <div className="program-meta">
                    <span className={`program-color program-color--${index % 5}`} />
                    <span>{course.name}</span>
                    <strong>{course.count}</strong>
                  </div>
                  <div className="program-track">
                    <span
                      className={`program-fill program-fill--${index % 5}`}
                      style={{ width: `${(course.count / maxCount) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="empty-state empty-state--compact">
              <h3>No courses yet</h3>
              <p>Add programs to your academic catalog.</p>
            </div>
          )}
          <button
            className="programs-footer"
            type="button"
            onClick={() => {
              onNavigate("courses");
            }}
          >
            <span>
              {courses.length} {courses.length === 1 ? "course" : "courses"} in catalog
            </span>
            <ArrowRight size={15} />
          </button>
        </section>
      </div>
    </div>
  );
}
