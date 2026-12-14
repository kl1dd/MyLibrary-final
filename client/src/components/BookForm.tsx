import { useState } from "react";
import type { ReadingStatus } from "../../../shared/types";
import type { Book, CreateBookData, UpdateBookData } from "../../../shared/types";
import { bookSchema } from "../schemas/bookSchema";

type BookFormProps = {
  initialBook: Book | null;
  onAddBook: (data: CreateBookData) => Promise<void>;
  onUpdateBook: (id: string, data: UpdateBookData) => Promise<void>;
};

export function BookForm({ initialBook, onAddBook, onUpdateBook }: BookFormProps) {
  const [title, setTitle] = useState(initialBook?.title ?? "");
  const [author, setAuthor] = useState(initialBook?.author ?? "");
  const [genre, setGenre] = useState(initialBook?.genre ?? "");
  const [status, setStatus] = useState<ReadingStatus>(initialBook?.status ?? "planned");
  const [rating, setRating] = useState<number | null>(initialBook?.rating ?? null);
  const [note, setNote] = useState(initialBook?.note ?? "");
  const [saving, setSaving] = useState(false);

  const [errors, setErrors] = useState<Partial<Record<keyof CreateBookData, string>>>({});

  function clearError(field: keyof CreateBookData) {
    setErrors((prev) => ({
      ...prev,
      [field]: undefined,
    }));
  }

  async function handleSubmit(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    if (saving) {
      return;
    }


    const result = bookSchema.safeParse({
      title,
      author,
      genre,
      status,
      rating,
      note,
    });

    if (!result.success) {
      const fieldErrors: Partial<Record<keyof CreateBookData, string>> = {};
      for (const issue of result.error.issues) {
        const field = issue.path[0] as keyof CreateBookData;
        fieldErrors[field] = issue.message;
      }

      setErrors(fieldErrors);
      return;
    }
    setErrors({});


    setSaving(true);
    try {
      if (initialBook) {
        await onUpdateBook(initialBook.id, result.data);
      } else {
        await onAddBook(result.data);
      }
    } catch {
      // Ошибка обрабатывается в App.tsx
    } finally {
      setSaving(false);
    }
  }


  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="book-title">Название книги</label>
      <input
        id="book-title"
        className={`form-control ${errors.title ? "is-invalid" : ""}`}
        value={title}
        onChange={(event) => { setTitle(event.target.value); clearError("title"); } }
      />
      {errors.title && (
        <div className="invalid-feedback">
          {errors.title}
        </div>
      )}

      <div className="mt-3">
        <label htmlFor="book-author">Автор</label>
        <input
            id="book-author"
            className={`form-control ${errors.author ? "is-invalid" : ""}`}
            value={author}
            onChange={(event) => { setAuthor(event.target.value); clearError("author"); } }
            placeholder="Например, Михаил Булгаков"
        />
        {errors.author && (
          <div className="invalid-feedback">
            {errors.author}
          </div>
        )}
      </div>

      <div className="mt-3">
        <label htmlFor="book-genre">Жанр</label>
        <input
          id="book-genre"
          className={`form-control ${errors.genre ? "is-invalid" : ""}`}
          value={genre}
          onChange={(event) => { setGenre(event.target.value); clearError("genre"); } }
        />
        {errors.genre && (
          <div className="invalid-feedback">
            {errors.genre}
          </div>
        )}
      </div>

      <div className="mt-3">
        <label htmlFor="book-status">Статус</label>
        <select
          id="book-status"
          className={`form-select ${errors.status ? "is-invalid" : ""}`}
          value={status}
          onChange={(event) => { setStatus(event.target.value as ReadingStatus); clearError("status"); } }
        >
          <option value="planned">В планах</option>
          <option value="reading">Читаю</option>
          <option value="finished">Прочитано</option>
        </select>
        {errors.status && (
          <div className="invalid-feedback">
            {errors.status}
          </div>
        )}
      </div>

      <div className="mt-3">
        <label htmlFor="book-rating">Оценка</label>
        <select
          id="book-rating"
          className={`form-select ${errors.rating ? "is-invalid" : ""}`}
          value={rating ?? ""}
          onChange={(event) => { setRating(event.target.value === "" ? null : Number(event.target.value)); clearError("rating"); } }
        >
          <option value="">Без оценки</option>
          <option value="1">1 ★</option>
          <option value="2">2 ★★</option>
          <option value="3">3 ★★★</option>
          <option value="4">4 ★★★★</option>
          <option value="5">5 ★★★★★</option>
        </select>
        {errors.rating && (
          <div className="invalid-feedback">
            {errors.rating}
          </div>
        )}
      </div>

      <div className="mt-3">
        <label htmlFor="book-note">Заметка</label>
        <textarea
          id="book-note"
          className={`form-control ${errors.note ? "is-invalid" : ""}`}
          rows={3}
          value={note}
          onChange={(event) => { setNote(event.target.value); clearError("note"); } }
          placeholder="Твои впечатления о книге..."
        />
        {errors.note && (
          <div className="invalid-feedback">
            {errors.note}
          </div>
        )}
      </div>

      <button type="submit" className="btn btn-primary mt-3" disabled={saving}>
        {saving ? "Сохранение..."
                : initialBook ? "Сохранить изменения"
                              : "Сохранить книгу"}
      </button>
    </form>
  );
}