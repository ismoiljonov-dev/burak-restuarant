import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import "./freshMenu.css";
import eye from "../../assets/eye.png";

const menuItems = [
  {
    id: 1,
    name: "Kebab",
    price: "$12.99",
    img: "https://images.unsplash.com/photo-1529042410759-befb1204b468?w=400&h=380&fit=crop",
  },
  {
    id: 2,
    name: "Cutlet",
    price: "$10.99",
    img: "https://images.unsplash.com/photo-1562967914-608f82629710?w=400&h=380&fit=crop",
  },
  {
    id: 3,
    name: "Toast",
    price: "$8.99",
    img: "https://images.unsplash.com/photo-1484728161874-0a7fb6a63e96?w=400&h=380&fit=crop",
  },
  {
    id: 4,
    name: "Lava Cake",
    price: "$6.99",
    img: "https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=400&h=380&fit=crop",
  },
];

const FreshMenu = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <div className="menu-container" ref={ref}>
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5 }}
      >
        Fresh Menu
      </motion.h1>

      <div className="menu-grid">
        {menuItems.map((item, index) => (
          <motion.div
            key={item.id}
            className="menu-card hover-lift"
            initial={{ opacity: 0, y: 32 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: index * 0.08, duration: 0.45 }}
            whileHover={{ y: -8 }}
          >
            <p className="size">NORMAL size</p>
            <img src={item.img} alt={item.name} className="menu-image" />
            <div className="menu-detial">
              <p>{item.name}</p>
              <p>{item.price}</p>
              <div className="menu-view">
                <b>1</b>
                <img src={eye} alt="" aria-hidden="true" />
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default FreshMenu;
