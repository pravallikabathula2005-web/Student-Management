import { z } from "zod";

import type { Course, Student } from "../types";

const STORAGE_KEYS = {
  students: "campusdesk.students.v1",
  courses: "campusdesk.courses.v1",
};

const studentSchema = z.object({
  id: z.string(),
  name: z.string(),
  email: z.string(),
  phone: z.string(),
  gender: z.string(),
  dob: z.string(),
  course: z.string(),
  department: z.string(),
  year: z.string(),
  address: z.string(),
  admissionDate: z.string(),
  status: z.string(),
});

const courseSchema = z.object({
  id: z.string(),
  name: z.string(),
  code: z.string(),
  department: z.string(),
});

function readCollection<T>(key: string, schema: z.ZodType<Array<T>>, fallback: Array<T>): Array<T> {
  try {
    const saved = window.localStorage.getItem(key);
    if (saved === null) {
      return fallback;
    }
    const parsed = schema.safeParse(JSON.parse(saved));
    if (parsed.success) {
      return parsed.data;
    }
    window.localStorage.removeItem(key);
    return fallback;
  } catch {
    try {
      window.localStorage.removeItem(key);
    } catch {
      // Storage can be unavailable in private or restricted browsing contexts.
    }
    return fallback;
  }
}

export function readStudents(fallback: Array<Student>): Array<Student> {
  return readCollection(STORAGE_KEYS.students, z.array(studentSchema), fallback);
}

export function readCourses(fallback: Array<Course>): Array<Course> {
  return readCollection(STORAGE_KEYS.courses, z.array(courseSchema), fallback);
}

function writeCollection(key: string, records: Array<unknown>): boolean {
  try {
    window.localStorage.setItem(key, JSON.stringify(records));
    return true;
  } catch {
    return false;
  }
}

export function writeStudents(records: Array<Student>): boolean {
  return writeCollection(STORAGE_KEYS.students, records);
}

export function writeCourses(records: Array<Course>): boolean {
  return writeCollection(STORAGE_KEYS.courses, records);
}
