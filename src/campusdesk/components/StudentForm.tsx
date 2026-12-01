import type { Course, Student } from "../types";
import { useState } from "react";
import type { ChangeEvent, SyntheticEvent, ReactElement } from "react";
import { UserRoundPlus, X } from "lucide-react";

const EMPTY_FIELDS: Array<keyof Student> = [
  "name",
  "email",
  "phone",
  "gender",
  "dob",
  "course",
  "department",
  "year",
  "address",
  "admissionDate",
  "status",
];
const TODAY = new Date().toISOString().slice(0, 10);

function createInitialForm(
  student: Student | null,
  nextStudentId: string,
  courses: Array<Course>,
): Student {
  if (student !== null) {
    return { ...student };
  }
  return {
    id: nextStudentId,
    name: "",
    email: "",
    phone: "",
    gender: "",
    dob: "",
    course: courses[0]?.name ?? "Unassigned",
    department: courses[0]?.department ?? "",
    year: "Year 1",
    address: "",
    admissionDate: TODAY,
    status: "Active",
  };
}

type StudentErrors = Partial<Record<keyof Student, string>>;

interface StudentFormProps {
  student: Student | null;
  nextStudentId: string;
  courses: Array<Course>;
  onClose: () => void;
  onSave: (student: Student) => void;
  isEmailTaken: (email: string, ignoreId?: string) => boolean;
}

