import { Heart, ShoppingBag, Lock } from "lucide-react";

const CategoryGameCard = ({ game, favorites, toggleFavorite, addToBag }) => {
  return (
    <div className="category-game-card">
      {/* Game Image */}
      <img
        src={game.image}
        alt={game.title}
        className="category-game-image"
      />

      {/* Favorite Button */}
      <button
        className={`favorite-btn ${favorites.includes(game.id) ? "active" : ""}`}
        onClick={() => toggleFavorite(game.id)}
        aria-pressed={favorites.includes(game.id)}
        aria-label={favorites.includes(game.id) ? "Remove from favorites" : "Add to favorites"}
        style={{ background: 'rgba(6,12,20,0.8)', color: favorites.includes(game.id) ? '#00d4ff' : '#eaf6ff' }}
      >
        <Heart
          size={20}
          color={favorites.includes(game.id) ? "#00d4ff" : "#eaf6ff"}
          stroke={favorites.includes(game.id) ? "#00d4ff" : "#eaf6ff"}
          fill={favorites.includes(game.id) ? "#00d4ff" : "none"}
        />
      </button>

      {/* Badge */}
      {game.badge && (
        <div className={`game-badge ${game.badge.toLowerCase()}`}>
          {game.badge}
        </div>
      )}

      {/* Info Section */}
      <div className="category-game-info">
        {/* Rating */}
        <div className="game-rating">
          {[...Array(5)].map((_, index) => (
            <span
              key={index}
              className={`star ${index < game.rating ? "" : "empty"}`}
            >
              ★
            </span>
          ))}
        </div>

        {/* Title */}
        <h3 className="category-game-title">{game.title}</h3>

        {/* Pricing */}
        {game.price > 0 ? (
          <>
            <div className="game-pricing">
              {game.discount > 0 && (
                <span className="discount-badge">
                  -{game.discount}%
                </span>
              )}

              {game.discount > 0 && (
                <span className="original-price">
                  ${game.originalPrice.toFixed(2)}
                </span>
              )}

              <span className="current-price">
                ${game.price.toFixed(2)}
              </span>
            </div>

            <button className="add-to-bag-btn" onClick={() => addToBag && addToBag(game)}>
              <Lock size={18} />
              Add to Bag
            </button>
          </>
        ) : (
          <>
            <div className="game-pricing">
              <span className="current-price">FREE</span>
            </div>

            <button className="add-to-bag-btn" onClick={() => addToBag && addToBag(game)}>
              <ShoppingBag size={18} />
              Download
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default CategoryGameCard;
