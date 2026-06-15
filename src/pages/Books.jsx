import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import { fetchBooks } from "../features/books/bookSlice";

import BookCard from "../components/BookCard";

const Books = () => {
  const dispatch = useDispatch();

  const {
    items,
    loading,
    error,
  } = useSelector((state) => state.books);

  useEffect(() => {
    dispatch(fetchBooks("react"));
  }, [dispatch]);

  if (loading) {
    return (
      <div className="flex justify-center py-20">
        <span className="loading loading-spinner loading-lg"></span>
      </div>
    );
  }

  if (error) {
    return (
      <h1 className="text-center text-red-500 mt-10">
        {error}
      </h1>
    );
  }

  return (
    <div className="container mx-auto p-6">

      <h1 className="text-4xl font-bold text-center mb-10">
        📚 All Books
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">

        {items.map((book) => (
          <BookCard
            key={book.key}
            book={book}
          />
        ))}

      </div>

    </div>
  );
};

export default Books;