
import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import {
  addToCart,
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
} from "../features/cart/cartSlice";
import { toast } from "react-toastify";

const Cart = () => {
  const cart = useSelector((state) => state.cart.items); // cart items
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Calculate total
  const total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  if (cart.length === 0)
    return <p className="text-center mt-5 page-content">Your cart is empty</p>;

  return (
    <div className="container page-content my-4">
      <h3 className="mb-4">Your Cart</h3>

      {cart.map((item) => (
        <div
          key={item.id}
          className="card mb-3 p-3 d-flex flex-row align-items-center"
        >
          <img
            src={item.image}
            alt={item.title}
            style={{ height: "80px", objectFit: "contain" }}
          />

          <div className="ms-3 flex-fill">
            <h6>{item.title}</h6>
            <p>${item.price}</p>

            <div className="d-flex align-items-center gap-2">
              {/* Decrease quantity */}
              <button
                className="btn btn-sm btn-secondary"
                onClick={() => dispatch(decreaseQuantity(item.id))}
              >
                -
              </button>

              {/* Quantity display */}
              <span>{item.quantity}</span>

              {/* Increase quantity */}
              <button
                className="btn btn-sm btn-secondary"
                onClick={() => dispatch(increaseQuantity(item.id))}
              >
                +
              </button>

              {/* Remove from cart */}
              <button
                className="btn btn-sm btn-danger ms-3"
                onClick={() => dispatch(removeFromCart(item.id))}
              >
                Remove
              </button>
            </div>
          </div>
        </div>
      ))}

      <h5>Total: ${total.toFixed(2)}</h5>

      <button
        className="btn btn-primary mt-3"
        onClick={() => toast.info("Checkout not implemented")}
      >
        Checkout
      </button>
    </div>
  );
};

export default Cart;