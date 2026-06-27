import { useState } from "react";
import { useCart } from "../../context/CartContext";
import "./dishes.css";

const FOOD_DATA = [
  { id: 1, name: "Korean Spicy Soup", category: "DISH", price: 15, image: "https://placehold.co/300x380" },
  { id: 2, name: "Vegetarian Soup", category: "DISH", price: 14, image: "https://placehold.co/300x380" },
  { id: 3, name: "Chicken Steak", category: "DISH", price: 18, image: "https://placehold.co/300x380" },
  { id: 4, name: "Beef Burger", category: "DISH", price: 16, image: "https://placehold.co/300x380" },
  { id: 5, name: "Kebuli Rice", category: "DISH", price: 15, image: "https://placehold.co/300x380" },
  { id: 6, name: "Grilled Chicken", category: "DISH", price: 20, image: "https://placehold.co/300x380" },
  { id: 7, name: "Fried Rice", category: "DISH", price: 13, image: "https://placehold.co/300x380" },
  { id: 8, name: "Seafood Pasta", category: "DISH", price: 22, image: "https://placehold.co/300x380" },
  { id: 9, name: "Greek Salad", category: "SALAD", price: 12, image: "https://placehold.co/300x380" },
  { id: 10, name: "Caesar Salad", category: "SALAD", price: 13, image: "https://placehold.co/300x380" },
  { id: 11, name: "Avocado Salad", category: "SALAD", price: 14, image: "https://placehold.co/300x380" },
  { id: 12, name: "Fruit Salad", category: "SALAD", price: 11, image: "https://placehold.co/300x380" },
  { id: 13, name: "Chicken Salad", category: "SALAD", price: 15, image: "https://placehold.co/300x380" },
  { id: 14, name: "Tuna Salad", category: "SALAD", price: 16, image: "https://placehold.co/300x380" },
  { id: 15, name: "Fresh Garden Salad", category: "SALAD", price: 10, image: "https://placehold.co/300x380" },
  { id: 16, name: "Cucumber Salad", category: "SALAD", price: 9, image: "https://placehold.co/300x380" },
  { id: 17, name: "Orange Juice", category: "DRINK", price: 7, image: "https://placehold.co/300x380" },
  { id: 18, name: "Lemon Tea", category: "DRINK", price: 6, image: "https://placehold.co/300x380" },
  { id: 19, name: "Coca Cola", category: "DRINK", price: 5, image: "https://placehold.co/300x380" },
  { id: 20, name: "Mojito", category: "DRINK", price: 8, image: "https://placehold.co/300x380" },
  { id: 21, name: "Iced Coffee", category: "DRINK", price: 9, image: "https://placehold.co/300x380" },
  { id: 22, name: "Milkshake", category: "DRINK", price: 10, image: "https://placehold.co/300x380" },
  { id: 23, name: "Strawberry Smoothie", category: "DRINK", price: 11, image: "https://placehold.co/300x380" },
  { id: 24, name: "Mineral Water", category: "DRINK", price: 4, image: "https://placehold.co/300x380" },
  { id: 25, name: "Chocolate Cake", category: "DESERT", price: 12, image: "https://placehold.co/300x380" },
  { id: 26, name: "Cheesecake", category: "DESERT", price: 13, image: "https://placehold.co/300x380" },
  { id: 27, name: "Ice Cream", category: "DESERT", price: 8, image: "https://placehold.co/300x380" },
  { id: 28, name: "Brownie", category: "DESERT", price: 9, image: "https://placehold.co/300x380" },
  { id: 29, name: "Donut", category: "DESERT", price: 7, image: "https://placehold.co/300x380" },
  { id: 30, name: "Apple Pie", category: "DESERT", price: 10, image: "https://placehold.co/300x380" },
  { id: 31, name: "Tiramisu", category: "DESERT", price: 14, image: "https://placehold.co/300x380" },
  { id: 32, name: "Pancake", category: "DESERT", price: 11, image: "https://placehold.co/300x380" },
  { id: 33, name: "French Fries", category: "OTHER", price: 6, image: "https://placehold.co/300x380" },
  { id: 34, name: "Garlic Bread", category: "OTHER", price: 5, image: "https://placehold.co/300x380" },
  { id: 35, name: "Chicken Nuggets", category: "OTHER", price: 9, image: "https://placehold.co/300x380" },
  { id: 36, name: "Onion Rings", category: "OTHER", price: 7, image: "https://placehold.co/300x380" },
  { id: 37, name: "Cheese Balls", category: "OTHER", price: 8, image: "https://placehold.co/300x380" },
  { id: 38, name: "Hot Dog", category: "OTHER", price: 10, image: "https://placehold.co/300x380" },
  { id: 39, name: "Mini Pizza", category: "OTHER", price: 12, image: "https://placehold.co/300x380" },
  { id: 40, name: "Chicken Wings", category: "OTHER", price: 14, image: "https://placehold.co/300x380" },
];

function FoodCard({ food }) {
  const { addToCart, getItemQuantity } = useCart();
  const quantity = getItemQuantity(food.id);
  const [justAdded, setJustAdded] = useState(false);

  const handleAddToCart = () => {
    addToCart(food);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 600);
  };

  return (
    <div className="food-card">
      <div className="food-badge">LARGE size</div>

      <div className="food-image-wrap">
        <img src={food.image} alt={food.name} />

        <div className="food-hover-layer">
          <button
            className={`btn-add-cart ${justAdded ? "added" : ""}`}
            onClick={handleAddToCart}
            aria-label="Savatga qo'shish"
          >
            <span style={{ fontSize: "18px", color: "#fff" }}>
              {justAdded ? "✓" : "🛒"}
            </span>
          </button>

          <div style={{ position: "relative" }}>
            <button className="btn-view" aria-label="Ko'rish">
              <span style={{ fontSize: "16px", color: "#fff" }}>👁️</span>
            </button>
            {quantity > 0 && (
              <span className="cart-count-badge">{quantity}</span>
            )}
          </div>
        </div>
      </div>

      <div className="food-info">
        <h3>{food.name}</h3>
        <p className="price">${food.price}</p>
      </div>
    </div>
  );
}

function Dishes() {
  const [activeCategory, setActiveCategory] = useState("DISH");
  const [search, setSearch] = useState("");

  const categories = ["DISH", "SALAD", "DRINK", "DESERT", "OTHER"];

  const filteredFood = FOOD_DATA.filter(
    (food) =>
      food.category === activeCategory &&
      food.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="dishes-page">
      <div className="dishes-header">
        <h1>Burak Restaurant</h1>
        <div className="dishes-search">
          <input
            type="text"
            placeholder="Qidirish..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button type="button">Search 🔍</button>
        </div>
      </div>

      <div className="dishes-layout">
        <div className="dishes-categories">
          {categories.map((cat) => (
            <button
              key={cat}
              className={activeCategory === cat ? "active" : ""}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="dishes-grid">
          {filteredFood.length > 0 ? (
            filteredFood.map((food) => (
              <FoodCard key={food.id} food={food} />
            ))
          ) : (
            <h2 className="dishes-empty">Nothing found 😔</h2>
          )}
        </div>
      </div>
    </div>
  );
}

export default Dishes;
