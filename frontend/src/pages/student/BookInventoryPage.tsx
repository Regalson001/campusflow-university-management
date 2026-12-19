import { useMemo, useState } from "react";
import { Plus, Search } from "lucide-react";
import { libraryBooks as initialBooks } from "../library.data";
import type { LibraryBook } from "../library.types";
import LibrarySectionHeader from "../components/LibrarySectionHeader";

export default function BookInventoryPage() {
  const [books, setBooks] = useState(initialBooks);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [isbn, setIsbn] = useState("");
  const [category, setCategory] = useState("Computer Science");
  const [copies, setCopies] = useState(1);

  const filtered = useMemo(
    () => books.filter((book) =>
      `${book.title} ${book.author} ${book.isbn}`.toLowerCase().includes(search.toLowerCase()),
    ),
    [books, search],
  );

  function addBook(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const newBook: LibraryBook = {
      id: `book-${Date.now()}`,
      isbn,
      title,
      author,
      category,
      publisher: "Not specified",
      publishedYear: new Date().getFullYear(),
      description: "New title added through the demonstration inventory form.",
      totalCopies: copies,
      availableCopies: copies,
      shelfLocation: "Unassigned",
      coverColor: "bg-indigo-800",
      tags: [category],
    };

    setBooks((current) => [newBook, ...current]);
    setTitle("");
    setAuthor("");
    setIsbn("");
    setCopies(1);
    setShowForm(false);
  }

  return (
    <main className="space-y-6 p-4 sm:p-8">
      <LibrarySectionHeader
        title="Book inventory"
        description="Manage catalogue titles, copy counts and shelf information."
        action={
          <button onClick={() => setShowForm((value) => !value)} className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white">
            <Plus size={16} /> Add book
          </button>
        }
      />

      {showForm && (
        <form onSubmit={addBook} className="grid gap-4 rounded-2xl border border-slate-200 bg-white p-5 sm:grid-cols-2">
          <label className="text-sm font-semibold">Book title
            <input required value={title} onChange={(event) => setTitle(event.target.value)} className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-2.5 font-normal" />
          </label>
          <label className="text-sm font-semibold">Author
            <input required value={author} onChange={(event) => setAuthor(event.target.value)} className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-2.5 font-normal" />
          </label>
          <label className="text-sm font-semibold">ISBN
            <input required value={isbn} onChange={(event) => setIsbn(event.target.value)} className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-2.5 font-normal" />
          </label>
          <label className="text-sm font-semibold">Category
            <select value={category} onChange={(event) => setCategory(event.target.value)} className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-2.5 font-normal">
              <option>Computer Science</option><option>Information Technology</option><option>Business</option><option>Engineering</option><option>Mathematics</option><option>Research</option>
            </select>
          </label>
          <label className="text-sm font-semibold">Number of copies
            <input required type="number" min={1} max={1000} value={copies} onChange={(event) => setCopies(Number(event.target.value))} className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-2.5 font-normal" />
          </label>
          <div className="flex items-end">
            <button className="rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white">Save sample book</button>
          </div>
        </form>
      )}

      <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4">
        <Search size={18} className="text-slate-400" />
        <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search inventory..." className="w-full py-3 text-sm outline-none" />
      </div>

      <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
        <table className="w-full min-w-[750px] text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase text-slate-500">
            <tr><th className="px-5 py-4">Title</th><th className="px-5 py-4">ISBN</th><th className="px-5 py-4">Category</th><th className="px-5 py-4">Copies</th><th className="px-5 py-4">Shelf</th></tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filtered.map((book) => (
              <tr key={book.id}>
                <td className="px-5 py-4"><p className="font-semibold text-slate-800">{book.title}</p><p className="text-xs text-slate-500">{book.author}</p></td>
                <td className="px-5 py-4 text-slate-600">{book.isbn}</td>
                <td className="px-5 py-4 text-slate-600">{book.category}</td>
                <td className="px-5 py-4">{book.availableCopies}/{book.totalCopies}</td>
                <td className="px-5 py-4 text-slate-600">{book.shelfLocation}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
}