export default function StudentForm({
  student,
  nextStudentId,
  courses,
  onClose,
  onSave,
  isEmailTaken,
}: StudentFormProps): ReactElement {
  const isEditing = student !== null;
  const [form, setForm] = useState(() => createInitialForm(student, nextStudentId, courses));
  const [errors, setErrors] = useState<StudentErrors>({});

  function updateField(
    event: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ): void {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: "" }));
  }

  function validate(): boolean {
    const nextErrors: StudentErrors = {};
    EMPTY_FIELDS.forEach((field) => {
      if (!form[field].trim()) {
        nextErrors[field] = "This field is required.";
      }
    });
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/u.test(form.email.trim())) {
      nextErrors.email = "Enter a valid email address.";
    } else if (form.email && isEmailTaken(form.email.trim(), student?.id)) {
      nextErrors.email = "A student with this email address already exists.";
    }
    const phoneDigits = form.phone.replaceAll(/\D/gu, "");
    if (
      form.phone &&
      (!/^[+\d\s().-]+$/u.test(form.phone) || phoneDigits.length < 7 || phoneDigits.length > 15)
    ) {
      nextErrors.phone = "Enter a valid phone number (7–15 digits).";
    }
    if (form.dob && form.dob > TODAY) {
      nextErrors.dob = "Date of birth cannot be in the future.";
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  function submit(event: SyntheticEvent<HTMLFormElement>): void {
    event.preventDefault();
    if (!validate()) {
      return;
    }
    onSave({
      ...form,
      id: student?.id ?? nextStudentId,
      name: form.name.trim(),
      email: form.email.trim().toLowerCase(),
      phone: form.phone.trim(),
      department: form.department.trim(),
      address: form.address.trim(),
    });
  }

  function fieldClass(name: keyof Student): string {
    return `form-control ${(errors[name] ?? "") === "" ? "" : "form-control--error"}`;
  }

  return (
    <div
      className="modal-backdrop"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <section
        className="modal-card student-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="student-form-title"
      >
        <div className="modal-header">
          <div className="modal-title-icon">
            <UserRoundPlus size={20} />
          </div>
          <div className="modal-heading-copy">
            <span className="eyebrow">{isEditing ? "UPDATE RECORD" : "NEW RECORD"}</span>
            <h2 id="student-form-title">{isEditing ? "Edit student" : "Add a student"}</h2>
            <p>
              {isEditing
                ? "Update this student’s campus information."
                : "Add a new student to the campus directory."}
            </p>
          </div>
          <button
            className="icon-button modal-close"
            type="button"
            aria-label="Close form"
            onClick={onClose}
          >
            <X size={19} />
          </button>
        </div>

        <form className="student-form" onSubmit={submit} noValidate>
          <div className="form-section-label">
            <span>01</span> Personal information
          </div>
          <div className="form-grid">
            <div className="form-field form-field--full">
              <label htmlFor="student-name">
                Full name <em>*</em>
              </label>
              <input
                id="student-name"
                className={fieldClass("name")}
                name="name"
                value={form.name}
                onChange={updateField}
                placeholder="e.g. Jordan Taylor"
                autoFocus
              />
              {(errors.name ?? "") !== "" && <small className="field-error">{errors.name}</small>}
            </div>
            <div className="form-field">
              <label htmlFor="student-email">
                Email address <em>*</em>
              </label>
              <input
                id="student-email"
                className={fieldClass("email")}
                name="email"
                type="email"
                value={form.email}
                onChange={updateField}
                placeholder="student@campus.edu"
              />
              {(errors.email ?? "") !== "" && <small className="field-error">{errors.email}</small>}
            </div>
            <div className="form-field">
              <label htmlFor="student-phone">
                Phone number <em>*</em>
              </label>
              <input
                id="student-phone"
                className={fieldClass("phone")}
                name="phone"
                type="tel"
                value={form.phone}
                onChange={updateField}
                placeholder="+1 (555) 000-0000"
              />
              {(errors.phone ?? "") !== "" && <small className="field-error">{errors.phone}</small>}
            </div>
            <div className="form-field">
              <label htmlFor="student-gender">
                Gender <em>*</em>
              </label>
              <select
                id="student-gender"
                className={fieldClass("gender")}
                name="gender"
                value={form.gender}
                onChange={updateField}
              >
                <option value="">Select gender</option>
                <option>Female</option>
                <option>Male</option>
                <option>Non-binary</option>
                <option>Prefer not to say</option>
              </select>
              {(errors.gender ?? "") !== "" && (
                <small className="field-error">{errors.gender}</small>
              )}
            </div>
            <div className="form-field">
              <label htmlFor="student-dob">
                Date of birth <em>*</em>
              </label>
              <input
                id="student-dob"
                className={fieldClass("dob")}
                name="dob"
                type="date"
                max={TODAY}
                value={form.dob}
                onChange={updateField}
              />
              {(errors.dob ?? "") !== "" && <small className="field-error">{errors.dob}</small>}
            </div>
            <div className="form-field form-field--full">
              <label htmlFor="student-address">
                Address <em>*</em>
              </label>
              <textarea
                id="student-address"
                className={`${fieldClass("address")} form-textarea`}
                name="address"
                rows={2}
                value={form.address}
                onChange={updateField}
                placeholder="Street, city, state"
              />
              {(errors.address ?? "") !== "" && (
                <small className="field-error">{errors.address}</small>
              )}
            </div>
          </div>

          <div className="form-section-label form-section-label--spaced">
            <span>02</span> Academic information
          </div>
          <div className="form-grid">
            <div className="form-field form-field--full">
              <label htmlFor="student-id">Student ID</label>
              <input
                id="student-id"
                className="form-control form-control--locked"
                value={form.id}
                readOnly
                aria-readonly="true"
              />
              <small className="field-hint">Automatically assigned by CampusDesk</small>
            </div>
            <div className="form-field">
              <label htmlFor="student-course">
                Course <em>*</em>
              </label>
              <select
                id="student-course"
                className={fieldClass("course")}
                name="course"
                value={form.course}
                onChange={(event) => {
                  const selectedCourse = courses.find(
                    (course) => course.name === event.target.value,
                  );
                  setForm((current) => ({
                    ...current,
                    course: event.target.value,
                    department: selectedCourse?.department ?? current.department,
                  }));
                  setErrors((current) => ({ ...current, course: "" }));
                }}
              >
                <option value="Unassigned">Unassigned</option>
                {courses.map((course) => (
                  <option key={course.id} value={course.name}>
                    {course.name}
                  </option>
                ))}
              </select>
              {(errors.course ?? "") !== "" && (
                <small className="field-error">{errors.course}</small>
              )}
            </div>
            <div className="form-field">
              <label htmlFor="student-department">
                Department <em>*</em>
              </label>
              <input
                id="student-department"
                className={fieldClass("department")}
                name="department"
                value={form.department}
                onChange={updateField}
                placeholder="e.g. Engineering"
              />
              {(errors.department ?? "") !== "" && (
                <small className="field-error">{errors.department}</small>
              )}
            </div>
            <div className="form-field">
              <label htmlFor="student-year">
                Year of study <em>*</em>
              </label>
              <select
                id="student-year"
                className={fieldClass("year")}
                name="year"
                value={form.year}
                onChange={updateField}
              >
                <option value="">Select academic year</option>
                <option>Year 1</option>
                <option>Year 2</option>
                <option>Year 3</option>
                <option>Year 4</option>
                <option>Year 5</option>
              </select>
              {(errors.year ?? "") !== "" && <small className="field-error">{errors.year}</small>}
            </div>
            <div className="form-field">
              <label htmlFor="student-admission">
                Admission date <em>*</em>
              </label>
              <input
                id="student-admission"
                className={fieldClass("admissionDate")}
                name="admissionDate"
                type="date"
                value={form.admissionDate}
                onChange={updateField}
              />
              {(errors.admissionDate ?? "") !== "" && (
                <small className="field-error">{errors.admissionDate}</small>
              )}
            </div>
            <div className="form-field form-field--full">
              <label htmlFor="student-status">
                Student status <em>*</em>
              </label>
              <select
                id="student-status"
                className={fieldClass("status")}
                name="status"
                value={form.status}
                onChange={updateField}
              >
                <option>Active</option>
                <option>Inactive</option>
              </select>
              {(errors.status ?? "") !== "" && (
                <small className="field-error">{errors.status}</small>
              )}
            </div>
          </div>

          <div className="modal-actions">
            <button className="button button--quiet" type="button" onClick={onClose}>
              Cancel
            </button>
            <button className="button button--primary" type="submit">
              {isEditing ? "Save changes" : "Save student"}
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}
