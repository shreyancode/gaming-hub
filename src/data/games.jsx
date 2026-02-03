// data/games.js
import lolImg from "../LOL_2560x1440-98749e0d718e82d27a084941939bc9d3.jfif";
import valorantImg from "../EGS_VALORANT_RiotGames_S1_2560x1440-6608fb6c4c56c07b9a7caa34c6e6ee37.jfif";
import overwatchImg from "../Overwatch2-HD-scaled.jpg";
import vvx from "../vVXksFeLeVoUTUgqPM9FlcVv.avif";
import mainPc from "../main_visual_pc.jpg";
import oip from "../OIP.webp";
import oip1 from "../OIP (1).webp";
import oip2 from "../OIP (2).webp";
import oip3 from "../OIP (3).webp";
import r from "../R.jfif";
import r1 from "../R (1).jfif";
import forzaImg from "../forza-horizon-5-button-fin-1629830068379.jpg";

export const carouselGames = [
  {
    id: 1,
    title: "League of Legends",
    description: "League of Legends — A 5v5 MOBA where teams battle to destroy the enemy Nexus.",
    image: lolImg,
    price: 39.99,
    originalPrice: 79.99,
    discount: 50,
  },
  {
    id: 2,
    title: "Valorant",
    description: "Experience tactical 5v5 character-based shooter gameplay",
    image: valorantImg,
    price: 29.99,
    originalPrice: 59.99,
    discount: 50,
  },
  {
    id: 3,
    title: "Overwatch 2",
    description: "Team-based action game where heroes battle worldwide",
    image: overwatchImg,
    price: 49.99,
    originalPrice: 69.99,
    discount: 28,
  }
];

export const allGames = [
  {
    id: 1,
    title: "King of Fighters XV",
    image: vvx,
    category: "FIGHTING",
    rating: 3,
    originalPrice: 65.6,
    price: 52.48,
    discount: 20,
    badge: "Entry"
  },
  {
    id: 2,
    title: "Street Fighter 6",
    image: mainPc,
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
    image: oip,
    category: "FIGHTING",
    rating: 4,
    originalPrice: 69.99,
    price: 55.99,
    discount: 20,
    badge: "New"
  },
  {
    id: 4,
    title: "Elden Ring",
    image: oip1,
    category: "RPG",
    rating: 5,
    originalPrice: 59.99,
    price: 47.99,
    discount: 20,
    badge: "Hot"
  },

  // MOBA
  {
    id: 5,
    title: "League of Legends",
    image: lolImg,
    category: "MOBA",
    rating: 5,
    originalPrice: 79.0,
    price: 39.5,
    discount: 50,
    badge: "Top"
  },
  {
    id: 6,
    title: "Dota II",
    image: r,
    category: "MOBA",
    rating: 5,
    originalPrice: 85.0,
    price: 59.5,
    discount: 30,
    badge: "Hot"
  },

  // RACING
  {
    id: 7,
    title: "Mario Kart 8 Deluxe",
    image: oip2,
    category: "RACING",
    rating: 4,
    originalPrice: 75.08,
    price: 52.56,
    discount: 30,
    badge: "Entry"
  },
  {
    id: 8,
    title: "Forza Horizon 5",
    image: forzaImg,
    category: "RACING",
    rating: 5,
    originalPrice: 99.99,
    price: 69.99,
    discount: 30,
    badge: "New"
  },

  // BATTLE
  {
    id: 9,
    title: "Apex Legends",
    image: oip3,
    category: "BATTLE",
    rating: 4,
    originalPrice: 0,
    price: 0,
    discount: 0,
    badge: "Free"
  },
  {
    id: 10,
    title: "Battlefield 2042",
    image: r1,
    category: "BATTLE",
    rating: 4,
    originalPrice: 79.99,
    price: 59.99,
    discount: 25,
    badge: "Hot"
  }

];

