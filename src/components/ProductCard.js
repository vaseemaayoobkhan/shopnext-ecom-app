import Link from "next/link";

export default function ProductCard({ product }) {
  return (
    <div className="col">
      <div className="card h-100 border-0 shadow-sm">
        <div className="product-image-wrapper">
          <img
            src={product.image}
            alt={product.title}
            className="product-image"
          />
        </div>

        <div className="card-body d-flex flex-column">
          <h5 className="card-title">
            {product.title}
          </h5>

          <p className="text-muted small">
            {product.category}
          </p>

          <div className="mt-auto">
            <h4 className="fw-bold">
              ${product.price}
            </h4>

            <Link
              href={`/products/${product.id}`}
              className="btn btn-dark w-100 mt-2"
            >
              View Product
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}