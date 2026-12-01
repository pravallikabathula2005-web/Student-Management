import type { ReactElement } from "react";
import type { Student } from "../types";
import { Eye, Pencil, Trash2 } from "lucide-react";

interface StudentTableProps {
  students: Array<Student>;
  onOpenStudent: (student: Student) => void;
  onEditStudent: (student: Student) => void;
  onDeleteStudent: (student: Student) => void;
}

export default function StudentTable({
  students,
  onOpenStudent,
  onEditStudent,
  onDeleteStudent,
}: StudentTableProps): ReactElement {
  if (students.length === 0) {
    return (
      <div className="empty-state">
        <span className="empty-icon">
          <Eye size={21} />
        </span>
        <h3>No students found</h3>
        <p>Try adjusting your search or filters, or add a student to the directory.</p>
      </div>
    );
  }

  return (
    <div className="table-scroll">
      <table className="data-table">
        <thead>
          <tr>
            <th>Student Name</th>
            <th>Email</th>
            <th>Student ID</th>
            <th>Phone number</th>
            <th>Course</th>
            <th>Department</th>
            <th>Year</th>
            <th>Status</th>
            <th className="actions-heading">Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student) => (
            <tr
              key={student.id}
              className="student-row"
              tabIndex={0}
              onClick={() => {
                onOpenStudent(student);
              }}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  onOpenStudent(student);
                }
              }}
            >
              <td>
                <button
                  className="student-identity"
                  type="button"
                  onClick={(event) => {
                    event.stopPropagation();
                    onOpenStudent(student);
                  }}
                >
                  <span className="student-avatar">
                    {student.name
                      .split(/\s+/u)
                      .slice(0, 2)
                      .map((part) => part[0])
                      .join("")
                      .toUpperCase()}
                  </span>
                  <span className="student-identity-copy">
                    <strong>{student.name}</strong>
                  </span>
                </button>
              </td>
              <td className="muted-cell email-cell">{student.email}</td>
              <td>
                <span className="id-code">{student.id}</span>
              </td>
              <td className="muted-cell">{student.phone}</td>
              <td>
                <span className="course-cell">{student.course}</span>
              </td>
              <td className="muted-cell">{student.department}</td>
              <td>
                <span className="year-chip">{student.year}</span>
              </td>
              <td>
                <span className={`status-pill status-pill--${student.status.toLowerCase()}`}>
                  <span />
                  {student.status}
                </span>
              </td>
              <td>
                <div className="row-actions">
                  <button
                    className="table-action"
                    type="button"
                    aria-label={`View ${student.name}`}
                    title="View profile"
                    onClick={(event) => {
                      event.stopPropagation();
                      onOpenStudent(student);
                    }}
                  >
                    <Eye size={16} />
                  </button>
                  <button
                    className="table-action"
                    type="button"
                    aria-label={`Edit ${student.name}`}
                    title="Edit student"
                    onClick={(event) => {
                      event.stopPropagation();
                      onEditStudent(student);
                    }}
                  >
                    <Pencil size={15} />
                  </button>
                  <button
                    className="table-action table-action--danger"
                    type="button"
                    aria-label={`Delete ${student.name}`}
                    title="Delete student"
                    onClick={(event) => {
                      event.stopPropagation();
                      onDeleteStudent(student);
                    }}
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
