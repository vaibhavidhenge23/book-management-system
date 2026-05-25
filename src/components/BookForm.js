import { useState } from "react";

const GENRES = ["Fiction", "Non-Fiction", "Mystery", "Sci-Fi", "Fantasy", "Biography", "History", "Romance", "Other"];

export default function BookForm({ initial, onSubmit, onCancel }) {
  const [form, setForm] = useState({
    title: initial?.title || "",
    author: initial?.author || "",
    genre: initial?.genre || "",
    year: initial?.year || "",
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const validate = () => {
    const e = {};
    if (!form.title.trim()) e.title = "Title is required";
    if (!form.author.trim()) e.author = "Author is required";
    if (form.year && (isNaN(form.year) || form.year < 1000 || form.year > 2099))
      e.year = "Enter a valid year";
    return e;
  };

  const handleChange = (field, value) => {
    setForm((f) => ({ ...f, [field]: value }));
    if (errors[field]) setErrors((e) => ({ ...e, [field]: undefined }));
  };

  const handleSubmit = async () => {
    const e = validate();
    if (Object.keys(e).length) return setErrors(e);
    setSubmitting(true);
    await onSubmit({ ...form, year: form.year ? Number(form.year) : "" });
    setSubmitting(false);
  };

  return (
    <div className="form-container">
      <h2 className="form-title">{initial ? "Edit Book" : "Add New Book"}</h2>

      <div className="form-group">
        <label>Title *</label>
        <input
          className={`input ${errors.title ? "input-error" : ""}`}
          value={form.title}
          onChange={(e) => handleChange("title", e.target.value)}
          placeholder="Book title"
        />
        {errors.title && <span className="field-error">{errors.title}</span>}
      </div>

      <div className="form-group">
        <label>Author *</label>
        <input
          className={`input ${errors.author ? "input-error" : ""}`}
          value={form.author}
          onChange={(e) => handleChange("author", e.target.value)}
          placeholder="Author name"
        />
        {errors.author && <span className="field-error">{errors.author}</span>}
      </div>

      <div className="form-group">
        <label>Genre</label>
        <select
          className="input"
          value={form.genre}
          onChange={(e) => handleChange("genre", e.target.value)}
        >
          <option value="">Select genre</option>
          {GENRES.map((g) => <option key={g}>{g}</option>)}
        </select>
      </div>

      <div className="form-group">
        <label>Publication Year</label>
        <input
          className={`input ${errors.year ? "input-error" : ""}`}
          type="number"
          value={form.year}
          onChange={(e) => handleChange("year", e.target.value)}
          placeholder="e.g. 2023"
        />
        {errors.year && <span className="field-error">{errors.year}</span>}
      </div>

      <div className="form-actions">
        <button className="btn btn-outline" onClick={onCancel} disabled={submitting}>
          Cancel
        </button>
        <button className="btn btn-primary" onClick={handleSubmit} disabled={submitting}>
          {submitting ? "Saving..." : initial ? "Update Book" : "Add Book"}
        </button>
      </div>
    </div>
  );
}
