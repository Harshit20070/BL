import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, ShoppingBag, ChevronDown } from "lucide-react";
import { categories } from "../../data/mockData";

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Shop", path: "/shop" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      {/* Top Bar */}
      <div className="bg-[#C89548] text-white text-center py-2 text-sm font-medium tracking-wide">
        <span className="italic">Best Natural Stone Suppliers In Kota</span>
      </div>

      {/* Main Nav */}
      <nav
        className={`transition-all duration-300 ${
          isScrolled
            ? "bg-white/95 backdrop-blur-md shadow-lg"
            : "bg-white shadow-sm"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3 group">
              <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#C89548] to-[#A67832] flex items-center justify-center shadow-md group-hover:shadow-lg transition-shadow">
                <span className="text-white font-bold text-lg">BL</span>
              </div>
              <div className="hidden sm:block">
                <h1 className="text-xl font-bold text-[#2C2C2C] leading-tight tracking-tight">
                  BHAGYA<span className="text-[#C89548]"> LAXMI</span>
                </h1>
                <p className="text-xs text-[#888] tracking-[0.2em] uppercase">Stone</p>
              </div>
            </Link>

            {/* Desktop Nav Links */}
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`text-sm font-medium tracking-wide transition-colors relative group ${
                    location.pathname === link.path
                      ? "text-[#C89548]"
                      : "text-[#2C2C2C] hover:text-[#C89548]"
                  }`}
                >
                  {link.name}
                  <span
                    className={`absolute -bottom-1 left-0 h-0.5 bg-[#C89548] transition-all duration-300 ${
                      location.pathname === link.path
                        ? "w-full"
                        : "w-0 group-hover:w-full"
                    }`}
                  />
                </Link>
              ))}
            </div>

            {/* CTA Button */}
            <div className="hidden md:flex items-center gap-4">
              <Link
                to="/shop"
                className="inline-flex items-center gap-2 px-6 py-2.5 bg-[#C89548] text-white text-sm font-medium rounded-full hover:bg-[#B07E35] transition-all duration-300 hover:shadow-lg hover:shadow-[#C89548]/20"
              >
                View Stones
              </Link>
            </div>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6 text-[#2C2C2C]" />
              ) : (
                <Menu className="w-6 h-6 text-[#2C2C2C]" />
              )}
            </button>
          </div>
        </div>

        {/* Category Bar */}
        <div className="bg-[#3D3D3D] overflow-x-auto hidden md:block">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-1 py-2.5">
              {categories.map((cat) => (
                <Link
                  key={cat.id}
                  to={`/shop?category=${cat.slug}`}
                  className="px-4 py-1.5 text-sm text-gray-300 hover:text-white hover:bg-[#C89548] rounded-full transition-all duration-300 whitespace-nowrap"
                >
                  {cat.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`md:hidden fixed inset-0 top-[calc(3rem+5rem)] bg-white z-40 transition-transform duration-300 ${
          mobileMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="p-6 space-y-2">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className={`block px-4 py-3 rounded-lg text-base font-medium transition-colors ${
                location.pathname === link.path
                  ? "bg-[#C89548]/10 text-[#C89548]"
                  : "text-[#2C2C2C] hover:bg-gray-50"
              }`}
            >
              {link.name}
            </Link>
          ))}
          <div className="pt-4 border-t">
            <p className="text-xs text-gray-500 uppercase tracking-wider mb-3 px-4">
              Categories
            </p>
            {categories.map((cat) => (
              <Link
                key={cat.id}
                to={`/shop?category=${cat.slug}`}
                className="block px-4 py-2.5 text-sm text-[#555] hover:text-[#C89548] transition-colors"
              >
                {cat.name}
              </Link>
            ))}
          </div>
          <div className="pt-4">
            <Link
              to="/shop"
              className="block w-full text-center px-6 py-3 bg-[#C89548] text-white font-medium rounded-full hover:bg-[#B07E35] transition-colors"
            >
              View Stones
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
