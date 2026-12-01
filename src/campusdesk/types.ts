export interface Student {
  id: string;
  name: string;
  email: string;
  phone: string;
  gender: string;
  dob: string;
  course: string;
  department: string;
  year: string;
  address: string;
  admissionDate: string;
  status: string;
}

export interface Course {
  id: string;
  name: string;
  code: string;
  department: string;
}

export type PageId = "dashboard" | "students" | "courses";

export interface Stats {
  total: number;
  active: number;
  inactive: number;
  courses: number;
}

export interface Toast {
  id: number;
  message: string;
  type: "success" | "error";
}
