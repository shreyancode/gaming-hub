import React, { useState } from 'react';
import { Heart, ShoppingBag, Home, Layers, Library, ChevronLeft, ChevronRight, User, Settings, Search, Lock } from 'lucide-react';

const GamingWebsite = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [favorites, setFavorites] = useState([]);
  const [activeNav, setActiveNav] = useState('home');
  const [activeCategory, setActiveCategory] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  const carouselGames = [
    {
      id: 1,
      title: "League of Legends",
      description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Odio non nobis, molestiae nam quod qui",
      image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800&h=400&fit=crop",
      gradient: "from-teal-500/30 to-purple-600/30"
    },
    {
      id: 2,
      title: "Valorant",
      description: "Experience tactical 5v5 character-based shooter gameplay with unique agent abilities",
      image: "https://images.unsplash.com/photo-1552820728-8b83bb6b773f?w=800&h=400&fit=crop",
      gradient: "from-red-500/30 to-orange-600/30"
    },
    {
      id: 3,
      title: "Overwatch 2",
      description: "Team-based action game where heroes do battle across the globe",
      image: "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=800&h=400&fit=crop",
      gradient: "from-blue-500/30 to-cyan-600/30"
    }
  ];

  const allGames = [
    {
      id: 1,
      title: "King of Fighters XV",
      image: "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=400&h=250&fit=crop",
      category: "FIGHTING",
      rating: 3,
      originalPrice: 65.60,
      price: 52.48,
      discount: 20,
      badge: "Entry"
    },
    {
      id: 2,
      title: "Street Fighter 6",
      image: "https://images.unsplash.com/photo-1552820728-8b83bb6b773f?w=400&h=250&fit=crop",
      category: "FIGHTING",
      rating: 5,
      originalPrice: 59.99,
      price: 47.99,
      discount: 20,
      badge: "Hot"
    },
    {
      id: 3,
      title: "Tekken 8",
      image: "https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=400&h=250&fit=crop",
      category: "FIGHTING",
      rating: 4,
      originalPrice: 69.99,
      price: 55.99,
      discount: 20,
      badge: "New"
    },
    {
      id: 4,
      title: "Final Fantasy XVI",
      image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=400&h=250&fit=crop",
      category: "RPG",
      rating: 5,
      originalPrice: 69.99,
      price: 55.99,
      discount: 20,
      badge: "Entry"
    },
    {
      id: 5,
      title: "Elden Ring",
      image: "https://images.unsplash.com/photo-1552820728-8b83bb6b773f?w=400&h=250&fit=crop",
      category: "RPG",
      rating: 5,
      originalPrice: 59.99,
      price: 47.99,
      discount: 20,
      badge: "Hot"
    },
    {
      id: 6,
      title: "Baldur's Gate 3",
      image: "https://images.unsplash.com/photo-1560253023-3ec5d502959f?w=400&h=250&fit=crop",
      category: "RPG",
      rating: 5,
      originalPrice: 59.99,
      price: 47.99,
      discount: 20,
      badge: "Entry"
    },
    {
      id: 7,
      title: "Mobile Legends",
      image: "https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=400&h=250&fit=crop",
      category: "MOBA",
      rating: 4,
      originalPrice: 0,
      price: 0,
      discount: 0,
      badge: "Free"
    },
    {
      id: 8,
      title: "Dota 2",
      image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=400&h=250&fit=crop",
      category: "MOBA",
      rating: 4,
      originalPrice: 0,
      price: 0,
      discount: 0,
      badge: "Free"
    },
    {
      id: 9,
      title: "Call of Duty: Warzone",
      image: "https://images.unsplash.com/photo-1552820728-8b83bb6b773f?w=400&h=250&fit=crop",
      category: "BATTLE",
      rating: 4,
      originalPrice: 0,
      price: 0,
      discount: 0,
      badge: "Free"
    },
    {
      id: 10,
      title: "Apex Legends",
      image: "https://images.unsplash.com/photo-1560253023-3ec5d502959f?w=400&h=250&fit=crop",
      category: "BATTLE",
      rating: 4,
      originalPrice: 0,
      price: 0,
      discount: 0,
      badge: "Free"
    },
    {
      id: 11,
      title: "Forza Horizon 5",
      image: "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=400&h=250&fit=crop",
      category: "RACING",
      rating: 5,
      originalPrice: 59.99,
      price: 47.99,
      discount: 20,
      badge: "Hot"
    },
    {
      id: 12,
      title: "Gran Turismo 7",
      image: "https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=400&h=250&fit=crop",
      category: "RACING",
      rating: 4,
      originalPrice: 69.99,
      price: 55.99,
      discount: 20,
      badge: "Entry"
    }
  ];

  const promotionGames = allGames.slice(0, 4);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % carouselGames.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + carouselGames.length) % carouselGames.length);
  };

  const toggleFavorite = (gameId) => {
    setFavorites(prev => 
      prev.includes(gameId) 
        ? prev.filter(id => id !== gameId)
        : [...prev, gameId]
    );
  };

  const categories = ['ALL', 'RPG', 'MOBA', 'BATTLE', 'RACING', 'FIGHTING'];

  const filteredGames = allGames.filter(game => {
    const matchesCategory = activeCategory === 'ALL' || game.category === activeCategory;
    const matchesSearch = game.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         game.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="app">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800&display=swap');

        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        body {
          font-family: 'Poppins', sans-serif;
          background: #1a2332;
          color: #ffffff;
          overflow-x: hidden;
        }

        .app {
          display: flex;
          min-height: 100vh;
          background: linear-gradient(135deg, #1a2332 0%, #253447 100%);
        }

        /* Sidebar */
        .sidebar {
          width: 280px;
          background: rgba(21, 30, 45, 0.95);
          padding: 2rem 1.5rem;
          display: flex;
          flex-direction: column;
          gap: 3rem;
          position: fixed;
          height: 100vh;
          left: 0;
          top: 0;
          z-index: 100;
          border-right: 1px solid rgba(255, 255, 255, 0.05);
        }

        .logo {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          font-size: 2rem;
          font-weight: 800;
          color: #ffffff;
          letter-spacing: 0.5px;
        }

        .logo-icon {
          width: 45px;
          height: 45px;
          background: linear-gradient(135deg, #00d4ff 0%, #0099ff 100%);
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 4px 15px rgba(0, 153, 255, 0.3);
        }

        .nav-menu {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
          flex: 1;
        }

        .nav-item {
          display: flex;
          align-items: center;
          gap: 1rem;
          padding: 1rem 1.25rem;
          border-radius: 12px;
          cursor: pointer;
          transition: all 0.3s ease;
          font-size: 1rem;
          font-weight: 500;
          color: #8892ab;
          background: transparent;
          border: none;
          width: 100%;
          text-align: left;
        }

        .nav-item:hover {
          background: rgba(255, 255, 255, 0.05);
          color: #ffffff;
        }

        .nav-item.active {
          background: linear-gradient(135deg, rgba(0, 212, 255, 0.15), rgba(0, 153, 255, 0.15));
          color: #00d4ff;
          box-shadow: 0 0 20px rgba(0, 153, 255, 0.2);
        }

        .nav-item svg {
          width: 22px;
          height: 22px;
        }

        .social-links {
          display: flex;
          gap: 1rem;
          padding-top: 1rem;
          border-top: 1px solid rgba(255, 255, 255, 0.1);
        }

        .social-icon {
          width: 40px;
          height: 40px;
          border-radius: 10px;
          background: rgba(255, 255, 255, 0.05);
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.3s ease;
          color: #8892ab;
          text-decoration: none;
          font-size: 1.2rem;
        }

        .social-icon:hover {
          background: rgba(0, 212, 255, 0.15);
          color: #00d4ff;
          transform: translateY(-2px);
        }

        /* Main Content */
        .main-content {
          margin-left: 280px;
          flex: 1;
          padding: 2rem 3rem;
        }

        /* Header */
        .header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 3rem;
        }

        .filter-btn {
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.1);
          padding: 0.75rem 1.25rem;
          border-radius: 10px;
          color: #ffffff;
          cursor: pointer;
          transition: all 0.3s ease;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .filter-btn:hover {
          background: rgba(255, 255, 255, 0.1);
          border-color: rgba(0, 212, 255, 0.3);
        }

        .header-actions {
          display: flex;
          align-items: center;
          gap: 1.5rem;
        }

        .icon-btn {
          width: 50px;
          height: 50px;
          border-radius: 12px;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.1);
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.3s ease;
          position: relative;
          color: #ffffff;
        }

        .icon-btn:hover {
          background: rgba(0, 212, 255, 0.1);
          border-color: rgba(0, 212, 255, 0.3);
        }

        .badge {
          position: absolute;
          top: -5px;
          right: -5px;
          background: linear-gradient(135deg, #00d4ff, #0099ff);
          width: 22px;
          height: 22px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.7rem;
          font-weight: 700;
          box-shadow: 0 2px 10px rgba(0, 153, 255, 0.5);
        }

        .user-profile {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          padding: 0.5rem 1rem;
          background: rgba(255, 255, 255, 0.05);
          border-radius: 12px;
          cursor: pointer;
          transition: all 0.3s ease;
          border: 1px solid rgba(255, 255, 255, 0.1);
        }

        .user-profile:hover {
          background: rgba(255, 255, 255, 0.08);
        }

        .user-avatar {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background: linear-gradient(135deg, #ffd700, #ffed4e);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.2rem;
        }

        .user-info {
          display: flex;
          flex-direction: column;
          gap: 0.1rem;
        }

        .user-name {
          font-weight: 600;
          font-size: 0.9rem;
        }

        .user-status {
          font-size: 0.75rem;
          color: #8892ab;
        }

        /* Carousel */
        .carousel {
          position: relative;
          height: 450px;
          border-radius: 20px;
          overflow: hidden;
          margin-bottom: 4rem;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.4);
        }

        .carousel-track {
          display: flex;
          height: 100%;
          transition: transform 0.6s cubic-bezier(0.4, 0, 0.2, 1);
          transform: translateX(${-currentSlide * 100}%);
        }

        .carousel-slide {
          min-width: 100%;
          height: 100%;
          position: relative;
          display: flex;
          align-items: center;
          padding: 4rem;
          background: linear-gradient(135deg, rgba(26, 35, 50, 0.9), rgba(37, 52, 71, 0.9));
        }

        .carousel-slide::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: url('data:image/svg+xml,<svg width="100" height="100" xmlns="http://www.w3.org/2000/svg"><defs><pattern id="grid" width="50" height="50" patternUnits="userSpaceOnUse"><path d="M 50 0 L 0 0 0 50" fill="none" stroke="rgba(255,255,255,0.03)" stroke-width="1"/></pattern></defs><rect width="100%" height="100%" fill="url(%23grid)"/></svg>');
          opacity: 0.5;
        }

        .slide-content {
          position: relative;
          z-index: 2;
          max-width: 600px;
        }

        .slide-title {
          font-size: 3.5rem;
          font-weight: 800;
          margin-bottom: 1rem;
          background: linear-gradient(135deg, #ffffff 0%, #00d4ff 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          line-height: 1.2;
        }

        .slide-description {
          font-size: 1.1rem;
          color: #b0b8cc;
          margin-bottom: 2rem;
          line-height: 1.6;
        }

        .slide-actions {
          display: flex;
          gap: 1rem;
          align-items: center;
        }

        .order-btn {
          padding: 1rem 2.5rem;
          background: linear-gradient(135deg, #00d4ff, #0099ff);
          border: none;
          border-radius: 12px;
          color: #ffffff;
          font-weight: 600;
          font-size: 1rem;
          cursor: pointer;
          transition: all 0.3s ease;
          box-shadow: 0 10px 30px rgba(0, 153, 255, 0.3);
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .order-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 15px 40px rgba(0, 153, 255, 0.4);
        }

        .play-btn {
          width: 60px;
          height: 60px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(10px);
          border: 2px solid rgba(255, 255, 255, 0.2);
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.3s ease;
          color: #ffffff;
        }

        .play-btn:hover {
          background: rgba(255, 255, 255, 0.2);
          transform: scale(1.1);
        }

        .carousel-nav {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          width: 100%;
          display: flex;
          justify-content: space-between;
          padding: 0 2rem;
          pointer-events: none;
          z-index: 10;
        }

        .carousel-btn {
          width: 50px;
          height: 50px;
          border-radius: 12px;
          background: rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.2);
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.3s ease;
          pointer-events: all;
          color: #ffffff;
        }

        .carousel-btn:hover {
          background: rgba(0, 212, 255, 0.2);
          border-color: rgba(0, 212, 255, 0.4);
        }

        /* Promotions Section */
        .section-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 2rem;
        }

        .section-title {
          font-size: 1.8rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 1px;
        }

        .view-more {
          color: #00d4ff;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .view-more:hover {
          gap: 0.75rem;
        }

        .games-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
          gap: 2rem;
        }

        .game-card {
          position: relative;
          border-radius: 16px;
          overflow: hidden;
          cursor: pointer;
          transition: all 0.4s ease;
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(255, 255, 255, 0.05);
        }

        .game-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.4);
          border-color: rgba(0, 212, 255, 0.3);
        }

        .game-image {
          width: 100%;
          height: 200px;
          object-fit: cover;
          display: block;
          background: linear-gradient(135deg, #2a3f5f 0%, #1a2740 100%);
        }

        .favorite-btn {
          position: absolute;
          top: 1rem;
          right: 1rem;
          width: 40px;
          height: 40px;
          border-radius: 10px;
          background: rgba(0, 0, 0, 0.5);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.1);
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.3s ease;
          z-index: 5;
        }

        .favorite-btn:hover {
          background: rgba(0, 0, 0, 0.7);
          transform: scale(1.1);
        }

        .favorite-btn.active {
          background: rgba(0, 212, 255, 0.2);
          border-color: #00d4ff;
        }

        .favorite-btn svg {
          width: 20px;
          height: 20px;
        }

        .favorite-btn.active svg {
          fill: #00d4ff;
          stroke: #00d4ff;
        }

        .game-info {
          padding: 1.25rem;
        }

        .game-title {
          font-size: 1.1rem;
          font-weight: 600;
          color: #ffffff;
        }

        /* Categories Page */
        .categories-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 2rem;
        }

        .category-filters {
          display: flex;
          gap: 1rem;
          flex-wrap: wrap;
        }

        .category-btn {
          padding: 0.75rem 1.75rem;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 10px;
          color: #8892ab;
          font-weight: 600;
          font-size: 0.95rem;
          cursor: pointer;
          transition: all 0.3s ease;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .category-btn:hover {
          background: rgba(255, 255, 255, 0.08);
          border-color: rgba(0, 212, 255, 0.3);
          color: #ffffff;
        }

        .category-btn.active {
          background: linear-gradient(135deg, rgba(0, 212, 255, 0.2), rgba(0, 153, 255, 0.2));
          border-color: #00d4ff;
          color: #00d4ff;
          box-shadow: 0 0 20px rgba(0, 153, 255, 0.3);
        }

        .search-box {
          position: relative;
          width: 300px;
        }

        .search-input {
          width: 100%;
          padding: 0.75rem 1rem 0.75rem 3rem;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 10px;
          color: #ffffff;
          font-size: 0.95rem;
          transition: all 0.3s ease;
        }

        .search-input::placeholder {
          color: #8892ab;
        }

        .search-input:focus {
          outline: none;
          background: rgba(255, 255, 255, 0.08);
          border-color: rgba(0, 212, 255, 0.4);
          box-shadow: 0 0 20px rgba(0, 153, 255, 0.2);
        }

        .search-icon {
          position: absolute;
          left: 1rem;
          top: 50%;
          transform: translateY(-50%);
          color: #8892ab;
          pointer-events: none;
        }

        .category-game-card {
          position: relative;
          border-radius: 16px;
          overflow: hidden;
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(255, 255, 255, 0.05);
          transition: all 0.4s ease;
        }

        .category-game-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.4);
          border-color: rgba(0, 212, 255, 0.3);
        }

        .category-game-image {
          width: 100%;
          height: 280px;
          object-fit: cover;
          display: block;
          background: linear-gradient(135deg, #2a3f5f 0%, #1a2740 100%);
        }

        .game-badge {
          position: absolute;
          top: 1rem;
          left: 1rem;
          padding: 0.5rem 1rem;
          background: rgba(0, 212, 255, 0.9);
          backdrop-filter: blur(10px);
          border-radius: 8px;
          font-weight: 600;
          font-size: 0.85rem;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          z-index: 5;
        }

        .game-badge.hot {
          background: linear-gradient(135deg, #ff6b6b, #ff5252);
        }

        .game-badge.new {
          background: linear-gradient(135deg, #00ff88, #00cc6a);
        }

        .game-badge.free {
          background: linear-gradient(135deg, #ffd700, #ffed4e);
          color: #1a2332;
        }

        .category-game-info {
          padding: 1.5rem;
        }

        .game-rating {
          display: flex;
          gap: 0.25rem;
          margin-bottom: 0.75rem;
        }

        .star {
          color: #00d4ff;
          font-size: 1.1rem;
        }

        .star.empty {
          color: rgba(255, 255, 255, 0.2);
        }

        .category-game-title {
          font-size: 1.25rem;
          font-weight: 700;
          color: #ffffff;
          margin-bottom: 1rem;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .game-pricing {
          display: flex;
          align-items: center;
          gap: 1rem;
          margin-bottom: 1rem;
        }

        .discount-badge {
          background: #ff3366;
          padding: 0.35rem 0.75rem;
          border-radius: 8px;
          font-weight: 700;
          font-size: 0.9rem;
        }

        .original-price {
          color: #8892ab;
          text-decoration: line-through;
          font-size: 0.95rem;
        }

        .current-price {
          color: #00ff88;
          font-weight: 700;
          font-size: 1.5rem;
        }

        .add-to-bag-btn {
          width: 100%;
          padding: 0.75rem;
          background: linear-gradient(135deg, #00d4ff, #0099ff);
          border: none;
          border-radius: 10px;
          color: #ffffff;
          font-weight: 600;
          font-size: 0.95rem;
          cursor: pointer;
          transition: all 0.3s ease;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .add-to-bag-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 25px rgba(0, 153, 255, 0.4);
        }

        .add-to-bag-btn svg {
          width: 18px;
          height: 18px;
        }

        @media (max-width: 1024px) {
          .sidebar {
            width: 80px;
            padding: 2rem 1rem;
          }

          .main-content {
            margin-left: 80px;
          }

          .logo span, .nav-item span {
            display: none;
          }

          .nav-item {
            justify-content: center;
          }

          .social-links {
            flex-direction: column;
          }

          .search-box {
            width: 200px;
          }

          .category-filters {
            overflow-x: auto;
          }
        }

        @media (max-width: 768px) {
          .games-grid {
            grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
            gap: 1rem;
          }

          .slide-title {
            font-size: 2rem;
          }

          .carousel {
            height: 350px;
          }

          .carousel-slide {
            padding: 2rem;
          }

          .categories-header {
            flex-direction: column;
            gap: 1rem;
            align-items: flex-start;
          }

          .search-box {
            width: 100%;
          }
        }
      `}</style>

      {/* Sidebar */}
      <div className="sidebar">
        <div className="logo">
          <div className="logo-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="2" y="6" width="20" height="12" rx="2"/>
              <path d="M6 12h4m4 0h4M8 8v8"/>
            </svg>
          </div>
          <span>PLAY</span>
        </div>

        <div className="nav-menu">
          <button 
            className={`nav-item ${activeNav === 'home' ? 'active' : ''}`}
            onClick={() => setActiveNav('home')}
          >
            <Home />
            <span>Home</span>
          </button>
          <button 
            className={`nav-item ${activeNav === 'categories' ? 'active' : ''}`}
            onClick={() => setActiveNav('categories')}
          >
            <Layers />
            <span>Categories</span>
          </button>
          <button 
            className={`nav-item ${activeNav === 'library' ? 'active' : ''}`}
            onClick={() => setActiveNav('library')}
          >
            <Library />
            <span>My Library</span>
          </button>
          <button 
            className={`nav-item ${activeNav === 'bag' ? 'active' : ''}`}
            onClick={() => setActiveNav('bag')}
          >
            <ShoppingBag />
            <span>My Bag</span>
          </button>
        </div>

        <div className="social-links">
          <a href="#" className="social-icon">𝕏</a>
          <a href="#" className="social-icon">▶</a>
          <a href="#" className="social-icon">⚡</a>
        </div>
      </div>

      {/* Main Content */}
      <div className="main-content">
        {/* Header */}
        <div className="header">
          <button className="filter-btn">
            <Settings size={20} />
            <span>Filters</span>
          </button>

          <div className="header-actions">
            <div className="icon-btn">
              <Heart size={20} />
              <span className="badge">2</span>
            </div>
            <div className="icon-btn">
              <ShoppingBag size={20} />
              <span className="badge">3</span>
            </div>
            <div className="user-profile">
              <div className="user-avatar">🔒</div>
              <div className="user-info">
                <div className="user-name">User Name</div>
                <div className="user-status">View Profile</div>
              </div>
            </div>
          </div>
        </div>

        {/* Conditional Rendering based on Active Navigation */}
        {activeNav === 'home' && (
          <>
            {/* Carousel */}
            <div className="carousel">
              <div className="carousel-track">
                {carouselGames.map((game, index) => (
                  <div key={game.id} className="carousel-slide">
                    <div className="slide-content">
                      <h2 className="slide-title">{game.title}</h2>
                      <p className="slide-description">{game.description}</p>
                      <div className="slide-actions">
                        <button className="order-btn">ORDER NOW</button>
                        <button className="play-btn">
                          <svg width="16" height="20" viewBox="0 0 16 20" fill="currentColor">
                            <path d="M0 0L16 10L0 20V0Z"/>
                          </svg>
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="carousel-nav">
                <button className="carousel-btn" onClick={prevSlide}>
                  <ChevronLeft size={24} />
                </button>
                <button className="carousel-btn" onClick={nextSlide}>
                  <ChevronRight size={24} />
                </button>
              </div>
            </div>

            {/* Promotions Section */}
            <div className="section-header">
              <h2 className="section-title">GAMES ON PROMOTION</h2>
              <div className="view-more">
                View More Games →
              </div>
            </div>

            <div className="games-grid">
              {promotionGames.map((game) => (
                <div key={game.id} className="game-card">
                  <img src={game.image} alt={game.title} className="game-image" />
                  <button 
                    className={`favorite-btn ${favorites.includes(game.id) ? 'active' : ''}`}
                    onClick={() => toggleFavorite(game.id)}
                  >
                    <Heart size={20} />
                  </button>
                  <div className="game-info">
                    <h3 className="game-title">{game.title}</h3>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {/* Categories Page */}
        {activeNav === 'categories' && (
          <>
            <div className="categories-header">
              <div className="category-filters">
                {categories.map((category) => (
                  <button
                    key={category}
                    className={`category-btn ${activeCategory === category ? 'active' : ''}`}
                    onClick={() => setActiveCategory(category)}
                  >
                    {category}
                  </button>
                ))}
              </div>

              <div className="search-box">
                <Search className="search-icon" size={18} />
                <input
                  type="text"
                  className="search-input"
                  placeholder="Search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </div>

            <div className="games-grid">
              {filteredGames.map((game) => (
                <div key={game.id} className="category-game-card">
                  <img src={game.image} alt={game.title} className="category-game-image" />
                  <button 
                    className={`favorite-btn ${favorites.includes(game.id) ? 'active' : ''}`}
                    onClick={() => toggleFavorite(game.id)}
                  >
                    <Heart size={20} />
                  </button>
                  {game.badge && (
                    <div className={`game-badge ${game.badge.toLowerCase()}`}>
                      {game.badge}
                    </div>
                  )}
                  <div className="category-game-info">
                    <div className="game-rating">
                      {[...Array(5)].map((_, index) => (
                        <span key={index} className={`star ${index < game.rating ? '' : 'empty'}`}>
                          ★
                        </span>
                      ))}
                    </div>
                    <h3 className="category-game-title">{game.title}</h3>
                    {game.price > 0 ? (
                      <>
                        <div className="game-pricing">
                          {game.discount > 0 && (
                            <span className="discount-badge">-{game.discount}%</span>
                          )}
                          {game.discount > 0 && (
                            <span className="original-price">${game.originalPrice.toFixed(2)}</span>
                          )}
                          <span className="current-price">${game.price.toFixed(2)}</span>
                        </div>
                        <button className="add-to-bag-btn">
                          <Lock size={18} />
                          Add to Bag
                        </button>
                      </>
                    ) : (
                      <>
                        <div className="game-pricing">
                          <span className="current-price">FREE</span>
                        </div>
                        <button className="add-to-bag-btn">
                          <ShoppingBag size={18} />
                          Download
                        </button>
                      </>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {/* Library Page Placeholder */}
        {activeNav === 'library' && (
          <div style={{ textAlign: 'center', padding: '4rem' }}>
            <Library size={64} style={{ margin: '0 auto 1rem', opacity: 0.3 }} />
            <h2 style={{ fontSize: '2rem', marginBottom: '1rem' }}>My Library</h2>
            <p style={{ color: '#8892ab' }}>Your game library will appear here</p>
          </div>
        )}

        {/* Bag Page Placeholder */}
        {activeNav === 'bag' && (
          <div style={{ textAlign: 'center', padding: '4rem' }}>
            <ShoppingBag size={64} style={{ margin: '0 auto 1rem', opacity: 0.3 }} />
            <h2 style={{ fontSize: '2rem', marginBottom: '1rem' }}>My Bag</h2>
            <p style={{ color: '#8892ab' }}>Your shopping bag is empty</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default GamingWebsite;