import React, { useState } from "react";
import "./App.css";
import { FaInstagram, FaFacebook } from "react-icons/fa";

function App() {
  const [activeCategory, setActiveCategory] = useState(null);

  const menu = {
    "☕ HOT DRINKS": {
      COFFEE: [
        "Espresso — 3.300",
        "Cappuccin — 3.600",
        "Latte — 3.800",
        "Americano — 4.000",
        "Nescafe / Ricoré — 4.000",
        "Chocolat au lait — 4.000",
        "Cappuccino  — 6.000",
        "Café Turc — 5.000",
      ],
      THÉ: ["À la menthe — 3.000", "Aux amandes — 6.000", "Infusion — 3.500"],
      MACCHIATO: [
        "Caramel — 6.000",
        "Noisette — 6.000",
        "Nutella — 6.500",
        "Chocolat chaud — 5.500",
      ],
      CAFE_CAPSULE: [
        "Espresso — 5.000",
        "Cappucin — 5.500",
        "Latte — 6.000",
        "Americano — 6.500",
      ],
    },
    "🍹 COLD DRINKS": {
      Boissons: [
        "Soda ViVa — 3.800",
        "Eau minérale 1L — 2.800",
        "Eau minérale 1/2L — 1.800",
        "Biére Sans Alcool — 5.500",
      ],
      JUICE: [
        "Citronnade — 4.500",
        "Orange — 5.500",
        "Fraise — 6.500",
        "Lait de poule — 7.500",
        "Duo Fraise-Banane — 8.500",
      ],
      MOJITO: ["Virgin — 9.000", "Blue — 10.000", "Red — 10.000"],
      MILK_SHAKE: ["Fraise — 8.000", "Banane — 8.000", "Nutella — 9.000"],
      ICED_COFFEE: [
        "Coffee — 8.000",
        "Caramel — 8.000",
        "Nutella — 9.000",
      ],
    },
    "🍔 SALTIES": {
      "MEXICAN TACOS": [
        "Tacos Grillé — 9.500",
        "Tacos Pané — 10.500",
        "Cheese XL Grillé — 13.000",
        "Cheese XL Pané — 15.000",
      ],
       "CREPE SALTIES": [
        "Crépe thon — 8.000",
        "Crépe Jambon  — 8.000",
        "Crépe Poulet — 9.000",
        "Crépe Tenisienne  — 9.000",
      ],
      PANINI: ["Thon — 5.500", "Jambon — 6.000", "Poulet — 6.500"],
      OMELETTE: [
        "Thon, Fromage, Salade Speciale — 9.000",
        "Jambon, Fromage, Salade Speciale — 9.000",
      ],
    },
    "🧁 SWEETS": {
      "CRÊPE SUCRÉE": ["Nutella — 8.500", "Nutella Banane — 9.500", "Nutella Amande — 9.500"],
      GAUFRE: ["Nutella — 9.000", "Nutella Banane — 10.000", "Nutella Amande — 10.000"],
      PANCAKE: ["Nutella — 9.000", "Nutella Banane — 10.000", "Nutella Amande — 10.000"],
    },
    "💨 CHICHA": {
      Flavors: ["Menthe — 8.000", "Mi Amor — 8.000", "Love — 8.000"],
    },
    "🥐 PETIT DÉJ": {
      Express: ["café + Croissant + Jus + Eau 1/2L  — 8.500"],
    },
  };

  const popularItems = [
    " 🥐 PETIT DÉJ Express — 8.500",
    "🥤 Mojito Blue — 10.000",
    "🌮 Tacos Cheese XL — 13.000",
    "🧁 Crêpe Nutella Banane — 9.500",
  ];

  return (
    <div className="App">
      <div className="background"></div>

      {/* Navbar */}
      <nav className="navbar">
        <div className="nav-content">
          <img
            src="./ta.png"
            alt="Tacos'Ta Logo"
            className="nav-logo"
          />
          <h1 className="nav-title">Tacos'ta Menu</h1>
        </div>
      </nav>

      {/* Categories */}
      <div className="category-bar">
        {Object.keys(menu).map((category) => (
          <button
            key={category}
            className={`category-btn ${
              activeCategory === category ? "active" : ""
            }`}
            onClick={() =>
              setActiveCategory(
                activeCategory === category ? null : category
              )
            }
          >
            {category}
          </button>
        ))}
      </div>

      {/* Accueil */}
      {!activeCategory && (
        <div className="welcome">
          <h2>🌮 Bienvenue chez Tacos'ta!</h2>
          <p>Découvrez nos délices du jour :</p>
          <ul>
            {popularItems.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
          <p className="hint">👉 Choisis une catégorie ci-dessus pour voir le menu complet</p>
        </div>
      )}

      {/* Menu ouvert */}
      {activeCategory && (
        <div className="menu-box">
          <button className="close-btn" onClick={() => setActiveCategory(null)}>
            ✖ Fermer
          </button>
          {Object.entries(menu[activeCategory]).map(([sub, items]) => (
            <div className="sub-category" key={sub}>
              <h3>{sub}</h3>
              <ul>
                {items.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}

      {/* Footer */}
      <footer className="footer">
        <div className="social">
          <a href="https://www.instagram.com/tacostacoffee/?hl=fr" target="_blank" rel="noreferrer">
            <FaInstagram />
          </a>
          <a href="https://www.facebook.com/TacostaCoffee/?locale=fr_FR" target="_blank" rel="noreferrer">
            <FaFacebook />
          </a>
        </div>
        <p>© 2025 Tacos'ta Bistro & Coffee Shop</p>
        <p>#CodeWifi:welovetacosta</p>
        <p>Made with ❤️ in Gabés</p>
      </footer>
    </div>
  );
}

export default App;
