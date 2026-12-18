import { createContext, useContext, useState, useEffect } from "react";
import { getAllFoods } from "../Helpers/foodOparation";
// import { authService } from "../services/authService"; // না থাকলে import করে নিয়ো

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
  const [logoutmsg, setLogoutMsg] = useState(false);
  const [foods, setFoods] = useState({
    data: [],
    loading: true,
    error: "",
  });

  const refreshAuthState = () => {
    setAuth(loadAuthFromStorage());
  };

  // ========== GET ALL FOOD ==========
  const fetchFoods = async () => {
    setFoods((prev) => ({ ...prev, loading: true, error: "" }));
    try {
      const data = await getAllFoods();
      setFoods({
        data,
        loading: false, // ✅ এখানে false হবে
        error: "",
      });
    } catch (err) {
      setFoods((prev) => ({
        ...prev,
        loading: false,
        error: err.message,
      }));
    }
  };

  // ✅ useEffect এখন AuthProvider-এর ভেতরে
  useEffect(() => {
    fetchFoods();
  }, []);

  // ========== REMOVE FOOD ==========
  const removeFoodFromState = (id) => {
    setFoods((prev) => ({
      ...prev,
      data: prev.data.filter((food) => food.id !== id), // ✅ prev.data.filter
    }));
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
      setLogoutMsg((prev) => !prev);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        auth,
        setAuth,
        refreshAuthState,
        logout,
        logoutmsg,
        foods,               // ✅ যোগ করা হয়েছে
        setFoods,
        fetchFoods,          // ✅ যোগ করা হয়েছে
        removeFoodFromState, // ✅ যোগ করা হয়েছে
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);