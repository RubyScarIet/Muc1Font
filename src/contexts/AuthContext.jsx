import { createContext, useEffect, useState } from "react";

import api from "../services/api";

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [loadingAuth, setLoadingAuth] = useState(true);

  useEffect(() => {
    const refreshLogin = async () => {
      try {
        const res = await api.post("/admin/refresh-token");

        localStorage.setItem("accessToken", res.data.accessToken);

        setCurrentUser(res.data.user);
      } catch (error) {
        localStorage.removeItem("accessToken");
        setCurrentUser(null);
      } finally {
        setLoadingAuth(false);
      }
    };

    refreshLogin();
  }, []);

  const login = (userData) => {
    setCurrentUser(userData);
  };

  const logout = () => {
    localStorage.removeItem("accessToken");
    setCurrentUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        loadingAuth,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
