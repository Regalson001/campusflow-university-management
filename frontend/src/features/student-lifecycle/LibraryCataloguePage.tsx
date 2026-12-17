import { useMemo, useState } from "react";
import { libraryBooks } from "../library.data";
import { filterBooks } from "../library.utils";
import BookSearchFilters from "../components/BookSearchFilters";
import BookCard from "../components/BookCard";
import LibrarySectionHeader from "../components/LibrarySectionHeader";

export default function LibraryCataloguePage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All categories");
  const [availability, setAvailability] = useState("all");

  const filtered = useMemo(
    () => filterBooks(libraryBooks, search, category, availability),
    [search, category, availability],
  );

  return (
    <main className="space-y-6 p-4 sm:p-8">
      <LibrarySectionHeader
        title="Library catalogue"
        description="Find books and learning materials in the CampusFlow collection."
      />

      <BookSearchFilters
        search={search}
        category={category}
        availability={availability}
        onSearchChange={setSearch}
        onCategoryChange={setCategory}
        onAvailabilityChange={setAvailability}
      />

      <p className="text-sm text-slate-500">{filtered.length} catalogue results</p>

      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {filtered.map((book) => <BookCard key={book.id} book={book} />)}
      </div>

      {!filtered.length && (
        <div className="rounded-2xl border border-dashed border-slate-300 p-12 text-center text-sm text-slate-500">
          No books match your search. Try another title or category.
        </div>
      )}
    </main>
  );
}
