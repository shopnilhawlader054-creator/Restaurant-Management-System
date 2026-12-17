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
  const [logoutmsg,setLogoutMsg] = useState(false)

  const refreshAuthState = () => {
    setAuth(loadAuthFromStorage());
  };


  const logout = async () => {
    try {
      if (auth.refresh) {
        await authService.logout({ refresh: auth.refresh });
      }
    } catch (error) {
      console.error("Logout failed:", error);
    } finally {
      localStorage.clear();
      sessionStorage.clear();
      refreshAuthState();
      setLogoutMsg((prev) => !prev)
    }

  };

  return (
    <AuthContext.Provider value={{ auth, setAuth, refreshAuthState,logout,logoutmsg }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);