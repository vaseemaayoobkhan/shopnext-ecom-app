"use client";

import { useCart } from "@/context/CartContext";

export default function AddToCartButton({ product }) {
  const { addToCart } = useCart();

  function handleAddToCart() {
    addToCart(product);
  }

  return (
    <button
      className="btn btn-dark btn-lg mt-3"
      onClick={handleAddToCart}
    >
      <i className="bi bi-cart-plus"></i>{" "}
      Add to Cart
    </button>
  );
}
