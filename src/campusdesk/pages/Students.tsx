import type { Course, Student } from "../types";
import { useEffect, useMemo, useState } from "react";
import type { ReactElement } from "react";
import { Download, Plus, UsersRound } from "lucide-react";
import SearchFilter from "../components/SearchFilter";
import type { Filters } from "../components/SearchFilter";
import StudentTable from "../components/StudentTable";
import { exportStudentsToCsv } from "../utils/csv";

const PAGE_SIZE = 8;
const DEFAULT_FILTERS: Filters = { course: "", department: "", year: "", status: "" };

interface StudentsProps {
  students: Array<Student>;
  courses: Array<Course>;
  searchQuery: string;
  setSearchQuery: (value: string) => void;
  onAddStudent: () => void;
  onOpenStudent: (student: Student) => void;
  onEditStudent: (student: Student) => void;
  onDeleteStudent: (student: Student) => void;
}

export default function Students({
  students,
  courses,
  searchQuery,
  setSearchQuery,
  onAddStudent,
  onOpenStudent,
  onEditStudent,
  onDeleteStudent,
}: StudentsProps): ReactElement {
  const [filters, setFilters] = useState(DEFAULT_FILTERS);
  const [page, setPage] = useState(1);

  const departments = useMemo(
    () =>
      [
        ...new Set(
          [
            ...students.map((student) => student.department),
            ...courses.map((course) => course.department),
          ].filter(Boolean),
        ),
      ].toSorted(),
    [students, courses],
  );
  const years = useMemo(
    () =>
      [
        ...new Set(
          [
            ...students.map((student) => student.year),
            "Year 1",
            "Year 2",
            "Year 3",
            "Year 4",
            "Year 5",
          ].filter(Boolean),
        ),
      ].toSorted((a, b) => Number(a.replaceAll(/\D/gu, "")) - Number(b.replaceAll(/\D/gu, ""))),
    [students],
  );
  const filteredStudents = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const phoneDigits = query.replaceAll(/\D/gu, "");
    return students
      .filter((student) => {
        const searchable = [student.name, student.id, student.email, student.phone].some((value) =>
          value.toLowerCase().includes(query),
        );
        const matchesPhoneDigits =
          phoneDigits.length > 0 && student.phone.replaceAll(/\D/gu, "").includes(phoneDigits);
        const matchesSearch = !query || searchable || matchesPhoneDigits;
        return (
          matchesSearch &&
          (!filters.course || student.course === filters.course) &&
          (!filters.department || student.department === filters.department) &&
          (!filters.year || student.year === filters.year) &&
          (!filters.status || student.status === filters.status)
        );
      })
      .toSorted((a, b) => a.name.localeCompare(b.name));
  }, [students, searchQuery, filters]);

  const totalPages = Math.max(1, Math.ceil(filteredStudents.length / PAGE_SIZE));
  const visibleStudents = useMemo(
    () => filteredStudents.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE),
    [filteredStudents, page],
  );

  useEffect(() => {
    setPage(1);
  }, [searchQuery, filters]);
  useEffect(() => {
    setPage((current) => Math.min(current, totalPages));
  }, [totalPages]);

  const start = filteredStudents.length > 0 ? (page - 1) * PAGE_SIZE + 1 : 0;
  const end = Math.min(page * PAGE_SIZE, filteredStudents.length);

  function resetFilters(): void {
    setSearchQuery("");
    setFilters(DEFAULT_FILTERS);
    setPage(1);
  }

  return (
    <div className="page-content students-page">
      <div className="page-intro-row">
        <div className="page-intro-copy">
          <span className="eyebrow">PEOPLE MAKE THE CAMPUS</span>
          <h2>Student directory</h2>
          <p>Manage student details, academic information and enrollment status.</p>
        </div>
        <button className="button button--primary" type="button" onClick={onAddStudent}>
          <Plus size={17} /> Add student
        </button>
      </div>

      <section className="directory-overview surface-card">
        <div className="directory-icon">
          <UsersRound size={20} />
        </div>
        <div className="directory-count">
          <strong>{students.length}</strong>
          <span>Total records</span>
        </div>
        <span className="directory-divider" />
        <div className="directory-summary">
          <span className="directory-dot directory-dot--active" />
          {students.filter((student) => student.status === "Active").length} active
        </div>
        <div className="directory-summary">
          <span className="directory-dot directory-dot--inactive" />
          {students.filter((student) => student.status === "Inactive").length} inactive
        </div>
        <div className="directory-right-note">A thoughtful record for every student.</div>
      </section>

      <section className="surface-card directory-card">
        <div className="card-heading directory-card-heading">
          <div>
            <span className="eyebrow">ALL STUDENTS</span>
            <h2>
              Directory records <span className="record-count">{filteredStudents.length}</span>
            </h2>
          </div>
          <button
            className="button button--outline"
            type="button"
            onClick={() => {
              exportStudentsToCsv(filteredStudents);
            }}
            disabled={filteredStudents.length === 0}
          >
            <Download size={16} /> Export CSV
          </button>
        </div>
        <SearchFilter
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          filters={filters}
          setFilters={setFilters}
          courses={courses}
          departments={departments}
          years={years}
          onReset={resetFilters}
        />
        <StudentTable
          students={visibleStudents}
          onOpenStudent={onOpenStudent}
          onEditStudent={onEditStudent}
          onDeleteStudent={onDeleteStudent}
        />
        <div className="table-footer">
          <span>
            Showing{" "}
            <strong>
              {start}–{end}
            </strong>{" "}
            of <strong>{filteredStudents.length}</strong> students
          </span>
          <div className="pagination" aria-label="Student directory pages">
            <button
              className="page-button page-button--arrow"
              type="button"
              aria-label="Previous page"
              onClick={() => {
                setPage((current) => Math.max(1, current - 1));
              }}
              disabled={page <= 1}
            >
              ‹
            </button>
            {Array.from({ length: totalPages }, (_, index) => index + 1).map((pageNumber) => (
              <button
                className={`page-button ${pageNumber === page ? "page-button--active" : ""}`}
                type="button"
                key={pageNumber}
                aria-current={pageNumber === page ? "page" : undefined}
                onClick={() => {
                  setPage(pageNumber);
                }}
              >
                {pageNumber}
              </button>
            ))}
            <button
              className="page-button page-button--arrow"
              type="button"
              aria-label="Next page"
              onClick={() => {
                setPage((current) => Math.min(totalPages, current + 1));
              }}
              disabled={page >= totalPages}
            >
              ›
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
