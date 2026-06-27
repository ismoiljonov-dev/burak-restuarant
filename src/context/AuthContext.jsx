import { createContext, useContext, useState, useEffect, useMemo, useCallback } from "react";

const AuthContext = createContext(null);

const STORAGE_KEY = "burak_user";

const defaultUser = {
  name: "Guest",
  email: "",
  phone: "+000 123 456 789",
  location: "Country, City",
  bio: "The best man",
  avatar: "",
  provider: "email",
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) setUser(JSON.parse(saved));
    } catch {
      localStorage.removeItem(STORAGE_KEY);
    }
  }, []);

  const persistUser = useCallback((nextUser) => {
    setUser(nextUser);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(nextUser));
  }, []);

  const login = useCallback(
    (credentials) => {
      const email = credentials.email || defaultUser.email;
      const name =
        credentials.name ||
        (email ? email.split("@")[0] : defaultUser.name);

      persistUser({
        ...defaultUser,
        email,
        name,
        avatar: credentials.avatar || defaultUser.avatar,
        provider: credentials.provider || "email",
      });
    },
    [persistUser]
  );

  const loginWithGoogle = useCallback(
    (profile) => {
      persistUser({
        ...defaultUser,
        name: profile.name || "Google User",
        email: profile.email || "",
        avatar: profile.picture || "",
        provider: "google",
      });
    },
    [persistUser]
  );

  const logout = useCallback(() => {
    setUser(null);
    localStorage.removeItem(STORAGE_KEY);
  }, []);

  const updateProfile = useCallback((updates) => {
    setUser((prev) => {
      const next = { ...(prev || defaultUser), ...updates };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      return next;
    });
  }, []);

  const value = useMemo(
    () => ({
      user,
      isLoggedIn: Boolean(user),
      login,
      loginWithGoogle,
      logout,
      updateProfile,
    }),
    [user, login, loginWithGoogle, logout, updateProfile]
  );

  return (
    <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return ctx;
};

export default AuthContext;
