import type { Student } from "../types";
const CSV_COLUMNS: Array<[string, keyof Student]> = [
  ["Student ID", "id"],
  ["Student Name", "name"],
  ["Email", "email"],
  ["Phone Number", "phone"],
  ["Gender", "gender"],
  ["Date of Birth", "dob"],
  ["Course", "course"],
  ["Department", "department"],
  ["Year of Study", "year"],
  ["Address", "address"],
  ["Admission Date", "admissionDate"],
  ["Student Status", "status"],
];

function escapeCell(value: string): string {
  const raw = value;
  const safe = raw.replaceAll('"', '""');
  const protectedValue = /^\s*[=+@-]/u.test(raw) ? `'${safe}` : safe;
  return `"${protectedValue}"`;
}

export function exportStudentsToCsv(students: Array<Student>): void {
  const rows = [
    CSV_COLUMNS.map(([label]) => escapeCell(label)).join(","),
    ...students.map((student) => CSV_COLUMNS.map(([, key]) => escapeCell(student[key])).join(",")),
  ];
  const blob = new Blob([`\uFEFF${rows.join("\r\n")}`], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `campusdesk-students-${new Date().toISOString().slice(0, 10)}.csv`;
  document.body.append(link);
  link.click();
  link.remove();
  window.setTimeout(() => {
    URL.revokeObjectURL(url);
  }, 1000);
}
