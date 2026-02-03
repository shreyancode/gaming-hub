import { Heart } from "lucide-react";
import { allGames } from "../../data/games";

const Library = ({ favorites }) => {
  const libraryGames = allGames.filter(game =>
    favorites.includes(game.id)
  );

  return (
    <div className="library-page">
      <h2 className="page-title">My Library</h2>

      {libraryGames.length === 0 ? (
        <p className="empty-text">
          You don’t own any games yet.
        </p>
      ) : (
        <div className="games-grid">
          {libraryGames.map(game => (
            <div key={game.id} className="game-card">
              <img src={game.image} alt={game.title} />

              <div className="game-info">
                <h3>{game.title}</h3>
                <span className="game-category">
                  {game.category}
                </span>
              </div>

              <Heart className="owned-icon" />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Library;
