import type { Course, Student } from "../types";
import { useMemo, useState } from "react";
import type { ReactElement } from "react";
import { BookOpenCheck, Pencil, Plus, Trash2, UsersRound } from "lucide-react";
import CourseForm from "../components/CourseForm";

type CourseWithCount = Course & { enrolled: number };

interface CoursesProps {
  courses: Array<Course>;
  students: Array<Student>;
  onSaveCourse: (course: Course) => void;
  onDeleteCourse: (course: Course) => void;
}

export default function Courses({
  courses,
  students,
  onSaveCourse,
  onDeleteCourse,
}: CoursesProps): ReactElement {
  const [formOpen, setFormOpen] = useState(false);
  const [editingCourse, setEditingCourse] = useState<Course | null>(null);
  const coursesWithCounts = useMemo(
    () =>
      courses
        .map((course) => ({
          ...course,
          enrolled: students.filter((student) => student.course === course.name).length,
        }))
        .toSorted((a, b) => a.name.localeCompare(b.name)),
    [courses, students],
  );

  function addCourse(): void {
    setEditingCourse(null);
    setFormOpen(true);
  }

  function editCourse(course: Course): void {
    setEditingCourse(course);
    setFormOpen(true);
  }

  function saveCourse(course: Course): void {
    onSaveCourse(course);
    setFormOpen(false);
    setEditingCourse(null);
  }

  function removeCourse(course: CourseWithCount): void {
    const consequence = course.enrolled
      ? ` ${course.enrolled} enrolled ${course.enrolled === 1 ? "student will" : "students will"} be moved to Unassigned.`
      : "";
    if (
      window.confirm(
        `Delete ${course.name} (${course.code})?${consequence} This action cannot be undone.`,
      )
    ) {
      onDeleteCourse(course);
    }
  }

  function isDuplicate(field: "name" | "code", value: string, ignoreId?: string): boolean {
    const normalized = value.toLowerCase();
    return courses.some((item) => item.id !== ignoreId && item[field].toLowerCase() === normalized);
  }

  const totalEnrollment = students.length;
  const assigned = students.filter((student) => student.course !== "Unassigned").length;

  return (
    <div className="page-content courses-page">
      <div className="page-intro-row">
        <div className="page-intro-copy">
          <span className="eyebrow">ACADEMIC CATALOG</span>
          <h2>Courses & programs</h2>
          <p>Keep programs, departments and enrollment details up to date.</p>
        </div>
        <button className="button button--primary" type="button" onClick={addCourse}>
          <Plus size={17} /> Add course
        </button>
      </div>

      <div className="course-summary-grid">
        <article className="surface-card course-summary-card">
          <span className="course-summary-icon course-summary-icon--purple">
            <BookOpenCheck size={20} />
          </span>
          <div>
            <small>Academic programs</small>
            <strong>{courses.length}</strong>
          </div>
          <span className="course-summary-note">Listed in catalog</span>
        </article>
        <article className="surface-card course-summary-card">
          <span className="course-summary-icon course-summary-icon--blue">
            <UsersRound size={20} />
          </span>
          <div>
            <small>Assigned students</small>
            <strong>{assigned}</strong>
          </div>
          <span className="course-summary-note">Of {totalEnrollment} total students</span>
        </article>
      </div>

      <section className="surface-card course-catalog-card">
        <div className="card-heading">
          <div>
            <span className="eyebrow">PROGRAM DIRECTORY</span>
            <h2>
              Course catalog <span className="record-count">{courses.length}</span>
            </h2>
          </div>
          <span className="catalog-note">Enrollment counts update automatically</span>
        </div>
        {coursesWithCounts.length > 0 ? (
          <div className="course-grid">
            {coursesWithCounts.map((course, index) => (
              <article className="course-tile" key={course.id}>
                <div className={`course-tile-mark course-tile-mark--${index % 5}`}>
                  <BookOpenCheck size={19} />
                </div>
                <div className="course-tile-topline">
                  <span className="course-code">{course.code}</span>
                  <span className="course-tile-actions">
                    <button
                      className="table-action"
                      type="button"
                      title={`Edit ${course.name}`}
                      aria-label={`Edit ${course.name}`}
                      onClick={() => {
                        editCourse(course);
                      }}
                    >
                      <Pencil size={15} />
                    </button>
                    <button
                      className="table-action table-action--danger"
                      type="button"
                      title={`Delete ${course.name}`}
                      aria-label={`Delete ${course.name}`}
                      onClick={() => {
                        removeCourse(course);
                      }}
                    >
                      <Trash2 size={15} />
                    </button>
                  </span>
                </div>
                <h3>{course.name}</h3>
                <p className="course-department">{course.department}</p>
                <div className="course-tile-divider" />
                <div className="course-enrollment">
                  <span>
                    <UsersRound size={15} /> Enrollment
                  </span>
                  <strong>
                    {course.enrolled}{" "}
                    <small>{course.enrolled === 1 ? "student" : "students"}</small>
                  </strong>
                </div>
                <div className="course-enrollment-track">
                  <span
                    className={`program-fill program-fill--${index % 5}`}
                    style={{
                      width: `${totalEnrollment ? Math.max(7, (course.enrolled / totalEnrollment) * 100) : 0}%`,
                    }}
                  />
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <span className="empty-icon">
              <BookOpenCheck size={21} />
            </span>
            <h3>Your catalog is ready for its first course</h3>
            <p>Add a course to start organizing programs and student enrollment.</p>
            <button className="button button--primary" type="button" onClick={addCourse}>
              <Plus size={16} /> Add course
            </button>
          </div>
        )}
      </section>

      {formOpen && (
        <CourseForm
          course={editingCourse}
          onClose={() => {
            setFormOpen(false);
            setEditingCourse(null);
          }}
          onSave={saveCourse}
          isDuplicate={isDuplicate}
        />
      )}
    </div>
  );
}
