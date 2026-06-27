import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import Navbar from "../components/header/navbar";
import Footer from "../components/footer/footer";
import { useAuth } from "../context/AuthContext";
import "./mypage.css";

const MyPage = () => {
  const navigate = useNavigate();
  const { user, isLoggedIn, updateProfile, logout } = useAuth();
  const [form, setForm] = useState({
    name: "",
    phone: "",
    location: "",
    bio: "",
    avatar: "",
  });
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (!isLoggedIn) {
      navigate("/login");
      return;
    }
    setForm({
      name: user?.name || "",
      phone: user?.phone || "",
      location: user?.location || "",
      bio: user?.bio || "",
      avatar: user?.avatar || "",
    });
  }, [isLoggedIn, user, navigate]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setSaved(false);
  };

  const handleAvatar = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setForm((prev) => ({ ...prev, avatar: reader.result }));
      setSaved(false);
    };
    reader.readAsDataURL(file);
  };

  const handleSave = (e) => {
    e.preventDefault();
    updateProfile(form);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  if (!isLoggedIn) return null;

  return (
    <div className="mypage-page">
      <Navbar />

      <div className="mypage-top-bar animate-fade-in">
        <div>
          <h1 className="mypage-title">My Profile</h1>
          <p className="mypage-subtitle">
            {user?.email}
            {user?.provider === "google" && (
              <span className="provider-badge">Google</span>
            )}
          </p>
        </div>
        <motion.button
          type="button"
          className="btn-logout"
          onClick={handleLogout}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
        >
          Chiqish
        </motion.button>
      </div>

      <div className="mypage-wrapper animate-fade-in-up">
        <form className="mypage-form" onSubmit={handleSave}>
          <h2>Upload image</h2>
          <p className="hint">JPG, JPEG, PNG format only!</p>

          <label className="avatar-upload">
            <input type="file" accept="image/*" onChange={handleAvatar} hidden />
            {form.avatar ? (
              <img src={form.avatar} alt="Avatar" className="avatar-preview" />
            ) : (
              <span className="avatar-placeholder" />
            )}
          </label>

          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Name"
          />

          <div className="mypage-row">
            <input
              type="text"
              name="phone"
              value={form.phone}
              onChange={handleChange}
              placeholder="Phone"
            />
            <input
              type="text"
              name="location"
              value={form.location}
              onChange={handleChange}
              placeholder="Location"
            />
          </div>

          <textarea
            name="bio"
            value={form.bio}
            onChange={handleChange}
            placeholder="Bio"
            rows={5}
          />

          <button type="submit" className="btn-save">
            SAVE
          </button>

          {saved && <p className="save-msg">Profile saved successfully!</p>}
        </form>

        <div className="mypage-preview animate-scale-in stagger-1">
          <div className="preview-avatar">
            {form.avatar ? (
              <img src={form.avatar} alt={form.name} />
            ) : (
              <span />
            )}
          </div>
          <h3>{form.name || "User"}</h3>
          <p className="role">USER</p>
          <p className="location">{form.location}</p>

          <div className="social-icons">
            <span title="Facebook">f</span>
            <span title="Instagram">in</span>
            <span title="Telegram">tg</span>
            <span title="YouTube">yt</span>
          </div>

          <p className="preview-bio">{form.bio}</p>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default MyPage;
