import type { Book, CreateBookData, UpdateBookData } from "../../../shared/types";
import { BookCard } from "../components/BookCard";
import { useLocation, useSearchParams, useNavigate } from "react-router";

type DashboardPageProps = {
  books: Book[];
  allBooks: Book[];
  onDeleteBook: (id: string) => Promise<void>;
  loading: boolean;
  error: string | null;
};

export function DashboardPage({ books, allBooks, onDeleteBook, loading, error }: DashboardPageProps) {
  const finishedCount = allBooks.filter(
    (book) => book.status === "finished"
  ).length;

  const readingCount = allBooks.filter(
    (book) => book.status === "reading"
  ).length;

  const plannedCount = allBooks.filter(
    (book) => book.status === "planned"
  ).length;


  function handleEditBook(book: Book) {
    navigate(`/books/${book.id}/edit`);
  }


  const navigate = useNavigate();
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
          onClick={() => navigate("/books/new")}
        > {"Добавить книгу"}
        </button>
      </div>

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
