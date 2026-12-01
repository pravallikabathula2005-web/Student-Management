import type { Course } from "../types";
import { useState } from "react";
import type { ChangeEvent, SyntheticEvent, ReactElement } from "react";
import { BookOpenCheck, X } from "lucide-react";

type CourseFields = Pick<Course, "name" | "code" | "department">;
type CourseErrors = Partial<Record<keyof CourseFields, string>>;

interface CourseFormProps {
  course: Course | null;
  onClose: () => void;
  onSave: (course: Course) => void;
  isDuplicate: (field: "name" | "code", value: string, ignoreId?: string) => boolean;
}

export default function CourseForm({
  course,
  onClose,
  onSave,
  isDuplicate,
}: CourseFormProps): ReactElement {
  const editing = course !== null;
  const [form, setForm] = useState<CourseFields>(() =>
    course === null
      ? { name: "", code: "", department: "" }
      : { name: course.name, code: course.code, department: course.department },
  );
  const [errors, setErrors] = useState<CourseErrors>({});

  function change(event: ChangeEvent<HTMLInputElement>): void {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: "" }));
  }

  function submit(event: SyntheticEvent<HTMLFormElement>): void {
    event.preventDefault();
    const nextErrors: CourseErrors = {};
    if (!form.name.trim()) {
      nextErrors.name = "Course name is required.";
    }
    if (!form.code.trim()) {
      nextErrors.code = "Course code is required.";
    }
    if (!form.department.trim()) {
      nextErrors.department = "Department is required.";
    }
    if (nextErrors.name === undefined && isDuplicate("name", form.name.trim(), course?.id)) {
      nextErrors.name = "A course with this name already exists.";
    }
    if (nextErrors.code === undefined && isDuplicate("code", form.code.trim(), course?.id)) {
      nextErrors.code = "A course with this code already exists.";
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      return;
    }
    onSave({
      id: course?.id ?? `course-${crypto.randomUUID()}`,
      name: form.name.trim(),
      code: form.code.trim().toUpperCase(),
      department: form.department.trim(),
    });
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
        className="modal-card course-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="course-form-title"
      >
        <div className="modal-header">
          <div className="modal-title-icon modal-title-icon--blue">
            <BookOpenCheck size={20} />
          </div>
          <div className="modal-heading-copy">
            <span className="eyebrow">{editing ? "UPDATE COURSE" : "COURSE CATALOG"}</span>
            <h2 id="course-form-title">{editing ? "Edit course" : "Add a course"}</h2>
            <p>
              {editing
                ? "Keep your academic catalog current."
                : "Create a course for your student directory."}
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
          <div className="form-field">
            <label htmlFor="course-name">
              Course name <em>*</em>
            </label>
            <input
              id="course-name"
              className={`form-control ${(errors.name ?? "") === "" ? "" : "form-control--error"}`}
              name="name"
              value={form.name}
              onChange={change}
              placeholder="e.g. Computer Science"
              autoFocus
            />
            {(errors.name ?? "") !== "" && <small className="field-error">{errors.name}</small>}
          </div>
          <div className="form-grid course-form-grid">
            <div className="form-field">
              <label htmlFor="course-code">
                Course code <em>*</em>
              </label>
              <input
                id="course-code"
                className={`form-control ${(errors.code ?? "") === "" ? "" : "form-control--error"}`}
                name="code"
                value={form.code}
                onChange={change}
                placeholder="e.g. BSC-CS"
              />
              {(errors.code ?? "") !== "" && <small className="field-error">{errors.code}</small>}
            </div>
            <div className="form-field">
              <label htmlFor="course-department">
                Department <em>*</em>
              </label>
              <input
                id="course-department"
                className={`form-control ${(errors.department ?? "") === "" ? "" : "form-control--error"}`}
                name="department"
                value={form.department}
                onChange={change}
                placeholder="e.g. Engineering"
              />
              {(errors.department ?? "") !== "" && (
                <small className="field-error">{errors.department}</small>
              )}
            </div>
          </div>
          <div className="modal-actions">
            <button className="button button--quiet" type="button" onClick={onClose}>
              Cancel
            </button>
            <button className="button button--primary" type="submit">
              {editing ? "Save course" : "Add course"}
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}
