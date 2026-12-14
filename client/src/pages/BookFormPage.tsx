import { useParams, Link } from "react-router";
import { useState, useEffect } from "react";
import type { Book, CreateBookData, UpdateBookData } from "../../../shared/types";
import { getBook} from "../api/books";
import { BookForm } from "../components/BookForm";

type BookFormPageProps = {
  onAddBook: (data: CreateBookData) => Promise<void>;
  onUpdateBook: (id: string, data: UpdateBookData) => Promise<void>;
  actionError: string | null;
};

export function BookFormPage({onAddBook, onUpdateBook, actionError}: BookFormPageProps) {
  const { id } = useParams();
  const isEditing = id !== undefined;
  const [book, setBook] = useState<Book | null>(null);

  const [loading, setLoading] = useState(isEditing);
  const [error, setError] = useState<string | null>(null);


  useEffect(() => {
    if (!id) {
      setBook(null);
      setLoading(false);
      setError(null);
      return;
    }

    const controller = new AbortController();
    setLoading(true);
    setError(null);

    getBook(id, controller.signal).then((data) => {
                                                    if (!controller.signal.aborted) {
                                                      setBook(data);
                                                    }
                                                  })
                                  .catch((error) => {
                                                      if (!controller.signal.aborted) {
                                                        setError(error instanceof Error ? error.message : "Не удалось загрузить книгу");
                                                      }
                                                    })
                                  .finally(() =>  {
                                                    if (!controller.signal.aborted) {
                                                      setLoading(false);
                                                    }
                                                  });
    return () => {
      controller.abort();
    };
  }, [id]);


  if (isEditing && loading) {
    return <p>Загрузка книги...</p>;
  }

  if (isEditing && error) {
    return <div className="alert alert-danger">{error}</div>;
  }

  if (isEditing && (!book || book.id !== id)) {
    return <p>Загрузка книги...</p>;
  }

  return (
    <section>
      <h1>{isEditing ? "Редактирование книги" : "Добавление книги"}</h1>

      <Link
        to={isEditing ? `/books/${id}` : "/books"}
        className="btn btn-outline-secondary mb-3"
      > Отмена
      </Link>

      {actionError && (
        <div className="alert alert-danger">
          {actionError}
        </div>
      )}

      <BookForm
        key={id ?? "new"}
        initialBook={isEditing ? book : null}
        onAddBook={onAddBook}
        onUpdateBook={onUpdateBook}
      />
    </section>
  );
}