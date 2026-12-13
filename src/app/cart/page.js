"use client";

import Link from "next/link";
import { useCart } from "@/context/CartContext";

export default function CartPage() {
  const {
    cart,
    cartTotal,
    removeFromCart,
    updateQuantity,
    clearCart,
  } = useCart();

  if (cart.length === 0) {
    return (
      <section className="py-5">
        <div className="container text-center">
          <i className="bi bi-cart-x empty-cart-icon"></i>

          <h1 className="fw-bold mt-4">
            Your Cart is Empty
          </h1>

          <p className="text-muted">
            You haven't added any products yet.
          </p>

          <Link
            href="/products"
            className="btn btn-dark"
          >
            Start Shopping
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="py-5">
      <div className="container">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <div>
            <h1 className="fw-bold mb-1">
              Shopping Cart
            </h1>

            <p className="text-muted">
              Review your selected products
            </p>
          </div>

          <button
            className="btn btn-outline-danger"
            onClick={clearCart}
          >
            Clear Cart
          </button>
        </div>

        <div className="row g-4">
          <div className="col-lg-8">
            {cart.map((item) => (
              <div
                key={item.id}
                className="card border-0 shadow-sm mb-3"
              >
                <div className="card-body">
                  <div className="row align-items-center">
                    <div className="col-md-2 text-center">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="cart-image"
                      />
                    </div>

                    <div className="col-md-4">
                      <h5 className="fw-bold">
                        {item.title}
                      </h5>

                      <p className="text-muted mb-0">
                        ${item.price}
                      </p>
                    </div>

                    <div className="col-md-3">
                      <div className="input-group">
                        <button
                          className="btn btn-outline-secondary"
                          onClick={() =>
                            updateQuantity(
                              item.id,
                              item.quantity - 1
                            )
                          }
                        >
                          -
                        </button>

                        <input
                          type="text"
                          className="form-control text-center"
                          value={item.quantity}
                          readOnly
                        />

                        <button
                          className="btn btn-outline-secondary"
                          onClick={() =>
                            updateQuantity(
                              item.id,
                              item.quantity + 1
                            )
                          }
                        >
                          +
                        </button>
                      </div>
                    </div>

                    <div className="col-md-2 text-end">
                      <strong>
                        $
                        {(
                          item.price * item.quantity
                        ).toFixed(2)}
                      </strong>
                    </div>

                    <div className="col-md-1 text-end">
                      <button
                        className="btn btn-link text-danger"
                        onClick={() =>
                          removeFromCart(item.id)
                        }
                      >
                        <i className="bi bi-trash"></i>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="col-lg-4">
            <div className="card border-0 shadow-sm">
              <div className="card-body">
                <h4 className="fw-bold mb-4">
                  Order Summary
                </h4>

                <div className="d-flex justify-content-between mb-3">
                  <span>Subtotal</span>
                  <strong>
                    ${cartTotal.toFixed(2)}
                  </strong>
                </div>

                <div className="d-flex justify-content-between mb-3">
                  <span>Shipping</span>
                  <strong>Free</strong>
                </div>

                <hr />

                <div className="d-flex justify-content-between mb-4">
                  <h5>Total</h5>
                  <h5>${cartTotal.toFixed(2)}</h5>
                </div>

                <button className="btn btn-dark w-100 btn-lg">
                  Proceed to Checkout
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}