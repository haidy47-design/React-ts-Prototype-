import React from "react";
import { Link } from "react-router-dom";
import ProductsPage from "../product/ProductsPage";
import HelmetWrapper from "../../components/common/HelmetWrapper";

export default function HomePage(): React.ReactElement {
  return (
    <>
      <HelmetWrapper title="COTTON Flower Shop" />
      <section className="bg-dark text-white py-5">
        <div className="container">
          <div id="hero" className="carousel slide" data-bs-ride="carousel">
            <div className="carousel-inner rounded shadow-sm overflow-hidden">
              <div className="carousel-item active">
                <img src="https://images.unsplash.com/photo-1470137430626-983a37b8ea46?q=80&w=1200" className="d-block w-100" alt="Hero 1" />
                <div className="carousel-caption d-none d-md-block">
                  <h2 className="display-6 fw-bold">Fresh, Seasonal, Beautiful</h2>
                  <p>Order now and get same-day delivery</p>
                  <Link to="/products" className="btn btn-primary">Shop Now</Link>
                </div>
              </div>
              <div className="carousel-item">
                <img src="https://images.unsplash.com/photo-1501004318641-b39e6451bec6?q=80&w=1200" className="d-block w-100" alt="Hero 2" />
                <div className="carousel-caption d-none d-md-block">
                  <h2 className="display-6 fw-bold">Valentine's Day Offers</h2>
                  <p>10% off selected bouquets</p>
                </div>
              </div>
            </div>
            <button className="carousel-control-prev" type="button" data-bs-target="#hero" data-bs-slide="prev">
              <span className="carousel-control-prev-icon" aria-hidden="true"></span>
              <span className="visually-hidden">Previous</span>
            </button>
            <button className="carousel-control-next" type="button" data-bs-target="#hero" data-bs-slide="next">
              <span className="carousel-control-next-icon" aria-hidden="true"></span>
              <span className="visually-hidden">Next</span>
            </button>
          </div>
        </div>
      </section>

      <section className="container py-4">
        <h3 className="text-center mb-3">Featured Products</h3>
        {/* reuse grid page within home for simplicity */}
        <ProductsPage />
      </section>
    </>
  );
}


