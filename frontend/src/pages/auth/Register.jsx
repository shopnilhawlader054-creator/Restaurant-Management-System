import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import AuthWrapper from "./AuthWrapper";
import { authService } from "../../services/authService";
import { ParseServerErrors } from "../../Helpers/parseServerErrors ";


import {
  User,
  Mail,
  Lock,
  Eye,
  EyeOff,
  UserPlus,
  AlertCircle,
  BadgeCheck,
  Loader2,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";

const BIRYANI_HERO_IMAGE =
  "https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=1000&q=85";

const INITIAL_FORM_DATA = {
  first_name: "",
  last_name: "",
  username: "",
  email: "",
  password: "",
  confirmPassword: "",
  agreeTerms: false,
};

export default function Register() {
  const navigate = useNavigate();

  // Form State
  const [formData, setFormData] = useState(INITIAL_FORM_DATA);

  // Password Visibility
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // UI States
  const [fieldErrors, setFieldErrors] = useState({});
  const [generalError, setGeneralError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [loading, setLoading] = useState(false);

  // Handle Input Changes
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));

    // Clear Previous Messages
    setGeneralError("");
    setSuccessMessage("");

    // Clear Specific Field Error
    if (fieldErrors[name]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }

    if (name === "confirmPassword" && fieldErrors.password) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next.password;
        return next;
      });
    }
  };

  // Form Validation
  const validateForm = () => {
    const errors = {};

    if (!formData.first_name.trim()) {
      errors.first_name = "First name is required.";
    }

    if (!formData.last_name.trim()) {
      errors.last_name = "Last name is required.";
    }

    if (!formData.username.trim()) {
      errors.username = "Username is required.";
    }

    if (!formData.email.trim()) {
      errors.email = "Email is required.";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())
    ) {
      errors.email = "Please enter a valid email address.";
    }

    if (!formData.password) {
      errors.password = "Password is required.";
    } else if (formData.password.length < 8) {
      errors.password = "Password must be at least 8 characters.";
    }

    if (!formData.confirmPassword) {
      errors.confirmPassword = "Please confirm your password.";
    } else if (formData.password !== formData.confirmPassword) {
      errors.confirmPassword = "Passwords do not match.";
    }

    if (!formData.agreeTerms) {
      errors.agreeTerms = "Please accept Terms & Conditions.";
    }

    setFieldErrors(errors);

    return Object.keys(errors).length === 0;
  };

  // Handle Form Submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (loading) return;

    setGeneralError("");
    setSuccessMessage("");
    setFieldErrors({});

    // Validate Form
    if (!validateForm()) return;

    setLoading(true);

    try {
      // Prepare API Payload
      const payload = {
        first_name: formData.first_name.trim(),
        last_name: formData.last_name.trim(),
        username: formData.username.trim(),
        email: formData.email.trim(),
        password: formData.password,
      };

      // Send Registration Request
      const res = await authService.register(payload);

      // Show Success Message
      setSuccessMessage(
        "Your account has been created successfully! You can now login to your RestoFlow account."
      );

      // Reset Form
      setFormData({ ...INITIAL_FORM_DATA });

      setShowPassword(false);
      setShowConfirmPassword(false);
      setFieldErrors({});
    } catch (err) {
      // Handle Backend Errors
      const data = err?.response?.data;
      const { fe, ge } = ParseServerErrors(data);

      setFieldErrors(fe);

      if (ge) {
        setGeneralError(ge);
      } else if (Object.keys(fe).length === 0) {
        setGeneralError(
          err?.message || "Registration failed. Please try again."
        );
      }
    } finally {
      // Stop Loading
      setLoading(false);
    }
  };

  // Navigate to Login
  const handleLoginNavigation = () => {
    navigate("/login");
  };

  // Input Styling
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
        {/* Main Registration Section */}
        <main className="relative z-10 mx-auto my-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:py-10">
          <div className="grid grid-cols-1 overflow-hidden rounded-[28px] border border-[#E5B84B]/65 bg-[#FCF5E8] shadow-[0_24px_60px_rgba(43,7,7,0.18)] lg:grid-cols-12">

            {/* Left Showcase Panel */}
            <div className="relative flex min-h-[400px] flex-col items-center justify-between overflow-hidden bg-[#260505] px-7 py-9 text-center text-[#FAF3E8] lg:col-span-5 lg:min-h-[600px] lg:px-9 lg:py-10">

              <img
                src={BIRYANI_HERO_IMAGE}
                alt="RestoFlow Signature Dining"
                className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-70"
              />

              <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#1E0303]/85 via-[#2B0606]/65 to-[#1A0202]/90" />

              <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full border-[10px] border-[#E5B84B]/80" />

              <div className="pointer-events-none absolute -bottom-28 -right-20 h-64 w-64 rounded-full border-[8px] border-[#E5B84B]/70" />

              {/* Brand */}
              <div className="relative z-10 flex flex-col items-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#E5B84B] bg-[#2B0606]/80 text-[#E5B84B]">
                  <BadgeCheck className="h-6 w-6" />
                </div>

                <h2
                  className="mt-2.5 text-2xl font-bold tracking-wide text-[#F5CD67] sm:text-[26px]"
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
              <div className="relative z-10 my-6 max-w-sm">
                <h3
                  className="text-2xl font-bold leading-snug text-[#FAF3E8] drop-shadow sm:text-[30px]"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  Join RestoFlow &amp;
                  <br />
                  <span className="text-[#F5CD67]">
                    Experience Seamless Dining!
                  </span>
                </h3>

                <p className="mx-auto mt-3.5 text-xs leading-relaxed text-[#F5E8D5]/95 sm:text-sm">
                  Explore delicious dishes, order your favorite meals,
                  and enjoy a seamless restaurant experience.
                </p>
              </div>

              <div className="relative z-10 h-2" />
            </div>

            {/* Right Form Panel */}
            <div className="flex flex-col justify-center bg-[#FCF5E8] px-6 py-9 sm:px-9 lg:col-span-7 lg:px-10 lg:py-10">

              <div className="mx-auto w-full">

                {/* Form Title */}
                <div className="flex flex-col items-center text-center">
                  <div className="flex w-full max-w-[230px] items-center justify-center gap-3 text-[#C89632]">
                    <span className="h-[1px] flex-1 bg-[#D6AD54]" />
                    <BadgeCheck className="h-5 w-5" />
                    <span className="h-[1px] flex-1 bg-[#D6AD54]" />
                  </div>

                  <h1
                    className="mt-2 text-3xl font-bold text-[#2B0707] sm:text-[34px]"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    Create Your RestoFlow Account
                  </h1>

                  <p className="mt-1 text-xs text-[#6A4E45] sm:text-sm">
                    Sign up to order fresh dishes and enjoy your meals.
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
                          Registration Successful!
                        </h3>

                        <p className="mt-1 text-xs leading-relaxed text-green-700">
                          {successMessage}
                        </p>

                        <button
                          type="button"
                          onClick={handleLoginNavigation}
                          className="mt-3 inline-flex items-center gap-2 rounded-lg bg-green-700 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-green-800"
                        >
                          Continue to Login
                          <ArrowRight className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {/* General Error */}
                {generalError && !successMessage && (
                  <div
                    role="alert"
                    className="mt-5 flex items-start gap-2.5 rounded-xl border border-[#8C2420]/35 bg-[#F7E8D0] px-3.5 py-2.5 text-xs font-medium text-[#6E1916]"
                  >
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#8C2420]" />
                    <span>{generalError}</span>
                  </div>
                )}

                {/* Registration Form */}
                <form
                  onSubmit={handleSubmit}
                  className="mt-6 space-y-5"
                  noValidate
                >
                  <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

                    {/* Column One */}
                    <div className="space-y-4">

                      {/* First Name */}
                      <div>
                        <label
                          htmlFor="reg-first-name"
                          className="flex items-center gap-1.5 text-xs font-bold text-[#2B0707]"
                        >
                          <User className="h-3.5 w-3.5" />
                          First Name
                        </label>

                        <div className="relative mt-1.5">
                          <User className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6F5E56]" />

                          <input
                            id="reg-first-name"
                            name="first_name"
                            type="text"
                            autoComplete="given-name"
                            value={formData.first_name}
                            onChange={handleChange}
                            placeholder="Enter first name"
                            disabled={loading || !!successMessage}
                            className={inputClass("first_name")}
                          />
                        </div>

                        <FieldError field="first_name" />
                      </div>

                      {/* Last Name */}
                      <div>
                        <label
                          htmlFor="reg-last-name"
                          className="flex items-center gap-1.5 text-xs font-bold text-[#2B0707]"
                        >
                          <User className="h-3.5 w-3.5" />
                          Last Name
                        </label>

                        <div className="relative mt-1.5">
                          <User className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6F5E56]" />

                          <input
                            id="reg-last-name"
                            name="last_name"
                            type="text"
                            autoComplete="family-name"
                            value={formData.last_name}
                            onChange={handleChange}
                            placeholder="Enter last name"
                            disabled={loading || !!successMessage}
                            className={inputClass("last_name")}
                          />
                        </div>

                        <FieldError field="last_name" />
                      </div>

                      {/* Username */}
                      <div>
                        <label
                          htmlFor="reg-username"
                          className="flex items-center gap-1.5 text-xs font-bold text-[#2B0707]"
                        >
                          <User className="h-3.5 w-3.5" />
                          Username
                        </label>

                        <div className="relative mt-1.5">
                          <User className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6F5E56]" />

                          <input
                            id="reg-username"
                            name="username"
                            type="text"
                            autoComplete="username"
                            value={formData.username}
                            onChange={handleChange}
                            placeholder="Choose a username"
                            disabled={loading || !!successMessage}
                            className={inputClass("username")}
                          />
                        </div>

                        <FieldError field="username" />
                      </div>
                    </div>

                    {/* Column Two */}
                    <div className="space-y-4">

                      {/* Email */}
                      <div>
                        <label
                          htmlFor="reg-email"
                          className="flex items-center gap-1.5 text-xs font-bold text-[#2B0707]"
                        >
                          <Mail className="h-3.5 w-3.5" />
                          Email Address
                        </label>

                        <div className="relative mt-1.5">
                          <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6F5E56]" />

                          <input
                            id="reg-email"
                            name="email"
                            type="email"
                            autoComplete="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="Enter your email address"
                            disabled={loading || !!successMessage}
                            className={inputClass("email")}
                          />
                        </div>

                        <FieldError field="email" />
                      </div>

                      {/* Password */}
                      <div>
                        <label
                          htmlFor="reg-password"
                          className="flex items-center gap-1.5 text-xs font-bold text-[#2B0707]"
                        >
                          <Lock className="h-3.5 w-3.5" />
                          Password
                        </label>

                        <div className="relative mt-1.5">
                          <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6F5E56]" />

                          <input
                            id="reg-password"
                            name="password"
                            type={showPassword ? "text" : "password"}
                            autoComplete="new-password"
                            value={formData.password}
                            onChange={handleChange}
                            placeholder="Create a password"
                            disabled={loading || !!successMessage}
                            className={`${inputClass("password")} pr-11`}
                          />

                          <button
                            type="button"
                            onClick={() => setShowPassword((prev) => !prev)}
                            disabled={loading || !!successMessage}
                            aria-label={showPassword ? "Hide password" : "Show password"}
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

                      {/* Confirm Password */}
                      <div>
                        <label
                          htmlFor="reg-confirm-password"
                          className="flex items-center gap-1.5 text-xs font-bold text-[#2B0707]"
                        >
                          <Lock className="h-3.5 w-3.5" />
                          Confirm Password
                        </label>

                        <div className="relative mt-1.5">
                          <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6F5E56]" />

                          <input
                            id="reg-confirm-password"
                            name="confirmPassword"
                            type={showConfirmPassword ? "text" : "password"}
                            autoComplete="new-password"
                            value={formData.confirmPassword}
                            onChange={handleChange}
                            placeholder="Confirm your password"
                            disabled={loading || !!successMessage}
                            className={`${inputClass("confirmPassword")} pr-11`}
                          />

                          <button
                            type="button"
                            onClick={() => setShowConfirmPassword((prev) => !prev)}
                            disabled={loading || !!successMessage}
                            aria-label={
                              showConfirmPassword
                                ? "Hide confirm password"
                                : "Show confirm password"
                            }
                            className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#6F5E56] transition hover:text-[#2B0707]"
                          >
                            {showConfirmPassword ? (
                              <EyeOff className="h-4 w-4" />
                            ) : (
                              <Eye className="h-4 w-4" />
                            )}
                          </button>
                        </div>

                        <FieldError field="confirmPassword" />
                      </div>
                    </div>
                  </div>

                  {/* Terms & Conditions */}
                  <div className="pt-0.5">
                    <label className="flex cursor-pointer items-center gap-2 text-xs font-medium text-[#3B1614]">
                      <input
                        type="checkbox"
                        name="agreeTerms"
                        checked={formData.agreeTerms}
                        onChange={handleChange}
                        disabled={loading || !!successMessage}
                        className="h-4 w-4 rounded border-[#CBB59B] accent-[#4A0D0C]"
                      />

                      <span>
                        I agree to the RestoFlow{" "}
                        <button
                          type="button"
                          onClick={() => navigate("/terms")}
                          className="font-semibold text-[#8C1D18] underline underline-offset-2 hover:text-[#561412]"
                        >
                          Terms &amp; Conditions
                        </button>
                      </span>
                    </label>

                    <FieldError field="agreeTerms" />
                  </div>

                  {/* Register Button */}
                  {!successMessage && (
                    <button
                      type="submit"
                      disabled={loading}
                      className="flex w-full items-center justify-center gap-2.5 rounded-xl border border-[#E5B84B]/60 bg-gradient-to-b from-[#5A1110] to-[#340707] px-6 py-3.5 text-sm font-bold text-[#FAF3E8] shadow-[0_8px_20px_rgba(52,7,7,0.28)] transition hover:from-[#6B1513] hover:to-[#420A09] disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {loading ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin text-[#E5B84B]" />
                          Creating Account...
                        </>
                      ) : (
                        <>
                          <UserPlus className="h-4 w-4 text-[#E5B84B]" />
                          Register Account
                        </>
                      )}
                    </button>
                  )}
                </form>

                {/* Login Navigation */}
                <div className="mt-6 flex items-center gap-3 text-xs text-[#6A4E45]">
                  <span className="h-[1px] flex-1 bg-[#E5D3BA]" />

                  <span className="text-center">
                    Already have a RestoFlow account?{" "}
                    <button
                      type="button"
                      onClick={() => navigate("/login")}
                      className="font-bold text-[#8C1D18] underline underline-offset-2 hover:text-[#4A0D0C]"
                    >
                      Login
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