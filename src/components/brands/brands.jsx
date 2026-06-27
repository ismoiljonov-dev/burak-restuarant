import { motion } from "framer-motion";
import "./brands.css";

const BRANDS = [
  {
    name: "Seafood House",
    image:
      "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=400&h=540&fit=crop",
  },
  {
    name: "Steak Lounge",
    image:
      "https://images.unsplash.com/photo-1544025162-d76694265947?w=400&h=540&fit=crop",
  },
  {
    name: "Pasta Bar",
    image:
      "https://images.unsplash.com/photo-1473093290833-541b5f230b0d?w=400&h=540&fit=crop",
  },
  {
    name: "Dessert Studio",
    image:
      "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=400&h=540&fit=crop",
  },
];

const Brands = () => {
  return (
    <section className="brands-section">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        Our Family Brands
      </motion.h2>

      <div className="brands-grid">
        {BRANDS.map((brand, index) => (
          <motion.figure
            key={brand.name}
            className="brand-card"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.08, duration: 0.45 }}
            whileHover={{ y: -10, scale: 1.02 }}
          >
            <img src={brand.image} alt={brand.name} loading="lazy" />
            <figcaption>{brand.name}</figcaption>
          </motion.figure>
        ))}
      </div>
    </section>
  );
};

export default Brands;
