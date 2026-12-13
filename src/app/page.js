import Link from "next/link";
import ProductCard from "@/components/ProductCard";

async function getFeaturedProducts() {
  const response = await fetch(
    "https://fakestoreapi.com/products?limit=4",
    {
      cache: "no-store",
    }
  );

  if (!response.ok) {
    throw new Error("Failed to fetch products");
  }

  return response.json();
}

export default async function Home() {
  const products = await getFeaturedProducts();

  return (
    <>
      <section className="hero-section">
        <div className="container">
          <div className="row align-items-center min-vh-75">
            <div className="col-lg-6">
              <span className="badge bg-dark mb-3">
                Welcome to ShopNext
              </span>

              <h1 className="display-3 fw-bold">
                Everything you need,
                <br />
                all in one place.
              </h1>

              <p className="lead text-secondary mt-4">
                Discover quality products at amazing
                prices. Shop easily with our modern
                e-commerce experience.
              </p>

              <div className="mt-4">
                <Link
                  href="/products"
                  className="btn btn-dark btn-lg me-3"
                >
                  Shop Now
                </Link>

                <Link
                  href="/about"
                  className="btn btn-outline-dark btn-lg"
                >
                  Learn More
                </Link>
              </div>
            </div>

            <div className="col-lg-6 text-center mt-5 mt-lg-0">
              <div className="hero-card">
                <i className="bi bi-bag-heart-fill"></i>

                <h2 className="mt-3">
                  Shop Smart
                </h2>

                <p>
                  Simple. Fast. Reliable.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-5">
        <div className="container">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <div>
              <h2 className="fw-bold mb-1">
                Featured Products
              </h2>

              <p className="text-muted">
                Check out some of our popular products.
              </p>
            </div>

            <Link
              href="/products"
              className="btn btn-outline-dark"
            >
              View All
            </Link>
          </div>

          <div className="row row-cols-1 row-cols-md-2 row-cols-lg-4 g-4">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="py-5">
        <div className="container">
          <h2 className="text-center fw-bold mb-5">
            Why Shop With Us?
          </h2>

          <div className="row g-4">
            <div className="col-md-4">
              <div className="feature-card text-center">
                <i className="bi bi-truck"></i>

                <h4>Fast Delivery</h4>

                <p>
                  Get your orders delivered quickly
                  and safely.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="feature-card text-center">
                <i className="bi bi-shield-check"></i>

                <h4>Secure Shopping</h4>

                <p>
                  Your shopping experience is safe
                  and reliable.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="feature-card text-center">
                <i className="bi bi-headset"></i>

                <h4>Customer Support</h4>

                <p>
                  We're here to help whenever you
                  need us.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}