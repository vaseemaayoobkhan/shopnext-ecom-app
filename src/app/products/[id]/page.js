import Link from "next/link";
import AddToCartButton from "@/components/AddToCartButton";

async function getProduct(id) {
  const response = await fetch(
    `https://fakestoreapi.com/products/${id}`,
    {
      cache: "no-store",
    }
  );

  if (!response.ok) {
    throw new Error("Product not found");
  }

  return response.json();
}

export default async function ProductDetailPage({ params }) {
  const { id } = await params;

  const product = await getProduct(id);

  return (
    <section className="py-5">
      <div className="container">
        <Link
          href="/products"
          className="btn btn-outline-dark mb-4"
        >
          ← Back to Products
        </Link>

        <div className="row align-items-center g-5">
          <div className="col-md-6 text-center">
            <div className="product-detail-image">
              <img
                src={product.image}
                alt={product.title}
              />
            </div>
          </div>

          <div className="col-md-6">
            <span className="badge bg-secondary mb-3">
              {product.category}
            </span>

            <h1 className="fw-bold">
              {product.title}
            </h1>

            <div className="my-3">
              ⭐ {product.rating.rate} / 5
              <span className="text-muted ms-2">
                ({product.rating.count} reviews)
              </span>
            </div>

            <h2 className="fw-bold">
              ${product.price}
            </h2>

            <p className="text-muted mt-4">
              {product.description}
            </p>

           <AddToCartButton product={product} />
          </div>
        </div>
      </div>
    </section>
  );
}