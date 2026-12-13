export default function AboutPage() {
  return (
    <section className="py-5">
      <div className="container">
        <div className="text-center mb-5">
          <span className="badge bg-dark mb-3">
            About ShopNext
          </span>

          <h1 className="display-5 fw-bold">
            Making online shopping simple
          </h1>

          <p className="lead text-muted mt-3">
            We are building a modern shopping experience
            that makes discovering and buying products simple.
          </p>
        </div>

        <div className="row g-4 align-items-center">
          <div className="col-lg-6">
            <div className="about-icon-box">
              <i className="bi bi-shop"></i>
            </div>
          </div>

          <div className="col-lg-6">
            <h2 className="fw-bold mb-3">
              Who We Are
            </h2>

            <p className="text-muted">
              ShopNext is a demo e-commerce platform built
              with Next.js. Our goal is to demonstrate how
              modern web technologies can be used to create
              fast, responsive and user-friendly applications.
            </p>

            <p className="text-muted">
              From browsing products to managing a shopping
              cart, every part of the application is designed
              to provide a smooth shopping experience.
            </p>

            <div className="row mt-4">
              <div className="col-6">
                <h3 className="fw-bold">100+</h3>
                <p className="text-muted">
                  Products
                </p>
              </div>

              <div className="col-6">
                <h3 className="fw-bold">24/7</h3>
                <p className="text-muted">
                  Support
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="row g-4 mt-5">
          <div className="col-md-4">
            <div className="feature-card text-center">
              <i className="bi bi-lightning-charge"></i>

              <h4>Fast</h4>

              <p className="text-muted">
                Built using modern web technologies for
                a fast experience.
              </p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="feature-card text-center">
              <i className="bi bi-phone"></i>

              <h4>Responsive</h4>

              <p className="text-muted">
                Designed to work across desktop, tablet
                and mobile devices.
              </p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="feature-card text-center">
              <i className="bi bi-heart"></i>

              <h4>User Focused</h4>

              <p className="text-muted">
                Every feature is designed with the user
                experience in mind.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}