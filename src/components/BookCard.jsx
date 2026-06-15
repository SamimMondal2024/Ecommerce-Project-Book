import { Link } from "react-router-dom";

const BookCard = ({ book }) => {
  const imageUrl = book.cover_i
    ? `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`
    : "https://via.placeholder.com/250x350?text=No+Cover";

  return (
    <Link
      to={`/book/${book.key.replace("/works/", "")}`}
    >
      <div className="card bg-base-100 shadow-xl hover:shadow-2xl transition">

        <figure className="h-80 bg-base-200">

          <img
            src={imageUrl}
            alt={book.title}
            className="h-full w-full object-cover"
          />

        </figure>

        <div className="card-body">

          <h2 className="card-title">
            {book.title}
          </h2>

          <p>
            ✍️ {book.author_name?.[0] || "Unknown"}
          </p>

          <p>
            📅 {book.first_publish_year || "N/A"}
          </p>

        </div>

      </div>
    </Link>
  );
};

export default BookCard;