// components/Sidebar.jsx
import { Home, Layers, Library, ShoppingBag } from "lucide-react";

const Sidebar = ({ activeNav, setActiveNav }) => {
  return (
    <div className="sidebar">
      <button className="logo" onClick={() => setActiveNav("home")} aria-label="Home">
        <div className="logo-icon">🎮</div>
        <span>PLAY</span>
      </button>

      <div className="nav-menu">
        {[
          { id: "home", icon: <Home />, label: "Home" },
          { id: "categories", icon: <Layers />, label: "Categories" },
          { id: "library", icon: <Library />, label: "My Library" },
          { id: "bag", icon: <ShoppingBag />, label: "My Bag" }
        ].map(item => (
          <button
            key={item.id}
            className={`nav-item ${activeNav === item.id ? "active" : ""}`}
            onClick={() => setActiveNav(item.id)}
          >
            {item.icon}
            <span>{item.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default Sidebar;
