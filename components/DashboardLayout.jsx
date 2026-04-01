import { useState } from "react";
import Sidebar from "./Sidebar";
import Header from "./Header";
import { Outlet } from "react-router-dom";

export default function DashboardLayout({ children }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-gray-50">

      {/* Sidebar */}
      <Sidebar isOpen={isOpen} setIsOpen={setIsOpen} />

      {/* Right Side (Header + Content) */}
      <div className="flex-1 flex flex-col ">

        {/* Header */}
        <Header toggleSidebar={() => setIsOpen(!isOpen)} />

        {/* Main Content */}
        <main className="flex-1 p-6">
          {children}
          <Outlet/>
        </main>

      </div>
``
      {/* Mobile Overlay */}
      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="fixed inset-0  z-40 md:hidden"
        />
      )}

    </div>
  );
}