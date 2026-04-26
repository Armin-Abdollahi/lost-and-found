import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">

      <div className="nav-left">
        <Link to="/" className="logo">
          یافت‌شو
        </Link>
      </div>

      <div className="nav-center">
        <input
          type="text"
          placeholder="جستجوی اشیاء گمشده..."
          className="search-box"
        />
      </div>

      <div className="nav-right">
        <Link to="/" className="nav-link">
          خانه
        </Link>

        <Link to="/add" className="add-btn">
          ثبت آیتم
        </Link>
      </div>

    </nav>
  );
}

export default Navbar;
