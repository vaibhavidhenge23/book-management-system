import BookCard from "./BookCard";

export default function BookList({ books, loading, onEdit, onDelete }) {
  if (loading) {
    return (
      <div className="grid">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="skeleton-card" />
        ))}
      </div>
    );
  }

  return (
    <div className="grid">
      {books.map((book) => (
        <BookCard key={book.id} book={book} onEdit={onEdit} onDelete={onDelete} />
      ))}
    </div>
  );
}
