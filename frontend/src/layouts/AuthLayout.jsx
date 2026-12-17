import { Outlet } from "react-router-dom";
import Navbar from "../pages/auth/Navber";
import AuthFooter from "../components/common/AuthFooter";

function AuthLayout() {
  return (
    <div
      className="relative flex min-h-screen flex-col overflow-x-hidden bg-[#F7E8D0] text-[#2B0707] selection:bg-[#E5B84B] selection:text-[#2B0707]"
      style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
    >
      {/* Background Decoration */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden opacity-[0.09]">
        <div className="absolute -left-16 top-24 h-64 w-64 rounded-full border-2 border-dashed border-[#8C5A2B]" />
        <div className="absolute -left-10 bottom-32 h-52 w-52 rounded-full border-2 border-[#8C5A2B]" />
        <div className="absolute -right-16 top-28 h-64 w-64 rounded-full border-2 border-dashed border-[#8C5A2B]" />
        <div className="absolute -right-12 bottom-24 h-56 w-56 rounded-full border-2 border-[#8C5A2B]" />
      </div>

      {/* Navbar */}
      <div className="relative z-10">
        <Navbar />
      </div>

      {/* Main content — flex-1 so footer stays at bottom */}
      <main className="relative z-10 flex flex-1 items-center justify-center">
        <Outlet />
      </main>

      {/* Footer */}
      <div className="relative z-10">
        <AuthFooter />
      </div>

      {/* Bottom Decorative Strip */}
      <div className="pointer-events-none fixed bottom-0 left-0 z-20 h-4 w-full bg-gradient-to-r from-[#240505] via-[#4A0D0C] to-[#240505] opacity-90" />
    </div>
  );
}

export default AuthLayout;