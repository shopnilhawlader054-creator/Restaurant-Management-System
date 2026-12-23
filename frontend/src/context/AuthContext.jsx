import { createContext, useContext, useState, useEffect } from "react";
import { getAllFoods } from "../Helpers/foodOparation";
import { getAllCategories } from "../Helpers/categoryes";
import { authService } from "../services/authService";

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

const normalizeList = (payload) =>
  Array.isArray(payload) ? payload : payload?.results ?? [];

export function AuthProvider({ children }) {
  const [auth, setAuth] = useState(() => loadAuthFromStorage());
  const [logoutmsg, setLogoutMsg] = useState(false);
  const [productDetailsData, setProductDetailsData] = useState(null);

  const [foods, setFoods] = useState({
    data: [],
    loading: false,
    error: "",
  });

  const [categories, setCategories] = useState({
    data: [],
    loading: false,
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
        data: normalizeList(data),
        loading: false,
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

  // ========== GET ALL CATEGORY ==========
  const fetchCategories = async () => {
    setCategories((prev) => ({ ...prev, loading: true, error: "" }));
    try {
      const data = await getAllCategories();
      setCategories({
        data: normalizeList(data),
        loading: false,
        error: "",
      });
    } catch (err) {
      setCategories((prev) => ({
        ...prev,
        loading: false,
        error: err.message,
      }));
    }
  };

  useEffect(() => {
    if (!auth.access) {
      setFoods({ data: [], loading: false, error: "" });
      setCategories({ data: [], loading: false, error: "" });
      return;
    }
    fetchFoods();
    fetchCategories();
  }, [auth.access]);

  // ========== REMOVE FOOD ==========
  const removeFoodFromState = (id) => {
    setFoods((prev) => ({
      ...prev,
      data: prev.data.filter((food) => food.id !== id),
    }));
  };

  // ========== REMOVE CATEGORY ==========
  const removeCategoryFromState = (id) => {
    setCategories((prev) => ({
      ...prev,
      data: prev.data.filter((category) => category.id !== id),
    }));
  };
function productDetails(id) {
  setProductDetailsData(null);
  setProductDetailsData(foods.data.find((food) => food.id === id));
}

  const logout = async () => {
    try {
      if (auth.refresh) {
        await authService.logout({ refresh: auth.refresh });
      }
    } catch (error) {
      console.error("Logout failed:", error);
    } finally {
      localStorage.removeItem(ACCESS_KEY);
      localStorage.removeItem(REFRESH_KEY);
      localStorage.removeItem(USER_KEY);
      sessionStorage.removeItem(ACCESS_KEY);
      sessionStorage.removeItem(REFRESH_KEY);
      sessionStorage.removeItem(USER_KEY);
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
        foods,
        setFoods,
        fetchFoods,
        removeFoodFromState,
        productDetailsData,
        productDetails,
        categories,
        setCategories,
        fetchCategories,
        removeCategoryFromState,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);