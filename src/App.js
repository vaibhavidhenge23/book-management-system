import { useState, useEffect, useCallback } from "react";
import BookList from "./components/BookList";
import BookForm from "./components/BookForm";
import SearchBar from "./components/SearchBar";
import Toast from "./components/Toast";
import { useBooks } from "./hooks/useBooks";
import "./App.css";

export default function App() {
  const { books, loading, error, fetchBooks, addBook, updateBook, deleteBook } = useBooks();
  const [editingBook, setEditingBook] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState("");
  const [genreFilter, setGenreFilter] = useState("All");
  const [toast, setToast] = useState(null);

  const showToast = (msg, type = "success") => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  };

  const genres = ["All", ...new Set(books.map((b) => b.genre).filter(Boolean))];

  const filtered = books.filter((b) => {
    const matchSearch =
      b.title?.toLowerCase().includes(search.toLowerCase()) ||
      b.author?.toLowerCase().includes(search.toLowerCase());
    const matchGenre = genreFilter === "All" || b.genre === genreFilter;
    return matchSearch && matchGenre;
  });

  const handleSubmit = async (data) => {
    if (editingBook) {
      await updateBook(editingBook.id, data);
      showToast("Book updated successfully!");
    } else {
      await addBook(data);
      showToast("Book added successfully!");
    }
    setShowForm(false);
    setEditingBook(null);
  };

  const handleEdit = (book) => {
    setEditingBook(book);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Delete this book?")) {
      await deleteBook(id);
      showToast("Book deleted.", "error");
    }
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingBook(null);
  };

  return (
    <div className="app">
      <header className="header">
        <div className="header-inner">
          <div className="logo">
            <span className="logo-icon">📚</span>
            <span className="logo-text">BookShelf</span>
          </div>
          <button className="btn btn-primary" onClick={() => setShowForm(true)}>
            + Add Book
          </button>
        </div>
      </header>

      <main className="main">
        <SearchBar
          search={search}
          onSearch={setSearch}
          genres={genres}
          activeGenre={genreFilter}
          onGenreChange={setGenreFilter}
        />

        {error && <div className="error-banner">⚠️ {error}</div>}

        {showForm && (
          <div className="modal-overlay" onClick={handleCancel}>
            <div className="modal" onClick={(e) => e.stopPropagation()}>
              <BookForm
                initial={editingBook}
                onSubmit={handleSubmit}
                onCancel={handleCancel}
              />
            </div>
          </div>
        )}

        <BookList
          books={filtered}
          loading={loading}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />

        {!loading && filtered.length === 0 && (
          <div className="empty-state">
            <p>📖 No books found.</p>
            <small>Try a different search or add a new book.</small>
          </div>
        )}
      </main>

      {toast && <Toast message={toast.msg} type={toast.type} />}
    </div>
  );
}
