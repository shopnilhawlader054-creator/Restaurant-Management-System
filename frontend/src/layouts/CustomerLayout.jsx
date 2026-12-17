import { Outlet } from "react-router-dom";
import Wnavbar from "../components/common/Wnavber";
import Footer from "../components/common/Footer";

function CustomerLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-[#FAF3E8]">
      <Wnavbar />
      <main className="flex-1 bg-[#FAF3E8] text-[#2A0808]">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

export default CustomerLayout;