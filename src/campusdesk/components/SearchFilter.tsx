import type { Dispatch, ReactElement, SetStateAction } from "react";
import type { Course } from "../types";
import { RotateCcw, Search, SlidersHorizontal } from "lucide-react";

export interface Filters {
  course: string;
  department: string;
  year: string;
  status: string;
}

interface SearchFilterProps {
  searchQuery: string;
  setSearchQuery: (value: string) => void;
  filters: Filters;
  setFilters: Dispatch<SetStateAction<Filters>>;
  courses: Array<Course>;
  departments: Array<string>;
  years: Array<string>;
  onReset: () => void;
}

export default function SearchFilter({
  searchQuery,
  setSearchQuery,
  filters,
  setFilters,
  courses,
  departments,
  years,
  onReset,
}: SearchFilterProps): ReactElement {
  function setFilter(key: keyof Filters, value: string): void {
    setFilters((current) => ({ ...current, [key]: value }));
  }

  return (
    <div className="filter-panel">
      <div className="filter-search-wrap">
        <Search size={17} />
        <input
          type="search"
          value={searchQuery}
          onChange={(event) => {
            setSearchQuery(event.target.value);
          }}
          placeholder="Search name, ID, email or phone..."
          aria-label="Search students by name, ID, email, or phone"
        />
      </div>
      <div className="filter-divider" />
      <span className="filter-label">
        <SlidersHorizontal size={15} /> Filters
      </span>
      <select
        aria-label="Filter by course"
        value={filters.course}
        onChange={(event) => {
          setFilter("course", event.target.value);
        }}
      >
        <option value="">All courses</option>
        {courses.map((course) => (
          <option key={course.id} value={course.name}>
            {course.name}
          </option>
        ))}
      </select>
      <select
        aria-label="Filter by department"
        value={filters.department}
        onChange={(event) => {
          setFilter("department", event.target.value);
        }}
      >
        <option value="">All departments</option>
        {departments.map((department) => (
          <option key={department} value={department}>
            {department}
          </option>
        ))}
      </select>
      <select
        aria-label="Filter by academic year"
        value={filters.year}
        onChange={(event) => {
          setFilter("year", event.target.value);
        }}
      >
        <option value="">All years</option>
        {years.map((year) => (
          <option key={year} value={year}>
            {year}
          </option>
        ))}
      </select>
      <select
        aria-label="Filter by student status"
        value={filters.status}
        onChange={(event) => {
          setFilter("status", event.target.value);
        }}
      >
        <option value="">All statuses</option>
        <option value="Active">Active</option>
        <option value="Inactive">Inactive</option>
      </select>
      <button
        className="reset-filter"
        type="button"
        onClick={onReset}
        title="Reset search and filters"
      >
        <RotateCcw size={15} />
        <span>Reset</span>
      </button>
    </div>
  );
}
