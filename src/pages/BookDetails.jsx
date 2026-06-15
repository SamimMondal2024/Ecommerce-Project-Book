import { useParams } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { addToCart } from "../features/cart/cartSlice";
import { Link } from "react-router-dom";

const BookDetails = () => {
  const { id } = useParams();

  const dispatch = useDispatch();

  const books = useSelector(
    (state) => state.books.items
  );

  const book = books.find(
    (item) =>
      item.key.replace("/works/", "") === id
  );

  if (!book) {
    return (
      <h1 className="text-center mt-20 text-3xl">
        Book Not Found
      </h1>
    );
  }

  const image = book.cover_i
    ? `https://covers.openlibrary.org/b/id/${book.cover_i}-L.jpg`
    : "https://via.placeholder.com/300";

  const relatedBooks = books
    .filter(
      (item) =>
        item.subject?.[0] === book.subject?.[0] &&
        item.key !== book.key
    )
    .slice(0, 8);

  return (
    <div className="container mx-auto py-10 px-5">

      <div className="hero bg-base-200 rounded-xl">

        <div className="hero-content flex-col lg:flex-row">

          <img
            src={image}
            alt={book.title}
            className="max-w-sm rounded-lg shadow-xl"
          />

          <div>

            <h1 className="text-5xl font-bold">
              {book.title}
            </h1>

            <p className="py-2">
              Author:
              {" "}
              {book.author_name?.[0]}
            </p>

            <p className="py-2">
              Publish Year:
              {" "}
              {book.first_publish_year}
            </p>

            <button
              onClick={() =>
                dispatch(addToCart(book))
              }
              className="btn btn-primary mt-5"
            >
              Add To Cart
            </button>

          </div>

        </div>

      </div>

      {/* RELATED BOOKS */}

      <div className="mt-20">

        <h2 className="text-4xl font-bold mb-8">
          📖 Related Books
        </h2>

        <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-6">

          {relatedBooks.map((item) => (

            <Link
              key={item.key}
              to={`/book/${item.key.replace("/works/", "")}`}
            >

              <div className="card bg-base-100 shadow-xl">

                <figure>

                  <img
                    src={`https://covers.openlibrary.org/b/id/${item.cover_i}-M.jpg`}
                    alt={item.title}
                    className="h-64 w-full object-cover"
                  />

                </figure>

                <div className="card-body">

                  <h2 className="card-title text-sm">
                    {item.title}
                  </h2>

                </div>

                 </div>

            </Link>

          ))}

        </div>

      </div>

    </div>
  );
};

export default BookDetails;