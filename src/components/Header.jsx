// components/Header.jsx
import { Heart, ShoppingBag } from "lucide-react";

const Header = ({ favorites = [], bag = [], setActiveNav = () => {} }) => {
  return (
    <div className="header">

      <div className="header-actions">
        <button
          type="button"
          className="icon-btn"
          onClick={() => setActiveNav("library")}
          aria-label="My Library"
        >
          <Heart />
          <span className="badge">{favorites.length}</span>
        </button>

        <button
          type="button"
          className="icon-btn"
          onClick={() => setActiveNav("bag")}
          aria-label="My Bag"
        >
          <ShoppingBag />
          <span className="badge">{bag.length}</span>
        </button>
      </div>
    </div>
  );
};

export default Header; 
