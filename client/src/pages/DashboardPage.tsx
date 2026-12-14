import type { Book, CreateBookData, UpdateBookData } from "../../../shared/types";
import { useState } from "react";
import { BookForm } from "../components/BookForm";
import { BookCard } from "../components/BookCard";
import { useLocation, useSearchParams } from "react-router";

type DashboardPageProps = {
  books: Book[];
  allBooks: Book[];
  onAddBook: (data: CreateBookData) => Promise<void>;
  onDeleteBook: (id: string) => Promise<void>;
  onUpdateBook: (id: string, data: UpdateBookData) => Promise<void>;
  loading: boolean;
  error: string | null;
};

export function DashboardPage({ books, allBooks, onAddBook, onDeleteBook, onUpdateBook, loading, error }: DashboardPageProps) {
  const finishedCount = allBooks.filter(
    (book) => book.status === "finished"
  ).length;

  const readingCount = allBooks.filter(
    (book) => book.status === "reading"
  ).length;

  const plannedCount = allBooks.filter(
    (book) => book.status === "planned"
  ).length;

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingBook, setEditingBook] = useState<Book | null>(null);

  function handleEditBook(book: Book) {
    setEditingBook(book);
    setIsFormOpen(true);
  }

  function closeForm() {
    setIsFormOpen(false);
    setEditingBook(null);
  }


  const location = useLocation();
  const isRatedPage = location.pathname === "/rated";

  const [params] = useSearchParams();
  const search = params.get("search") ?? "";
  const statusFilter = params.get("status") ?? "all";
  const genreFilter = params.get("genre") ?? "all";


  const hasRatedBooks = allBooks.some((book) => book.rating !== null);
  let emptyMessage = "По вашему запросу ничего не найдено.";
  if (allBooks.length === 0) {
    emptyMessage = "В библиотеке пока нет книг.";
  } else if (isRatedPage && !hasRatedBooks) {
    emptyMessage = "У вас пока нет оценённых книг.";
  } else if (search.trim() !== "") {
    emptyMessage = "По вашему запросу ничего не найдено.";
  } else if (statusFilter !== "all" || genreFilter !== "all") {
    emptyMessage = "Нет книг, соответствующих выбранным фильтрам.";
  }


  return (
    <section>
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
        <div>
          <p className="text-primary fw-semibold mb-1">Моя библиотека</p>
          <h1 className="mb-0">Книги</h1>
        </div>
        <button
          className="btn btn-primary"
          onClick={() => {
            if (isFormOpen) {
              closeForm();
            } else {
              setEditingBook(null);
              setIsFormOpen(true);
            }
          }}
        > {isFormOpen ? (editingBook ? "Отменить редактирование" : "Отменить добавление")
                      : "Добавить книгу"}
        </button>
      </div>
      {isFormOpen && (<BookForm key={editingBook?.id ?? "new"} 
                                initialBook={editingBook} 
                                onAddBook={onAddBook} 
                                onUpdateBook={onUpdateBook}
                                onSaved={closeForm}/>)
      }

      <div className="row g-3">
        <div className="col-12 col-md-6">
          <article className="card h-100">
            <div className="card-body">
              <p className="text-secondary">Всего книг</p>
              <strong className="display-5">{allBooks.length}</strong>
            </div>
          </article>
        </div>
        <div className="col-12 col-md-6">
          <article className="card h-100">
            <div className="card-body">
              <p className="text-secondary">Прочитано</p>
              <strong className="display-5">{finishedCount}</strong>
            </div>
          </article>
        </div>
        <div className="col-12 col-md-6">
          <article className="card h-100">
            <div className="card-body">
              <p className="text-secondary">Читаю</p>
              <strong className="display-5">{readingCount}</strong>
            </div>
          </article>
        </div>
        <div className="col-12 col-md-6">
          <article className="card h-100">
            <div className="card-body">
              <p className="text-secondary">В планах</p>
              <strong className="display-5">{plannedCount}</strong>
            </div>
          </article>
        </div>
      </div>



      {loading ? (
        <p className="mt-4">Загрузка книг...</p>
      ) : error ? (
        <div className="alert alert-danger mt-4">
          {error}
        </div>
      ) : books.length === 0 ? (
        <div className="alert alert-info mt-4">
           {emptyMessage}
        </div>
      ) : (
        <div className="row g-3 mt-3">
          {books.map((book) => (
            <div className="col-12 col-md-6 col-xl-4" key={book.id}>
              <BookCard
                book={book}
                onDeleteBook={onDeleteBook}
                onEditBook={handleEditBook}
              />
            </div>
          ))}
        </div>
      )}

    </section>
  );
}
