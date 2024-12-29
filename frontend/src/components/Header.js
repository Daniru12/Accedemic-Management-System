import React, { useState } from "react";
import { ChevronDown, LogOut, User, Settings } from "lucide-react";
import { Link, useNavigate } from "react-router-dom"; // Import Link and useNavigate

export default function Header() {
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navigate = useNavigate(); // useNavigate hook for programmatic navigation

  const handleLogout = () => {
    // Clear authentication data (e.g., localStorage, sessionStorage, or context)
    localStorage.removeItem("isAuthenticated"); // Example: remove the "isAuthenticated" item
    navigate("/login"); // Redirect to login page
  };

  return (
    <>
      {/* Header */}
      <header className="flex items-center justify-between px-6 py-4 bg-white border-b z-10 relative">
        {/* Logo */}
        <a href="/" className="text-2xl font-bold text-gray-900">
          UniConnect
        </a>

        {/* Main Navigation */}
        <nav className="hidden md:flex items-center gap-12">
          <a
            href="/"
            className="text-gray-600 hover:text-gray-900 transition-colors no-underline"
          >
            Home
          </a>
          <a
            href="/books"
            className="text-gray-600 hover:text-gray-900 transition-colors no-underline"
          >
            Books
          </a>
          <a
            href="/events"
            className="text-gray-600 hover:text-gray-900 transition-colors no-underline"
          >
            Events
          </a>
          <a
            href="/about"
            className="text-gray-600 hover:text-gray-900 transition-colors no-underline"
          >
            About
          </a>
          <a
            href="/contact"
            className="text-gray-600 hover:text-gray-900 transition-colors no-underline"
          >
            Contact
          </a>
          <a
            href="/admin/dashboard"
            className="text-gray-600 hover:text-gray-900 transition-colors no-underline"
          >
            Admin
          </a>
        </nav>

        {/* Right Section */}
        <div className="flex items-center gap-4">
          {/* Search Button */}
          <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
            <svg
              className="w-6 h-6 text-gray-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </button>

          {/* Cart Button */}
          <button className="p-2 hover:bg-gray-100 rounded-full transition-colors relative">
            <svg
              className="w-6 h-6 text-gray-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
              />
            </svg>
            <span className="absolute -top-1 -right-1 bg-purple-600 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
              2
            </span>
          </button>

          {/* Profile Dropdown */}
          <div className="relative">
            <button
              className="flex items-center gap-2 p-2 hover:bg-gray-100 rounded-full transition-colors"
              onClick={() => setIsProfileDropdownOpen(!isProfileDropdownOpen)}
            >
              <img
                src="https://picsum.photos/32/32"
                alt="Profile"
                className="w-8 h-8 rounded-full object-cover"
              />
              <span className="hidden md:block text-gray-700">John Doe</span>
              <ChevronDown className="w-4 h-4 text-gray-600" />
            </button>

            {isProfileDropdownOpen && (
              <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg py-2 border z-50">
                <a
                  href="/profile"
                  className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:bg-gray-50 transition-colors"
                >
                  <User className="w-4 h-4" />
                  Profile
                </a>
                <a
                  href="/settings"
                  className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:bg-gray-50 transition-colors"
                >
                  <Settings className="w-4 h-4" />
                  Settings
                </a>
                <hr className="my-2" />
                <Link
                  to="/login" // Link to the login page
                  className="flex items-center gap-2 px-4 py-2 text-red-600 hover:bg-gray-50 transition-colors w-full text-left"
                >
                  <LogOut className="w-4 h-4" />
                  Logout
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 hover:bg-gray-100 rounded-full"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        </div>
      </header>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden border-b bg-white">
          <nav className="px-4 py-2">
            <a
              href="/"
              className="block py-2 text-gray-600 hover:text-gray-900 no-underline"
            >
              Home
            </a>
            <a
              href="/books"
              className="block py-2 text-gray-600 hover:text-gray-900 no-underline"
            >
              Books
            </a>
            <a
              href="/events"
              className="block py-2 text-gray-600 hover:text-gray-900 no-underline"
            >
              Events
            </a>
            <a
              href="/about"
              className="block py-2 text-gray-600 hover:text-gray-900 no-underline"
            >
              About
            </a>
            <a
              href="/contact"
              className="block py-2 text-gray-600 hover:text-gray-900 no-underline"
            >
              Contact
            </a>
            <a
              href="/admin/dashboard"
              className="block py-2 text-gray-600 hover:text-gray-900 no-underline"
            >
              Admin
            </a>
          </nav>
        </div>
      )}
    </>
  );
}

