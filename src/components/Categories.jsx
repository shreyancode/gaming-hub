// components/Categories.jsx
import CategoryGameCard from "./CategoryGameCard";
import { Search } from "lucide-react";

const Categories = ({
  categories,
  activeCategory,
  setActiveCategory,
  searchQuery,
  setSearchQuery,
  games,
  favorites,
  toggleFavorite,
  addToBag
}) => {
  return (
    <>
      <div className="categories-header">
        <div className="category-filters">
          {categories.map(cat => (
            <button
              key={cat}
              className={`category-btn ${activeCategory === cat ? "active" : ""}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="search-box">
          <Search className="search-icon" />
          <input
            className="search-input"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder="Search"
          />
        </div>
      </div>

      <div className="games-grid">
        {games.map(game => (
          <CategoryGameCard
            key={game.id}
            game={game}
            favorites={favorites}
            toggleFavorite={toggleFavorite}
            addToBag={addToBag}
          />
        ))}
      </div>
    </>
  );
};

export default Categories;
