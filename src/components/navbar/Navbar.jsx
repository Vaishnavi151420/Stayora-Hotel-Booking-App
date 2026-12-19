import "./navbar.css";
import Login from "../login/Login";
import { globalContext } from "../../config/GlobalProvider";
import { CiShoppingCart } from "react-icons/ci";
import { FaUserCircle } from "react-icons/fa";
import { LuHouse } from "react-icons/lu";
import { NavLink } from "react-router-dom";
import { FaHeart } from "react-icons/fa";

export default function Navbar() {
  const { user } = globalContext();

  return (
    <>
      <nav className="navbar navbar-expand-lg ">
        <div className="container p-0">
        
          <NavLink to="/" className="navbar-brand fw-bold fs-3 navbar-title">
            Stayora
          </NavLink>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarMenu"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarMenu">
            <ul className="navbar-nav mx-auto gap-lg-4 fs-5 fw-medium">
              <li className="nav-item">
                <NavLink to="/" className="nav-link">
                  Home
                </NavLink>
              </li>

              <li className="nav-item">
                <NavLink to="/hotel" className="nav-link">
                  Hotels
                </NavLink>
              </li>

              <li className="nav-item">
                <NavLink to="/destination" className="nav-link">
                  Destinations
                </NavLink>
              </li>

              <li className="nav-item">
                <NavLink to="/about" className="nav-link">
                  About Us
                </NavLink>
              </li>
            </ul>

            <NavLink to="/wishlist" className="nav-link">
              <FaHeart className="fs-5 me-3 " />
            </NavLink>
            <NavLink to="/cart" className="nav-link">
              <CiShoppingCart className="fs-4 me-3 " />
            </NavLink>



            {user ? (
              <div className="d-flex align-items-center gap-2">
                <FaUserCircle className="fs-3" />
                <span>{user}</span>
              </div>
            ) : (
              <button
                className="btn rounded-pill px-4 btn-custom fs-6"
                data-bs-toggle="modal"
                data-bs-target="#login"
              >
                Login
              </button>
            )}
          </div>
        </div>
      </nav>

      <Login />
    </>
  );
}
