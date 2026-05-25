export default function BookCard({ book, onEdit, onDelete }) {
  const { title, author, genre, year } = book;

  const genreColors = {
    Fiction: "#6366f1",
    "Non-Fiction": "#10b981",
    Mystery: "#f59e0b",
    "Sci-Fi": "#3b82f6",
    Fantasy: "#8b5cf6",
    Biography: "#ef4444",
    History: "#14b8a6",
    Romance: "#ec4899",
  };

  const color = genreColors[genre] || "#64748b";

  return (
    <div className="card">
      <div className="card-accent" style={{ background: color }} />
      <div className="card-body">
        <div className="genre-tag" style={{ background: `${color}22`, color }}>
          {genre || "Uncategorized"}
        </div>
        <h3 className="book-title">{title}</h3>
        <p className="book-author">by {author}</p>
        <p className="book-year">{year}</p>
      </div>
      <div className="card-actions">
        <button className="btn btn-sm btn-outline" onClick={() => onEdit(book)}>
          ✏️ Edit
        </button>
        <button className="btn btn-sm btn-danger" onClick={() => onDelete(book.id)}>
          🗑️ Delete
        </button>
      </div>
    </div>
  );
}
