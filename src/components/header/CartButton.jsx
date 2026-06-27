import card from "../../assets/cart.png";
import { useNavigate } from "react-router-dom";
import { useCart } from "../../context/CartContext";

const CartButton = ({ className = "basket" }) => {
  const navigate = useNavigate();
  const { cartCount } = useCart();

  return (
    <button
      className={`${className} cart-btn`}
      onClick={() => navigate("/basket")}
      aria-label="Savat"
    >
      <img src={card} alt="Savat" />
      {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
    </button>
  );
};

export default CartButton;
