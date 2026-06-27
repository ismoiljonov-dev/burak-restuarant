import { Routes, Route, Navigate } from "react-router-dom";
import { CartProvider } from "./context/CartContext";
import { AuthProvider } from "./context/AuthContext";

import Home from "./pages/home";
import Login from "./pages/login";
import Basket from "./pages/basket";
import Products from "./pages/products";
import Help, { HelpIndexRedirect } from "./pages/help";
import MyPage from "./pages/mypage";
import Terms from "./components/help/terms/terms";
import Faq from "./components/help/faq/faq";
import Contact from "./components/help/contact/contact";

const App = () => {
  return (
    <AuthProvider>
      <CartProvider>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/login" element={<Login />} />
          <Route path="/basket" element={<Basket />} />
          <Route path="/mypage" element={<MyPage />} />

          <Route path="/help" element={<Help />}>
            <Route index element={<HelpIndexRedirect />} />
            <Route path="terms" element={<Terms />} />
            <Route path="faq" element={<Faq />} />
            <Route path="contact" element={<Contact />} />
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </CartProvider>
    </AuthProvider>
  );
};

export default App;
