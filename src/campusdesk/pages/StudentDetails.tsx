import type { ReactElement } from "react";
import type { Student } from "../types";
import {
  ArrowLeft,
  BookOpenCheck,
  CalendarDays,
  Mail,
  MapPin,
  Pencil,
  Phone,
  ShieldCheck,
  UserRound,
} from "lucide-react";

function formatDate(value: string): string {
  if (value === "") {
    return "—";
  }
  const date = new Date(`${value}T00:00:00`);
  return Number.isNaN(date.getTime())
    ? value
    : new Intl.DateTimeFormat("en-US", { month: "long", day: "numeric", year: "numeric" }).format(
        date,
      );
}

function initials(name: string): string {
  return name
    .split(/\s+/u)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

interface StudentDetailsProps {
  student: Student;
  onBack: () => void;
  onEdit: (student: Student) => void;
}

export default function StudentDetails({
  student,
  onBack,
  onEdit,
}: StudentDetailsProps): ReactElement {
  const details = [
    { label: "Student ID", value: student.id, icon: ShieldCheck, code: true },
    { label: "Email address", value: student.email, icon: Mail },
    { label: "Phone number", value: student.phone, icon: Phone },
    { label: "Gender", value: student.gender, icon: UserRound },
    { label: "Date of birth", value: formatDate(student.dob), icon: CalendarDays },
    { label: "Course", value: student.course, icon: BookOpenCheck },
    { label: "Department", value: student.department, icon: BookOpenCheck },
    { label: "Year of study", value: student.year, icon: CalendarDays },
    { label: "Admission date", value: formatDate(student.admissionDate), icon: CalendarDays },
    { label: "Student status", value: student.status, icon: ShieldCheck, status: true },
    { label: "Address", value: student.address, icon: MapPin, wide: true },
  ];

  return (
    <div className="page-content details-page">
      <button className="back-link" type="button" onClick={onBack}>
        <ArrowLeft size={16} /> Back to students
      </button>
      <section className="profile-hero surface-card">
        <div className="profile-hero-main">
          <span className="profile-large-avatar">{initials(student.name)}</span>
          <div className="profile-hero-copy">
            <span className="eyebrow">STUDENT PROFILE</span>
            <h2>{student.name}</h2>
            <p>
              {student.course} <span className="profile-dot-separator">·</span> {student.year}
            </p>
            <span className={`status-pill status-pill--${student.status.toLowerCase()}`}>
              <span />
              {student.status} student
            </span>
          </div>
        </div>
        <button
          className="button button--primary"
          type="button"
          onClick={() => {
            onEdit(student);
          }}
        >
          <Pencil size={16} /> Edit profile
        </button>
        <span className="profile-hero-decoration" aria-hidden="true" />
      </section>

      <section className="surface-card profile-details-card">
        <div className="card-heading">
          <div>
            <span className="eyebrow">RECORD DETAILS</span>
            <h2>Student information</h2>
          </div>
          <span className="profile-card-mark">
            <UserRound size={17} />
          </span>
        </div>
        <div className="profile-details-grid">
          {details.map(({ label, value, icon: Icon, code, status, wide }) => (
            <div
              className={`detail-field ${wide === true ? "detail-field--wide" : ""}`}
              key={label}
            >
              <span className="detail-icon">
                <Icon size={16} />
              </span>
              <div className="detail-copy">
                <small>{label}</small>
                {status === true ? (
                  <span className={`status-pill status-pill--${value.toLowerCase()}`}>
                    <span />
                    {value}
                  </span>
                ) : (
                  <strong className={code === true ? "id-code" : ""}>{value || "—"}</strong>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
