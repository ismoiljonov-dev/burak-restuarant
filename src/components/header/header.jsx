import "./header.css";
import Logo from "../../assets/logo.png";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import CartButton from "./CartButton";
import StatCounter from "../landing/StatCounter";
import { useAuth } from "../../context/AuthContext";

const heroVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.12, duration: 0.65, ease: [0.22, 1, 0.36, 1] },
  }),
};

const Header = () => {
  const navigate = useNavigate();
  const { isLoggedIn } = useAuth();

  const handleAuthClick = () => {
    navigate(isLoggedIn ? "/mypage" : "/login");
  };

  return (
    <div className="container">
      <header className="hero-header">
        <div className="hero-overlay" aria-hidden="true" />

        <nav className="hero-nav animate-fade-in">
          <motion.img
            src={Logo}
            alt="Burak Restaurant"
            className="nav-logo"
            onClick={() => navigate("/")}
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.98 }}
          />

          <div className="navLinks">
            <ul>
              {["Home", "Products", "Help"].map((item, idx) => (
                <motion.li
                  key={item}
                  onClick={() =>
                    navigate(item === "Home" ? "/" : `/${item.toLowerCase()}`)
                  }
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + idx * 0.06 }}
                >
                  {item}
                </motion.li>
              ))}
            </ul>

            <CartButton />

            <motion.button
              className="login"
              onClick={handleAuthClick}
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.97 }}
            >
              {isLoggedIn ? "MY PAGE" : "LOGIN"}
            </motion.button>
          </div>
        </nav>

        <div className="detials">
          <motion.span
            className="hero-badge"
            custom={0}
            variants={heroVariants}
            initial="hidden"
            animate="visible"
          >
            Premium Dining Experience
          </motion.span>

          <motion.h1 custom={1} variants={heroVariants} initial="hidden" animate="visible">
            World&apos;s Most Delicious Cuisine
          </motion.h1>

          <motion.h3 custom={2} variants={heroVariants} initial="hidden" animate="visible">
            The Choice, not just a choice
          </motion.h3>

          <motion.p custom={3} variants={heroVariants} initial="hidden" animate="visible">
            24 hours service · Fresh ingredients · Master chefs
          </motion.p>

          <motion.div
            className="hero-actions"
            custom={4}
            variants={heroVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.button
              className="btn-primary"
              onClick={() => navigate("/products")}
              whileHover={{ scale: 1.03, y: -3 }}
              whileTap={{ scale: 0.98 }}
            >
              Explore Menu
            </motion.button>

            {!isLoggedIn && (
              <motion.button
                className="btn-secondary"
                onClick={() => navigate("/login")}
                whileHover={{ scale: 1.03, y: -3 }}
                whileTap={{ scale: 0.98 }}
              >
                Sign Up
              </motion.button>
            )}
          </motion.div>
        </div>

        <motion.div
          className="hero-scroll-hint"
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2.2, ease: "easeInOut" }}
          aria-hidden="true"
        >
          <span />
        </motion.div>
      </header>

      <div className="statistic">
        <StatCounter value="12" label="Restaurants" />
        <div className="devider" />
        <StatCounter value="8" label="Years Experience" />
        <div className="devider" />
        <StatCounter value="50+" label="Menu Items" />
        <div className="devider" />
        <StatCounter value="1000+" label="Happy Clients" />
      </div>
    </div>
  );
};

export default Header;
