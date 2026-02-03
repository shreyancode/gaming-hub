// components/Carousel.jsx
import { ChevronLeft, ChevronRight } from "lucide-react";

const Carousel = ({ games, currentSlide, nextSlide, prevSlide, addToBag }) => {
  return (
    <div className="carousel">
      <div
        className="carousel-track"
        style={{ transform: `translateX(-${currentSlide * 100}%)` }}
      >
        {games.map(game => (
          <div
            key={game.id}
            className="carousel-slide"
            style={{
              backgroundImage: `linear-gradient(135deg, rgba(26, 35, 50, 0.6), rgba(37, 52, 71, 0.6)), url(${game.image})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          >
            <div className="slide-content">
              <h2 className="slide-title">{game.title}</h2>
              <p className="slide-description">{game.description}</p>
              <div className="slide-actions">
                <button
                  className="order-btn"
                  onClick={() => addToBag && addToBag(game)}
                >
                  ORDER NOW
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="carousel-nav">
        <button className="carousel-btn" onClick={prevSlide}>
          <ChevronLeft />
        </button>
        <button className="carousel-btn" onClick={nextSlide}>
          <ChevronRight />
        </button>
      </div>
    </div>
  );
};

export default Carousel;
