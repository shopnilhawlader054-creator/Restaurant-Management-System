import { useState } from "react";
import { Outlet } from "react-router-dom";
import AdminSidebar from "../components/admin/AdminSidebar";
import AdminNavbar from "../components/admin/AdminNavbar";
import AuthFooter from "../components/common/AuthFooter";

function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div
      className="min-h-screen bg-[#FAF3E8] text-[#2A0808] selection:bg-[#E5B84B] selection:text-[#2A0808]"
      style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
    >
      {/* Sidebar — desktop: fixed left | mobile: slide-in drawer */}
      <AdminSidebar
        mobileOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      {/* Main area — pushed right on desktop because sidebar is fixed (w-64) */}
      <div className="flex min-h-screen flex-col lg:pl-64">
        {/* Navbar — sticky top */}
        <AdminNavbar onToggleSidebar={() => setSidebarOpen((v) => !v)} />

        {/* Main content */}
        <main className="flex-1">
          <Outlet />
        </main>
        <AuthFooter/>
      </div>
    </div>
  );
}

export default AdminLayout;