import { useState, useEffect } from "react";

// MockAPI endpoint — replace with your own MockAPI URL after setup
const API_URL = process.env.REACT_APP_API_URL || "https://67f4bceaec392b51991abb3c.mockapi.io/api/v1/books";

export function useBooks() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const request = async (url, options = {}) => {
    const res = await fetch(url, {
      headers: { "Content-Type": "application/json" },
      ...options,
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return res.json();
  };

  const fetchBooks = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await request(API_URL);
      setBooks(data);
    } catch (e) {
      setError("Failed to load books. Check your API URL.");
    } finally {
      setLoading(false);
    }
  };

  const addBook = async (book) => {
    try {
      const newBook = await request(API_URL, {
        method: "POST",
        body: JSON.stringify(book),
      });
      setBooks((prev) => [newBook, ...prev]);
    } catch (e) {
      setError("Failed to add book.");
    }
  };

  const updateBook = async (id, book) => {
    try {
      const updated = await request(`${API_URL}/${id}`, {
        method: "PUT",
        body: JSON.stringify(book),
      });
      setBooks((prev) => prev.map((b) => (b.id === id ? updated : b)));
    } catch (e) {
      setError("Failed to update book.");
    }
  };

  const deleteBook = async (id) => {
    try {
      await request(`${API_URL}/${id}`, { method: "DELETE" });
      setBooks((prev) => prev.filter((b) => b.id !== id));
    } catch (e) {
      setError("Failed to delete book.");
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  return { books, loading, error, fetchBooks, addBook, updateBook, deleteBook };
}
