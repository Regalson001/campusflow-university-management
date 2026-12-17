import { BOOK_CATEGORIES } from "../library.constants";

interface Props {
  search: string;
  category: string;
  availability: string;
  onSearchChange: (value: string) => void;
  onCategoryChange: (value: string) => void;
  onAvailabilityChange: (value: string) => void;
}

export default function BookSearchFilters({
  search,
  category,
  availability,
  onSearchChange,
  onCategoryChange,
  onAvailabilityChange,
}: Props) {
  return (
    <div className="grid gap-3 rounded-2xl border border-slate-200 bg-white p-4 md:grid-cols-[1fr_220px_190px]">
      <input
        value={search}
        onChange={(event) => onSearchChange(event.target.value)}
        placeholder="Search by title, author, ISBN or keyword..."
        className="rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-indigo-500"
      />

      <select
        value={category}
        onChange={(event) => onCategoryChange(event.target.value)}
        className="rounded-xl border border-slate-200 px-4 py-3 text-sm"
      >
        {BOOK_CATEGORIES.map((item) => (
          <option key={item}>{item}</option>
        ))}
      </select>

      <select
        value={availability}
        onChange={(event) => onAvailabilityChange(event.target.value)}
        className="rounded-xl border border-slate-200 px-4 py-3 text-sm"
      >
        <option value="all">All availability</option>
        <option value="available">Available only</option>
        <option value="unavailable">Unavailable only</option>
      </select>
    </div>
  );
}
