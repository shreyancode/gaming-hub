import { useState } from "react";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import Carousel from "./components/Carousel";
import Promotions from "./components/Promotions";
import Categories from "./components/Categories";
import Library from "./components/pages/Library";
import Bag from "./components/pages/Bag";
import Toast from "./components/Toast";
import { carouselGames, allGames } from "./data/games";

const GamingWebsite = () => {
    const [bag, setBag] = useState([]);
    const [toast, setToast] = useState(null);

    const showToast = (message, type = "success") => {
      console.log("showToast called:", message, type);
      setToast({ message, type });
    };

    const clearToast = () => {
      console.log("clearToast called");
      setToast(null);
    };

  const [activeNav, setActiveNav] = useState("home");
  const [currentSlide, setCurrentSlide] = useState(0);
  const [favorites, setFavorites] = useState([]);
  const [activeCategory, setActiveCategory] = useState("ALL");
  const [searchQuery, setSearchQuery] = useState("");

  const toggleFavorite = id =>
    setFavorites(prev =>
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );

const addToBag = game => {
  const gameToAdd = {
    ...game,
    price: typeof game.price === "number" ? game.price : 0,
    originalPrice: typeof game.originalPrice === "number" ? game.originalPrice : (typeof game.price === "number" ? game.price : 0),
    discount: typeof game.discount === "number" ? game.discount : 0,
  };

  setBag(prev => {
    if (prev.find(item => item.id === gameToAdd.id)) {
      showToast(`${gameToAdd.title} is already in your bag.`, "info");
      return prev;
    }

    showToast(`${gameToAdd.title} added to bag.`, "success");
    return [...prev, gameToAdd];
  });
};

const removeFromBag = id => {
  setBag(prev => {
    const found = prev.find(item => item.id === id);
    if (!found) return prev;
    showToast(`${found.title} removed from bag.`, "warning");
    return prev.filter(item => item.id !== id);
  });
};

const checkout = () => {
  const total = bag.reduce((sum, g) => sum + (g.price || 0), 0);
  if (bag.length === 0) {
    showToast("Your bag is empty.", "info");
    return;
  }

  showToast(`Checkout successful — Total $${total.toFixed(2)}`, "success");
  setBag([]);
};

  const filteredGames = allGames.filter(game =>
    (activeCategory === "ALL" || game.category === activeCategory) &&
    game.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="app">
      <Sidebar activeNav={activeNav} setActiveNav={setActiveNav} />

      <div className="main-content">
        <Header favorites={favorites} bag={bag} setActiveNav={setActiveNav} />

        {activeNav === "home" && (
          <>
            <Carousel
              games={carouselGames}
              currentSlide={currentSlide}
              nextSlide={() => setCurrentSlide((currentSlide + 1) % carouselGames.length)}
              prevSlide={() =>
                setCurrentSlide((currentSlide - 1 + carouselGames.length) % carouselGames.length)
              }
              addToBag={addToBag}
            />
          <Promotions
  games={allGames.slice(0, 4)}
  favorites={favorites}
  toggleFavorite={toggleFavorite}
  addToBag={addToBag}
/>

          </>
        )}

        {activeNav === "categories" && (
          <Categories
  categories={["ALL", "RPG", "MOBA", "BATTLE", "RACING", "FIGHTING"]}
  activeCategory={activeCategory}
  setActiveCategory={setActiveCategory}
  searchQuery={searchQuery}
  setSearchQuery={setSearchQuery}
  games={filteredGames}
  favorites={favorites}
  toggleFavorite={toggleFavorite}
  addToBag={addToBag}
/>

        )}

       {activeNav === "library" && <Library favorites={favorites} />}

       {activeNav === "bag" && <Bag bag={bag} removeFromBag={removeFromBag} checkout={checkout} />}

      </div>

      <Toast toast={toast} clearToast={clearToast} />
    </div>
  );
};

export default GamingWebsite;
