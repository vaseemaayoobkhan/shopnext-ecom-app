export default function Loading() {
  return (
    <section className="py-5">
      <div className="container text-center">
        <div
          className="spinner-border"
          role="status"
        >
          <span className="visually-hidden">
            Loading...
          </span>
        </div>

        <p className="mt-3 text-muted">
          Loading products...
        </p>
      </div>
    </section>
  );
}