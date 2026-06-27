import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import Navbar from "../components/header/navbar";
import Footer from "../components/footer/footer";
import GoogleSignInButton from "../components/auth/GoogleSignInButton";
import { useAuth } from "../context/AuthContext";
import "./login.css";

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const goToMyPage = () => {
    setSuccess(true);
    setTimeout(() => navigate("/mypage"), 900);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !password) return;

    setLoading(true);
    setTimeout(() => {
      login({ email, provider: "email" });
      setLoading(false);
      goToMyPage();
    }, 400);
  };

  return (
    <div className="login-page">
      <Navbar />

      <div className="login-wrapper">
        <motion.div
          className="login-card"
          initial={{ opacity: 0, y: 28, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <h1>Kirish</h1>
          <p className="subtitle">Burak Restaurant hisobingizga kiring</p>

          <GoogleSignInButton onSuccess={goToMyPage} disabled={loading} />

          <div className="login-divider">
            <span>yoki email orqali</span>
          </div>

          <form className="login-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                id="email"
                type="email"
                placeholder="email@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="password">Parol</label>
              <input
                id="password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={4}
              />
            </div>

            <motion.button
              type="submit"
              className="btn-login"
              disabled={loading}
              whileHover={{ scale: loading ? 1 : 1.02 }}
              whileTap={{ scale: loading ? 1 : 0.98 }}
            >
              {loading ? "Kirish..." : "Kirish"}
            </motion.button>

            {success && (
              <motion.div
                className="login-success"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
              >
                Muvaffaqiyatli kirdingiz! Xush kelibsiz 👋
              </motion.div>
            )}
          </form>

          <p className="login-footer">
            Hisobingiz yo&apos;qmi?{" "}
            <button type="button" className="link-btn" onClick={() => navigate("/login")}>
              Ro&apos;yxatdan o&apos;tish
            </button>
          </p>
        </motion.div>
      </div>

      <Footer />
    </div>
  );
};

export default Login;
