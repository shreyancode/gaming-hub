// components/Promotions.jsx
import GameCard from "./GameCard";

const Promotions = ({ games, favorites, toggleFavorite, addToBag }) => {
  return (
    <>
      <div className="section-header">
        <h2 className="section-title">GAMES ON PROMOTION</h2>
      </div>

      <div className="games-grid">
        {games.map(game => (
          <GameCard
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

export default Promotions;
