import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import "./popularDishes.css";

const dishes = [
  {
    id: 1,
    name: "Spaghetti Carbonara",
    image:
      "https://images.unsplash.com/photo-1612874742237-652c1d0f29b2?w=400&h=480&fit=crop",
  },
  {
    id: 2,
    name: "Margherita Pizza",
    image:
      "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400&h=480&fit=crop",
  },
  {
    id: 3,
    name: "Caesar Salad",
    image:
      "https://images.unsplash.com/photo-1546793665-c74683f339c1?w=400&h=480&fit=crop",
  },
  {
    id: 4,
    name: "Grilled Salmon",
    image:
      "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400&h=480&fit=crop",
  },
];

const PopularDishes = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <div className="container-dishes" ref={ref}>
      <motion.h1
        initial={{ opacity: 0, y: 24 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.55 }}
      >
        Popular Dishes
      </motion.h1>

      <div className="dishes-grid">
        {dishes.map((dish, index) => (
          <motion.div
            key={dish.id}
            className="dish-card"
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: index * 0.1, duration: 0.5, ease: "easeOut" }}
            whileHover={{ y: -12 }}
          >
            <img src={dish.image} alt={dish.name} className="dish-image" />
            <h2 className="dish-name">{dish.name}</h2>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default PopularDishes;
