// import React from "react";
// import { Link, NavLink } from "react-router-dom";
// import { useAppSelector, useAppDispatch } from "../../features/hooks";
// import { logout } from "../../features/auth/authSlice";

// // Top navigation bar using Bootstrap only
// export default function Navbar(): React.ReactElement {
//   const dispatch = useAppDispatch();
//   const { token, user } = useAppSelector((s) => s.auth);
//   const cartCount = useAppSelector((s) => s.cart.items.length);

//   return (
//     <nav className="navbar navbar-expand-lg navbar-light bg-white border-bottom sticky-top">
//       <div className="container">
//         <Link to="/" className="navbar-brand fw-bold text-uppercase">COTTON</Link>
//         <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mainNav">
//           <span className="navbar-toggler-icon"></span>
//         </button>
//         <div id="mainNav" className="collapse navbar-collapse">
//           <ul className="navbar-nav me-auto mb-2 mb-lg-0">
//             <li className="nav-item"><NavLink to="/" className="nav-link">Home</NavLink></li>
//             <li className="nav-item"><NavLink to="/products" className="nav-link">Shop</NavLink></li>
//             <li className="nav-item"><NavLink to="/orders" className="nav-link">Orders</NavLink></li>
//           </ul>
//           <ul className="navbar-nav ms-auto align-items-lg-center">
//             <li className="nav-item me-3">
//               <NavLink to="/cart" className="btn btn-outline-secondary position-relative">
//                 Cart
//                 <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
//                   {cartCount}
//                 </span>
//               </NavLink>
//             </li>
//             {token ? (
//               <>
//                 <span className="navbar-text me-2">Hi, {user?.name ?? "User"}</span>
//                 <button className="btn btn-link" onClick={() => dispatch(logout())}>Logout</button>
//               </>
//             ) : (
//               <>
//                 <NavLink to="/login" className="btn btn-outline-primary me-2">Login</NavLink>
//                 <NavLink to="/signup" className="btn btn-primary">Sign Up</NavLink>
//               </>
//             )}
//           </ul>
//         </div>
//       </div>
//     </nav>
//   );
// }


import React from "react";
import { Link, NavLink } from "react-router-dom";
import { useAppSelector, useAppDispatch } from "../../features/hooks";
import { logout } from "../../features/auth/authSlice";
import styles from "../../css/Navbar.module.css";

export default function Navbar(): React.ReactElement {
  const dispatch = useAppDispatch();
  const { token, user } = useAppSelector((s) => s.auth);
  const cartCount = useAppSelector((s) => s.cart.items.length);

  return (
    <>
      {/* 🔹 Top Promo Bar */}
      <div className="bg-maroon text-white text-center py-1 small fw-semibold">
        Valentine’s Day Promotions Shop Now <span className="ms-1">♡</span>
      </div>

      {/* 🔹 Main Navbar */}
      <nav className="navbar navbar-expand-lg navbar-light bg-white border-bottom sticky-top shadow-sm">
        <div className="container">
          {/* Brand */}
          <Link to="/" className="navbar-brand fw-bold fs-5 text-maroon">
            C
          </Link>

          {/* Toggle Button */}
          <button
            className="navbar-toggler border-0"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#mainNav"
            aria-controls="mainNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          {/* Navbar Content */}
          <div className="collapse navbar-collapse" id="mainNav">
            {/* Center Nav Links */}
            <ul className="navbar-nav mx-auto mb-2 mb-lg-0">
              <li className="nav-item">
                <NavLink to="/" className="nav-link px-3 text-dark">
                  Home
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink to="/products" className="nav-link px-3 text-dark">
                  Shop
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink to="/about" className="nav-link px-3 text-dark">
                  About
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink to="/contact" className="nav-link px-3 text-dark">
                  Contact
                </NavLink>
              </li>
            </ul>

            {/* Right Side */}
            <ul className="navbar-nav ms-lg-auto align-items-lg-center">
              {/* User Section */}
              <li className="nav-item dropdown">
                {token ? (
                  <>
                    <a
                      href="#!"
                      className="nav-link dropdown-toggle text-dark"
                      id="userDropdown"
                      role="button"
                      data-bs-toggle="dropdown"
                      aria-expanded="false"
                    >
                      Hi, {user?.name ?? "User"}
                    </a>
                    <ul
                      className="dropdown-menu dropdown-menu-end shadow-sm"
                      aria-labelledby="userDropdown"
                    >
                      <li>
                        <NavLink to="/profile" className="dropdown-item">
                          Profile Details
                        </NavLink>
                      </li>
                      <li>
                        <NavLink to="/reset-password" className="dropdown-item">
                          Reset Password
                        </NavLink>
                      </li>
                      <li>
                        <button
                          className="dropdown-item text-danger"
                          onClick={() => dispatch(logout())}
                        >
                          Logout
                        </button>
                      </li>
                    </ul>
                  </>
                ) : (
                  <NavLink to="/login" className="nav-link text-dark">
                    Login
                  </NavLink>
                )}
              </li>

              {/* Cart Button */}
              <li className="nav-item ms-lg-3">
                <NavLink
                  to="/cart"
                  className="btn btn-outline-maroon position-relative"
                >
                  Cart
                  <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                    {cartCount}
                  </span>
                </NavLink>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </>
  );
}
