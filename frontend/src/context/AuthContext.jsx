import { createContext, useContext, useState } from "react";

export const AuthContext = createContext(null);

const ACCESS_KEY = "access_token";
const REFRESH_KEY = "refresh_token";
const USER_KEY = "user";

const loadAuthFromStorage = () => {
  const access =
    localStorage.getItem(ACCESS_KEY) ||
    sessionStorage.getItem(ACCESS_KEY) ||
    null;

  const refresh =
    localStorage.getItem(REFRESH_KEY) ||
    sessionStorage.getItem(REFRESH_KEY) ||
    null;

  const rawUser =
    localStorage.getItem(USER_KEY) ||
    sessionStorage.getItem(USER_KEY);

  let user = null;
  if (rawUser) {
    try {
      user = JSON.parse(rawUser);
    } catch {
      user = null;
    }
  }

  return {
    user,
    access,
    refresh,
    isAuthenticated: Boolean(access),
  };
};

export function AuthProvider({ children }) {
  const [auth, setAuth] = useState(() => loadAuthFromStorage());

  const refreshAuthState = () => {
    setAuth(loadAuthFromStorage());
  };

  return (
    <AuthContext.Provider value={{ auth, setAuth, refreshAuthState }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);