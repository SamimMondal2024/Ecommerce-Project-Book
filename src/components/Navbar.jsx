import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

const Navbar = () => {
  const { cartItems } = useSelector(
    (state) => state.cart
  );

  return (
    <div className="navbar bg-base-200">

      <div className="flex-1">
        <Link
          to="/"
          className="btn btn-ghost text-xl"
        >
          BookBazar
        </Link>
      </div>

      <div className="flex gap-5">

        <Link to="/">Home</Link>

        <Link to="/books">
          Books
        </Link>

        <Link to="/cart">
          Cart ({cartItems.length})
        </Link>

      </div>

    </div>
  );
};

export default Navbar;