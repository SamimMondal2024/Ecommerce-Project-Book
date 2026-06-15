import { useSelector, useDispatch } from "react-redux";
import {
  removeItem,
} from "../features/cart/cartSlice";

const Cart = () => {
  const dispatch = useDispatch();

  const cartItems = useSelector(
    (state) => state.cart.cartItems
  );

  return (
    <div className="container mx-auto px-5 py-10">

      <h1 className="text-4xl font-bold mb-8">
        🛒 Shopping Cart
      </h1>

      {cartItems.length === 0 ? (
        <div className="alert alert-info">
          <span>Your cart is empty.</span>
        </div>
      ) : (
        <div className="grid gap-5">

          {cartItems.map((book) => (

            <div
              key={book.key}
              className="card bg-base-200 shadow-xl"
            >

              <div className="card-body flex-row items-center justify-between">

                <div>

                  <h2 className="card-title">
                    {book.title}
                  </h2>

                  <p>
                    Author:
                    {" "}
                    {book.author_name?.[0]}
                  </p>

                  <p>
                    Quantity:
                    {" "}
                    {book.quantity}
                  </p>

                </div>

                <button
                  onClick={() =>
                    dispatch(removeItem(book.key))
                  }
                  className="btn btn-error"
                >
                  Remove
                </button>

              </div>

            </div>

          ))}

        </div>
      )}

    </div>
  );
};

export default Cart;