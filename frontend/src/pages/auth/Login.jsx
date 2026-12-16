import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

import AuthWrapper from "./AuthWrapper";
import { authService } from "../../services/authService";
import { ParseServerErrors } from "../../Helpers/parseServerErrors ";
import { useAuth } from "../../context/AuthContext";


import {
  User,
  Lock,
  Eye,
  EyeOff,
  Crown,
  LogIn,
  AlertCircle,
  CheckCircle2,
  Loader2,
  ArrowRight,
} from "lucide-react";

const BIRYANI_HERO_IMAGE =
  "https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=1000&q=85";

const INITIAL_FORM_DATA = {
  username: "",
  password: "",
  remember: false,
};

// localStorage keys
const ACCESS_TOKEN_KEY = "access_token";
const REFRESH_TOKEN_KEY = "refresh_token";
const USER_KEY = "user";

export default function Login() {
  const navigate = useNavigate();

  // Form State
  const [formData, setFormData] = useState(INITIAL_FORM_DATA);

  // UI States
  const [showPassword, setShowPassword] = useState(false);
  const [fieldErrors, setFieldErrors] = useState({});
  const [generalError, setGeneralError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const{refreshAuthState} = useAuth()
  // ---------------------------------------------------------
  // Storage Helpers
  // ---------------------------------------------------------
  const saveTokens = (access, refresh, user, remember) => {
    // "Remember me" true হলে localStorage, নাহলে sessionStorage
    const storage = remember ? localStorage : sessionStorage;
    const otherStorage = remember ? sessionStorage : localStorage;

    // Purge the other storage to avoid stale tokens
    otherStorage.removeItem(ACCESS_TOKEN_KEY);
    otherStorage.removeItem(REFRESH_TOKEN_KEY);
    otherStorage.removeItem(USER_KEY);

    storage.setItem(ACCESS_TOKEN_KEY, access);
    if (refresh) storage.setItem(REFRESH_TOKEN_KEY, refresh);
    if (user) storage.setItem(USER_KEY, JSON.stringify(user));
    refreshAuthState()
  };

  // ---------------------------------------------------------
  // Handle Input Changes
  // ---------------------------------------------------------
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));

    setGeneralError("");
    setSuccessMessage("");

    if (fieldErrors[name]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  // ---------------------------------------------------------
  // Form Validation
  // ---------------------------------------------------------
  const validateForm = () => {
    const errors = {};

    if (!formData.username.trim()) {
      errors.username = "Username or email is required.";
    }

    if (!formData.password) {
      errors.password = "Password is required.";
    }

    setFieldErrors(errors);

    return Object.keys(errors).length === 0;
  };

  // ---------------------------------------------------------
  // Handle Login Submission
  // ---------------------------------------------------------
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (loading) return;

    setGeneralError("");
    setSuccessMessage("");
    setFieldErrors({});

    if (!validateForm()) return;

    setLoading(true);

    try {
      // Prepare API Payload
      const payload = {
        username: formData.username.trim(),
        password: formData.password,
      };

      // Login API Request
      const response = await authService.login(payload);

      // Extract tokens from response
      // DRF SimpleJWT returns { access, refresh } (sometimes nested in data)
      const data = response?.data || {};
      const accessToken = data.tokens.access || data.access_token;
      const refreshToken = data.tokens.refresh || data.refresh_token;

      if (!accessToken) {
        throw new Error(
          "Login response did not include an access token."
        );
      }

      // Save tokens + user (if provided) to storage
      saveTokens(
        accessToken,
        refreshToken,
        data.user || null,
        formData.remember
      );

  
      setSuccessMessage(
        "Login successful! Welcome back to your RestoFlow account."
      );

      // Reset Form
      setFormData({ ...INITIAL_FORM_DATA });
      setShowPassword(false);
      setFieldErrors({});

      console.log("Login Response:", data);
         navigate("/", { replace: true });
    } catch (err) {
      // Handle Backend Errors
      const data = err?.response?.data;
      const { fe, ge } = ParseServerErrors(data);

      setFieldErrors(fe);

      if (ge) {
        setGeneralError(ge);
      } else if (Object.keys(fe).length === 0) {
        setGeneralError(
          err?.message || "Login failed. Please try again."
        );
      }
    } finally {
      setLoading(false);
    }
  };

  // ---------------------------------------------------------
  // Navigation
  // ---------------------------------------------------------
  const handleRegisterNavigation = () => {
    navigate("/register");
  };

  const handleContinue = () => {
    // Ensure token exists before continuing
    const token =
      localStorage.getItem(ACCESS_TOKEN_KEY) ||
      sessionStorage.getItem(ACCESS_TOKEN_KEY);

    if (!token) {
      setGeneralError("Session expired. Please sign in again.");
      return;
    }

    navigate("/");
  };

  // ---------------------------------------------------------
  // Input Styling
  // ---------------------------------------------------------
  const inputClass = (field) =>
    `w-full rounded-xl border bg-white py-3 pl-10 pr-4 text-sm text-[#2B0707] placeholder-[#8E7D74] shadow-[inset_0_1px_2px_rgba(43,7,7,0.04)] outline-none transition focus:ring-2 ${
      fieldErrors[field]
        ? "border-[#B3261E] focus:border-[#B3261E] focus:ring-[#B3261E]/25"
        : "border-[#DFCBB0] focus:border-[#561412] focus:ring-[#E5B84B]/30"
    }`;

  // Field Error Component
  const FieldError = ({ field }) =>
    fieldErrors[field] ? (
      <p className="mt-1.5 flex items-center gap-1 text-[11px] font-medium text-[#B3261E]">
        <AlertCircle className="h-3 w-3 shrink-0" />
        <span>{fieldErrors[field]}</span>
      </p>
    ) : null;

  return (
    <AuthWrapper>
      <div
        className="relative flex min-h-screen flex-col justify-between overflow-x-hidden text-[#2B0707] selection:bg-[#E5B84B] selection:text-[#2B0707]"
        style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
      >
        {/* Main Login Section */}
        <main className="relative z-10 mx-auto my-auto w-full max-w-6xl px-4 py-8 sm:px-6 lg:py-10">
          <div className="grid grid-cols-1 overflow-hidden rounded-[28px] border border-[#E5B84B]/65 bg-[#FCF5E8] shadow-[0_24px_60px_rgba(43,7,7,0.18)] lg:grid-cols-12">
            {/* Left Showcase Panel */}
            <div className="relative flex min-h-[400px] flex-col items-center justify-between overflow-hidden bg-[#260505] px-7 py-9 text-center text-[#FAF3E8] lg:col-span-6 lg:min-h-[560px] lg:px-10 lg:py-10">
              <img
                src={BIRYANI_HERO_IMAGE}
                alt="RestoFlow Royal Dining"
                className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-70"
              />

              <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#1E0303]/85 via-[#2B0606]/65 to-[#1A0202]/90" />

              {/* Golden Decorations */}
              <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full border-[10px] border-[#E5B84B]/80" />
              <div className="pointer-events-none absolute -left-20 -top-20 h-72 w-72 rounded-full border-2 border-[#F8E29C]/60" />
              <div className="pointer-events-none absolute -bottom-28 -right-20 h-64 w-64 rounded-full border-[8px] border-[#E5B84B]/70" />

              {/* Brand */}
              <div className="relative z-10 flex flex-col items-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#E5B84B] bg-[#2B0606]/80 text-[#E5B84B]">
                  <Crown className="h-6 w-6" />
                </div>

                <h2
                  className="mt-2.5 text-2xl font-bold tracking-wide text-[#F5CD67] sm:text-[28px]"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  RestoFlow
                </h2>

                <div className="mt-1 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.28em] text-[#EBD7B7]">
                  <span className="h-[1px] w-7 bg-[#E5B84B]/70" />
                  <span>Restaurant System</span>
                  <span className="h-[1px] w-7 bg-[#E5B84B]/70" />
                </div>
              </div>

              {/* Showcase Content */}
              <div className="relative z-10 my-6 max-w-md">
                <h3
                  className="text-2xl font-bold leading-snug text-[#FAF3E8] drop-shadow sm:text-[32px]"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  Welcome Back to
                  <br />
                  <span className="text-[#F5CD67]">
                    Your Royal Dining Experience!
                  </span>
                </h3>

                <p className="mx-auto mt-3.5 max-w-sm text-xs leading-relaxed text-[#F5E8D5]/95 sm:text-sm">
                  Sign in to access your cart, place orders seamlessly,
                  and enjoy your RestoFlow dining experience.
                </p>
              </div>

              <div className="relative z-10 h-2" />
            </div>

            {/* Right Login Form Panel */}
            <div className="flex flex-col justify-center bg-[#FCF5E8] px-6 py-9 sm:px-10 lg:col-span-6 lg:px-12 lg:py-10">
              <div className="mx-auto w-full max-w-md">
                {/* Form Title */}
                <div className="flex flex-col items-center text-center">
                  <div className="flex w-full max-w-[230px] items-center justify-center gap-3 text-[#C89632]">
                    <span className="h-[1px] flex-1 bg-[#D6AD54]" />
                    <Crown className="h-5 w-5 fill-[#C89632] text-[#C89632]" />
                    <span className="h-[1px] flex-1 bg-[#D6AD54]" />
                  </div>

                  <h1
                    className="mt-2.5 text-3xl font-bold text-[#2B0707] sm:text-[36px]"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    Welcome Back
                  </h1>

                  <p className="mt-1.5 text-xs text-[#6A4E45] sm:text-sm">
                    Sign in to continue to your RestoFlow account.
                  </p>
                </div>

                {/* Success Message */}
                {successMessage && (
                  <div
                    role="status"
                    aria-live="polite"
                    className="mt-5 rounded-xl border border-green-600/30 bg-green-50 p-4"
                  >
                    <div className="flex items-start gap-3">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-green-100">
                        <CheckCircle2 className="h-5 w-5 text-green-700" />
                      </div>

                      <div className="flex-1">
                        <h3 className="text-sm font-bold text-green-800">
                          Login Successful!
                        </h3>

                        <p className="mt-1 text-xs leading-relaxed text-green-700">
                          {successMessage}
                        </p>

                        <button
                          type="button"
                          onClick={handleContinue}
                          className="mt-3 inline-flex items-center gap-2 rounded-lg bg-green-700 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-green-800"
                        >
                          Continue
                          <ArrowRight className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {/* General Error */}
                {generalError && (
                  <div
                    role="alert"
                    aria-live="assertive"
                    className="mt-5 flex items-start gap-2.5 rounded-xl border border-[#8C2420]/35 bg-[#F7E8D0] px-3.5 py-2.5 text-xs font-medium text-[#6E1916]"
                  >
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#8C2420]" />
                    <span>{generalError}</span>
                  </div>
                )}

                {/* Login Form */}
                <form
                  onSubmit={handleSubmit}
                  className="mt-6 space-y-4"
                  noValidate
                >
                  {/* Username or Email */}
                  <div>
                    <label
                      htmlFor="login-username"
                      className="flex items-center gap-1.5 text-xs font-bold text-[#2B0707]"
                    >
                      <User className="h-3.5 w-3.5" />
                      Username or Email
                    </label>

                    <div className="relative mt-1.5">
                      <User className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6F5E56]" />

                      <input
                        id="login-username"
                        name="username"
                        type="text"
                        autoComplete="username"
                        value={formData.username}
                        onChange={handleChange}
                        placeholder="Enter your username or email"
                        disabled={loading || !!successMessage}
                        className={inputClass("username")}
                      />
                    </div>

                    <FieldError field="username" />
                  </div>

                  {/* Password */}
                  <div>
                    <label
                      htmlFor="login-password"
                      className="flex items-center gap-1.5 text-xs font-bold text-[#2B0707]"
                    >
                      <Lock className="h-3.5 w-3.5" />
                      Password
                    </label>

                    <div className="relative mt-1.5">
                      <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6F5E56]" />

                      <input
                        id="login-password"
                        name="password"
                        type={showPassword ? "text" : "password"}
                        autoComplete="current-password"
                        value={formData.password}
                        onChange={handleChange}
                        placeholder="Enter your password"
                        disabled={loading || !!successMessage}
                        className={`${inputClass("password")} pr-11`}
                      />

                      <button
                        type="button"
                        onClick={() => setShowPassword((prev) => !prev)}
                        disabled={loading || !!successMessage}
                        aria-label={
                          showPassword ? "Hide password" : "Show password"
                        }
                        className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#6F5E56] transition hover:text-[#2B0707]"
                      >
                        {showPassword ? (
                          <EyeOff className="h-4 w-4" />
                        ) : (
                          <Eye className="h-4 w-4" />
                        )}
                      </button>
                    </div>

                    <FieldError field="password" />
                  </div>

                  {/* Remember Me */}
                  <div className="flex items-center justify-between pt-0.5">
                    <label className="flex cursor-pointer items-center gap-2 text-xs font-medium text-[#3B1614]">
                      <input
                        type="checkbox"
                        name="remember"
                        checked={formData.remember}
                        onChange={handleChange}
                        disabled={loading || !!successMessage}
                        className="h-4 w-4 rounded border-[#CBB59B] accent-[#4A0D0C]"
                      />

                      <span>Keep me signed in</span>
                    </label>
                  </div>

                  {/* Login Button */}
                  {!successMessage && (
                    <button
                      type="submit"
                      disabled={loading}
                      className="mt-2 flex w-full items-center justify-center gap-2.5 rounded-xl border border-[#E5B84B]/60 bg-gradient-to-b from-[#5A1110] to-[#340707] px-6 py-3.5 text-sm font-bold text-[#FAF3E8] shadow-[0_8px_20px_rgba(52,7,7,0.28)] transition hover:from-[#6B1513] hover:to-[#420A09] disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {loading ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin text-[#E5B84B]" />
                          Signing In...
                        </>
                      ) : (
                        <>
                          <LogIn className="h-4 w-4 text-[#E5B84B]" />
                          Sign In
                        </>
                      )}
                    </button>
                  )}
                </form>

                {/* Register Navigation */}
                <div className="mt-6 flex items-center gap-3 text-xs text-[#6A4E45]">
                  <span className="h-[1px] flex-1 bg-[#E5D3BA]" />

                  <span className="text-center">
                    New to RestoFlow?{" "}
                    <button
                      type="button"
                      onClick={handleRegisterNavigation}
                      className="font-bold text-[#8C1D18] underline underline-offset-2 hover:text-[#4A0D0C]"
                    >
                      Register
                    </button>
                  </span>

                  <span className="h-[1px] flex-1 bg-[#E5D3BA]" />
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </AuthWrapper>
  );
}