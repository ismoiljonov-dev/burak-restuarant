import "./navbar.css";

import Logo from "../../assets/logo.png";

import { useNavigate } from "react-router-dom";

import CartButton from "./CartButton";

import { useAuth } from "../../context/AuthContext";



const Navbar = () => {

  const navigate = useNavigate();

  const { isLoggedIn } = useAuth();



  const handleAuthClick = () => {

    navigate(isLoggedIn ? "/mypage" : "/login");

  };



  return (

    <div className="container-navbar animate-fade-in">

      <header>

        <nav>

          <img

            src={Logo}

            alt="Logo"

            className="nav-logo"

            onClick={() => navigate("/")}

          />



          <div className="navLinks">

            <ul>

              <li onClick={() => navigate("/")}>Home</li>

              <li onClick={() => navigate("/products")}>Products</li>

              <li onClick={() => navigate("/help")}>Help</li>

            </ul>



            <CartButton />



            <button className="login" onClick={handleAuthClick}>

              {isLoggedIn ? "MY PAGE" : "LOGIN"}

            </button>

          </div>

        </nav>

      </header>

    </div>

  );

};



export default Navbar;

