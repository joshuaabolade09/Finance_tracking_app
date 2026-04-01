import { useState } from "react";
import { FiMenu, FiBell, FiChevronDown } from "react-icons/fi";

export default function Header({ toggleSidebar }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="w-full h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6">

      {/* LEFT SIDE */}
      <div className="flex items-center gap-4">

        {/* Mobile Hamburger */}
        <button
          onClick={toggleSidebar}
          className="md:hidden p-2 rounded-md hover:bg-gray-100 transition"
        >
          <FiMenu className="w-5 h-5 text-gray-700" />
        </button>

        {/* Logo */}
        <div className="flex items-center gap-2">
         <h2 className="text-xl md:text-2xl font-semibold tracking-wide">Dashboard</h2>
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="flex items-center gap-6">

        {/* Notification */}
        <button className="relative p-2 rounded-full hover:bg-gray-100 transition">
          <FiBell className="w-5 h-5 text-gray-700" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
        </button>

        {/* Profile Dropdown */}
        <div className="relative">
          <button
            onClick={() => setOpen(!open)}
            className="flex items-center gap-2 p-2 rounded-md hover:bg-gray-100 transition"
          >
            <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center font-medium text-gray-700">
              J
            </div>
            <span className="hidden md:inline text-sm font-medium text-gray-700">
              Joshua
            </span>
            <FiChevronDown className="hidden md:inline w-4 h-4 text-gray-500" />
          </button>

          {/* Dropdown Menu */}
          {open && (
            <div className="absolute right-1 mt-2 w-44 bg-white border border-gray-200 rounded-lg shadow-md py-2 z-50">
              <button className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition">
                Profile
              </button>
              <button className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition">
                Settings
              </button>
              <button className="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition">
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}