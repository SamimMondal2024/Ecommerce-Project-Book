import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchBooks } from "../features/books/bookSlice";
import BookCard from "../components/BookCard";

const Home = () => {
  const [search, setSearch] = useState("");

  const dispatch = useDispatch();

  const { items: books } = useSelector(
    (state) => state.books
  );

  useEffect(() => {
    dispatch(fetchBooks("programming"));
  }, [dispatch]);

  const handleSearch = () => {
    if (search.trim()) {
      dispatch(fetchBooks(search));
    }
  };

  return (
    <>
      {/* HERO */}

      <div className="hero min-h-[70vh] bg-base-200">

        <div className="hero-content text-center">

          <div>

            <h1 className="text-6xl font-bold">
              📚 BookBazaar
            </h1>

            <p className="py-6 text-lg">
              
                Find your Book
    
            </p>

            <div className="join">

              <input
                type="text"
                placeholder="Search Books..."
                className="input input-bordered join-item"
                value={search}
                onChange={(e) =>
                  setSearch(e.target.value)
                }
              />

              <button
                onClick={handleSearch}
                className="btn btn-primary join-item"
              >
                Search
              </button>

            </div>

          </div>

        </div>

      </div>

      {/* MOTIVATION BANNER */}

      <div className="bg-primary text-primary-content overflow-hidden py-3">

        <div className="animate-marquee whitespace-nowrap text-lg font-bold">

          📚 Reading is dreaming with open eyes •
          📖 A reader lives a thousand lives •
          🚀 Books are the training weights of the mind •
          🌟 Today a reader, tomorrow a leader •
          📚 Reading is dreaming with open eyes •
          📖 A reader lives a thousand lives •

        </div>

      </div>

      {/* POPULAR BOOKS */}

      <div className="container mx-auto py-12 px-5">

        <h2 className="text-4xl font-bold text-center mb-10">
          🔥 Popular Books
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">

          {books.slice(0, 8).map((book) => (
            <BookCard
              key={book.key}
              book={book}
            />
          ))}

        </div>

      </div>
    </>
  );
};

export default Home;    