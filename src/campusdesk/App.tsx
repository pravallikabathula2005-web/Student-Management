import type { Course, PageId, Student, Toast } from "./types";
import { useEffect, useMemo, useState } from "react";
import type { ReactElement } from "react";
import { AlertCircle, CheckCircle2, X } from "lucide-react";
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import StudentForm from "./components/StudentForm";
import Dashboard from "./pages/Dashboard";
import Students from "./pages/Students";
import StudentDetails from "./pages/StudentDetails";
import Courses from "./pages/Courses";
import { readCourses, readStudents, writeCourses, writeStudents } from "./utils/storage";
import { SAMPLE_COURSES, SAMPLE_STUDENTS } from "./data/sampleData";

export default function App(): ReactElement {
  const [students, setStudents] = useState(() => readStudents(SAMPLE_STUDENTS));
  const [courses, setCourses] = useState(() => readCourses(SAMPLE_COURSES));
  const [activePage, setActivePage] = useState<PageId>("dashboard");
  const [selectedStudentId, setSelectedStudentId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [studentFormOpen, setStudentFormOpen] = useState(false);
  const [editingStudent, setEditingStudent] = useState<Student | null>(null);
  const [toast, setToast] = useState<Toast | null>(null);

  useEffect(() => {
    if (!writeStudents(students)) {
      showToast("Your changes could not be saved in this browser.", "error");
    }
  }, [students]);

  useEffect(() => {
    if (!writeCourses(courses)) {
      showToast("Course changes could not be saved in this browser.", "error");
    }
  }, [courses]);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setToast(null);
    }, 3600);
    return () => {
      window.clearTimeout(timer);
    };
  }, [toast]);

  const stats = useMemo(
    () => ({
      total: students.length,
      active: students.filter((student) => student.status === "Active").length,
      inactive: students.filter((student) => student.status === "Inactive").length,
      courses: courses.length,
    }),
    [students, courses],
  );

  const nextStudentId = useMemo(() => {
    const currentYear = new Date().getFullYear();
    const prefix = `STU-${currentYear}-`;
    const largest = students.reduce((max, student) => {
      if (!student.id.startsWith(prefix)) {
        return max;
      }
      const suffix = Number(student.id.slice(prefix.length));
      return Number.isFinite(suffix) ? Math.max(max, suffix) : max;
    }, 0);
    return `${prefix}${String(largest + 1).padStart(4, "0")}`;
  }, [students]);

  const selectedStudent = students.find((student) => student.id === selectedStudentId) ?? null;
  const navPage = selectedStudent ? "details" : activePage;

  function showToast(message: string, type: Toast["type"] = "success"): void {
    setToast({ id: Date.now(), message, type });
  }

  function navigate(page: PageId): void {
    setActivePage(page);
    setSelectedStudentId(null);
    setSidebarOpen(false);
  }

  function openStudent(student: Student): void {
    setSelectedStudentId(student.id);
    setActivePage("students");
    setSidebarOpen(false);
  }

  function addStudent(): void {
    setEditingStudent(null);
    setStudentFormOpen(true);
    setSelectedStudentId(null);
    setActivePage("students");
  }

  function editStudent(student: Student): void {
    setEditingStudent(student);
    setStudentFormOpen(true);
    setSelectedStudentId(null);
    setActivePage("students");
  }

  function saveStudent(student: Student): void {
    const duplicate = students.some(
      (current) =>
        current.id !== student.id && current.email.toLowerCase() === student.email.toLowerCase(),
    );
    if (duplicate) {
      showToast("A student with this email address already exists.", "error");
      return;
    }
    const editing = students.some((current) => current.id === student.id);
    setStudents((current) =>
      editing
        ? current.map((item) => (item.id === student.id ? student : item))
        : [student, ...current],
    );
    setStudentFormOpen(false);
    setEditingStudent(null);
    setSelectedStudentId(null);
    showToast(editing ? "Student details updated." : "Student added to the directory.");
  }

  function deleteStudent(student: Student): void {
    if (
      !window.confirm(
        `Delete the student record for ${student.name} (${student.id})? This action cannot be undone.`,
      )
    ) {
      return;
    }
    setStudents((current) => current.filter((item) => item.id !== student.id));
    if (selectedStudentId === student.id) {
      setSelectedStudentId(null);
    }
    showToast(`${student.name} was removed from the directory.`);
  }

  function saveCourse(course: Course): void {
    const previous = courses.find((item) => item.id === course.id);
    if (previous) {
      setCourses((current) => current.map((item) => (item.id === course.id ? course : item)));
      if (previous.name !== course.name || previous.department !== course.department) {
        setStudents((current) =>
          current.map((student) =>
            student.course === previous.name
              ? {
                  ...student,
                  course: course.name,
                  department:
                    student.department === previous.department
                      ? course.department
                      : student.department,
                }
              : student,
          ),
        );
      }
      showToast("Course details updated.");
    } else {
      setCourses((current) => [...current, course]);
      showToast("Course added to the catalog.");
    }
  }

  function deleteCourse(course: Course): void {
    setCourses((current) => current.filter((item) => item.id !== course.id));
    setStudents((current) =>
      current.map((student) =>
        student.course === course.name ? { ...student, course: "Unassigned" } : student,
      ),
    );
    showToast(`${course.name} was removed from the catalog.`);
  }

  function isStudentEmailTaken(email: string, ignoreId?: string): boolean {
    const normalized = email.trim().toLowerCase();
    return students.some(
      (student) => student.id !== ignoreId && student.email.toLowerCase() === normalized,
    );
  }

  return (
    <div className="app-shell">
      <Sidebar
        activePage={selectedStudent ? "students" : activePage}
        onNavigate={navigate}
        isOpen={sidebarOpen}
        onClose={() => {
          setSidebarOpen(false);
        }}
      />
      <main className="main-shell">
        <Navbar
          page={navPage}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          onSearchSubmit={() => {
            setActivePage("students");
            setSelectedStudentId(null);
          }}
          onMenuClick={() => {
            setSidebarOpen(true);
          }}
        />
        <div className="page-scroll-area">
          {selectedStudent ? (
            <StudentDetails
              student={selectedStudent}
              onBack={() => {
                setSelectedStudentId(null);
              }}
              onEdit={editStudent}
            />
          ) : activePage === "students" ? (
            <Students
              students={students}
              courses={courses}
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
              onAddStudent={addStudent}
              onOpenStudent={openStudent}
              onEditStudent={editStudent}
              onDeleteStudent={deleteStudent}
            />
          ) : activePage === "courses" ? (
            <Courses
              courses={courses}
              students={students}
              onSaveCourse={saveCourse}
              onDeleteCourse={deleteCourse}
            />
          ) : (
            <Dashboard
              stats={stats}
              students={students}
              courses={courses}
              onNavigate={navigate}
              onAddStudent={addStudent}
              onOpenStudent={openStudent}
            />
          )}
        </div>
      </main>

      {studentFormOpen && (
        <StudentForm
          key={editingStudent?.id ?? "new-student"}
          student={editingStudent}
          nextStudentId={nextStudentId}
          courses={courses}
          onClose={() => {
            setStudentFormOpen(false);
            setEditingStudent(null);
          }}
          onSave={saveStudent}
          isEmailTaken={isStudentEmailTaken}
        />
      )}

      {toast && (
        <div
          className={`toast toast--${toast.type}`}
          role={toast.type === "error" ? "alert" : "status"}
          key={toast.id}
        >
          {toast.type === "error" ? <AlertCircle size={18} /> : <CheckCircle2 size={18} />}
          <span>{toast.message}</span>
          <button
            className="toast-close"
            type="button"
            aria-label="Dismiss notification"
            onClick={() => {
              setToast(null);
            }}
          >
            <X size={16} />
          </button>
        </div>
      )}
    </div>
  );
}
