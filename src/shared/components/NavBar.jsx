import { useState, useRef, useEffect } from "react";
import { FaShoppingCart, FaUser, FaBars, FaTimes, FaSearch, FaBoxOpen, FaCog } from "react-icons/fa";
import LoginButton from "../../modules/auth/components/LoginButton ";
import LogoutButton from "../../modules/auth/components/LogoutButton";
import { useUserStore } from "../../modules/auth/store/user-store";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const profileRef = useRef(null);

  const cartCount = 3;
  const user = useUserStore((state) => state);
//  console.log("Navbar User:", user);

  // Close profile dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setProfileOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <nav className="w-full bg-white shadow-md px-6 py-3 flex justify-between items-center sticky top-0 z-50">
      {/* Logo */}
      <div className="text-2xl font-bold text-blue-600 cursor-pointer">
        <Link to="/" className="text-blue-600 font-bold text-2xl underline-offset-6 hover:underline">
  MyShop
</Link>

      </div>

      {/* Search Bar */}
      <div className="hidden md:flex flex-1 justify-center px-4">
        <div className="flex w-full max-w-md">
          <input
            type="text"
            placeholder="Search products..."
            className="w-full h-10 px-4 border border-gray-300 rounded-l-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button className="h-10 bg-red-600 text-white px-5 flex items-center justify-center rounded-r-md hover:bg-red-700 transition">
            <FaSearch className="text-lg" />
          </button>
        </div>
      </div>

      {/* Right Side Icons */}
      <div className="flex items-center space-x-12 relative">
        {/* Cart Icon */}
        <div className="relative cursor-pointer">
          <FaShoppingCart className="text-2xl text-gray-700 hover:text-blue-600 transition" />
          {cartCount > 0 && (
            <span className="absolute -top-2 -right-3 bg-red-600 text-white text-xs font-bold rounded-full px-2 py-0.5">
              {cartCount}
            </span>
          )}
        </div>

        {/* Profile Dropdown */}
        <div className="relative" ref={profileRef}>
          <FaUser
            className="text-2xl text-gray-700 cursor-pointer hover:text-blue-600 transition"
            onClick={() => setProfileOpen(!profileOpen)}
          />

          <div
            className={`absolute right-0 mt-3 w-80 bg-white rounded-xl shadow-2xl transition-all duration-300 transform origin-top-right ${
              profileOpen
                ? "opacity-100 translate-y-0 scale-100 pointer-events-auto"
                : "opacity-0 -translate-y-2 scale-95 pointer-events-none"
            }`}
          >
            {/* Content */}
            <div className="p-5">
              {/* Avatar + Name + Settings */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  {user.photoURL ? (
                    <img src={user.photoURL} alt="avatar" className="w-12 h-12 rounded-full shadow-md" />
                  ) : (
                    <FaUser className="w-12 h-12 text-gray-500 border p-2 rounded-full shadow-md" />
                  )}
                  <div className="font-semibold text-gray-800 text-lg">
                    {user.displayName || "User"}
                  </div>
                </div>
                <FaCog className="text-gray-600 cursor-pointer hover:text-blue-600 transition" />
              </div>

              {/* Options */}
              <ul className="text-gray-700 space-y-2">
                <li className="flex items-center gap-3 px-4 py-2 hover:bg-gray-100 rounded-lg cursor-pointer transition">
                  <FaUser className="text-gray-600" /> My Profile
                </li>
                <li className="flex items-center gap-3 px-4 py-2 hover:bg-gray-100 rounded-lg cursor-pointer transition">
                  <FaBoxOpen className="text-gray-600" /> Orders
                </li>
                <li>
                  {user.isAuthenticated ? (
                    <LogoutButton className="w-full bg-red-600 text-white py-2 rounded-lg font-semibold hover:bg-red-700 transition mt-2 text-left px-4" />
                  ) : (
                    <LoginButton className="w-full bg-red-600 text-white py-2 rounded-lg font-semibold hover:bg-red-700 transition mt-2 text-left px-4" />
                  )}
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Hamburger for mobile */}
        <div className="md:hidden cursor-pointer text-2xl" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <FaTimes /> : <FaBars />}
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`absolute top-16 left-0 w-full bg-white shadow-md p-4 md:hidden z-40 transition-all duration-300 ${
          menuOpen ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-5 pointer-events-none"
        }`}
      >
        <div className="flex mb-4 w-full">
          <input
            type="text"
            placeholder="Search..."
            className="w-2/3 h-10 px-3 border border-gray-300 rounded-l-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button className="w-1/3 h-10 bg-red-600 text-white flex items-center justify-center hover:bg-red-700 transition">
            <FaSearch className="text-lg" />
          </button>
        </div>

        <div className="border-b mb-2 pb-2 font-semibold text-gray-800">
          Welcome <span className="text-blue-700">{user.displayName || "User"}</span>
        </div>
        <ul className="text-gray-700 space-y-3">
          <li className="px-3 py-2 hover:bg-gray-100 rounded-lg cursor-pointer flex items-center gap-2">
            <FaUser /> My Profile
          </li>
          <li className="px-3 py-2 hover:bg-gray-100 rounded-lg cursor-pointer flex items-center gap-2">
            <FaBoxOpen /> Orders
          </li>
          <li>
            {user.isAuthenticated ? (
              <LogoutButton/>
            ) : (
              <LoginButton className="w-full bg-red-600 text-white py-2 rounded-lg font-semibold hover:bg-red-700 transition text-left px-4" />
            )}
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
