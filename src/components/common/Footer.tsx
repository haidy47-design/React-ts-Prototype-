import React from "react";

// Site footer styled with Bootstrap grid and utilities only
export default function Footer(): React.ReactElement {
  return (
    <footer className="bg-white border-top mt-5">
      <div className="container py-5">
        <div className="row g-4">
          <div className="col-12 col-lg-3">
            <div className="d-flex align-items-center gap-2">
              <div className="rounded-circle bg-secondary text-white d-flex align-items-center justify-content-center" style={{ width: 40, height: 40 }}>C</div>
              <span className="fw-bold">Flower Shop</span>
            </div>
            <p className="text-muted small mt-2 mb-0">Fresh flowers, delivered fast.</p>
          </div>
          <div className="col-6 col-lg-3">
            <h6 className="text-uppercase text-muted small">Quick Menu</h6>
            <ul className="list-unstyled small mb-0">
              <li><a className="text-decoration-none link-dark" href="/">Home</a></li>
              <li><a className="text-decoration-none link-dark" href="/products">Shop</a></li>
              <li><a className="text-decoration-none link-dark" href="/orders">Orders</a></li>
              <li><a className="text-decoration-none link-dark" href="/profile">Profile</a></li>
            </ul>
          </div>
          <div className="col-6 col-lg-3">
            <h6 className="text-uppercase text-muted small">Policy</h6>
            <ul className="list-unstyled small mb-0">
              <li>Shipping & Returns</li>
              <li>Store Policy</li>
              <li>Payment Methods</li>
              <li>FAQ</li>
            </ul>
          </div>
          <div className="col-12 col-lg-3">
            <h6 className="text-uppercase text-muted small">Address</h6>
            <p className="small mb-1">500 Terry Francois St.</p>
            <p className="small mb-1">San Francisco, CA 94158</p>
            <div className="d-flex gap-2 small text-muted">Follow
              <span className="badge text-bg-light">fb</span>
              <span className="badge text-bg-light">ig</span>
            </div>
          </div>
        </div>
        <div className="text-center mt-4 small text-muted">© {new Date().getFullYear()} COTTON. Powered by Vite.</div>
      </div>
    </footer>
  );
}



