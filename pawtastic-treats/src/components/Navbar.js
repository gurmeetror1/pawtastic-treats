import { Link, useNavigate } from "react-router-dom";
import "../styles/Navbar.css";

function Navbar({ searchTerm, setSearchTerm }) {
  const navigate = useNavigate();

  const handleSearchChange = (event) => {
    setSearchTerm(event.target.value);
    navigate("/products");
  };

  return (
    <nav className="navbar">
      <div className="navbar-logo">Pawtastic Treats</div>

      <div className="navbar-links">
        <Link to="/">Home</Link>
        <Link to="/products">Products</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
        <Link to="/cart">Cart</Link>
      </div>

      <div className="navbar-search">
        <span className="search-icon">🔍</span>
        <input
          type="text"
          placeholder="Search products..."
          value={searchTerm}
          onChange={handleSearchChange}
        />
      </div>
    </nav>
  );
}

export default Navbar;