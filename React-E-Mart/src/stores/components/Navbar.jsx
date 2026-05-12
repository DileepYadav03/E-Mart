
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaShoppingCart, FaHeart } from "react-icons/fa";

import { useCart } from "../context/CartContext";

const Navbar = () => {

  const {cartItems, wishlistItems }= useCart()
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e) => {
    if (e.key === 'Enter' && search.trim()) {
      navigate(`/search?query=${search}`);
    }
  };

  return (
    <div className="navbar-section">

      <div className="navSection">
      <Link to='/emart' className="custom-link">
  <div className="title">
    <h2>E-Mart</h2>
  </div>
</Link>

        <div className="search">
            <input 
              type="text" 
              placeholder="Search..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onKeyDown={handleSearch}
            />
        </div>
        <div className="user">
         <Link to="/login" className="custom-link">
               <div className="user-detail">LogOut</div>
        </Link>
        <Link to="/orders" className="custom-link">
               <div className="user-detail"> My Orders</div>
        </Link>
        </div>
          <Link to= '/wishlist' className="custom-link">
            <div className="cart">
              <FaHeart style={{ color: 'red' }} />
              <span>
                {wishlistItems ? wishlistItems.length : 0}
              </span>
            </div>
          </Link>
          <Link to= '/cart' className="custom-link">
            <div className="cart">
              <FaShoppingCart />
              <span>
                {cartItems.length}
              </span>
            </div>
          </Link>
      </div>
      <div className="subMenu">
        <ul>
          <Link to="/mobiles" className="custom-link">
            <li>Mobiles</li>
          </Link>

          <Link to="/computers" className="custom-link">
            <li>Computers</li>
          </Link>

          <Link to="/watch" className="custom-link">
            <li>Watches</li>
          </Link>

          <Link to="/men" className="custom-link">
            <li>Mens Wear</li>
          </Link>

          <Link to="/woman" className="custom-link">
            <li>Woman Wear</li>
          </Link>

          <Link to="/furniture" className="custom-link">
            <li>Furniture</li>
          </Link>

          <Link to="/kitchen" className="custom-link">
            <li>Kitchen</li>
          </Link>

          <Link to="/fridge" className="custom-link">
            <li>Fridge</li>
          </Link>
          <Link to="/books" className="custom-link">
            <li>Books</li>
          </Link>

          <Link to="/speaker" className="custom-link">
            <li>Speakers</li>
          </Link>

          <Link to="/tv" className="custom-link">
            <li>TV's</li>
          </Link>

          <Link to="/ac" className="custom-link">
            <li>AC</li>
          </Link>
        </ul>
      </div>
    </div >
  );
};

export default Navbar;
