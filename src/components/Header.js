import { useState, useEffect } from "react";
import { Link, NavLink } from "react-router-dom";
import { HiOutlineMenuAlt3, HiX } from "react-icons/hi";
import { motion, AnimatePresence } from "framer-motion";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    // Check for user's preferred color scheme
    if (
      window.matchMedia &&
      window.matchMedia("(prefers-color-scheme: dark)").matches
    ) {
      document.documentElement.classList.add("dark");
    }

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/95 backdrop-blur-md border-b border-gray-200 shadow-soft"
          : "bg-white/90 backdrop-blur-sm"
      }`}
    >
      <div className="container mx-auto px-6 sm:px-8 lg:px-12">
        <div className="flex justify-between items-center py-4">
          <div className="flex items-center">
            <Link to="/" className="flex items-center group">
              <span className="text-2xl font-bold bg-gradient-to-r from-black via-gray-800 to-black bg-clip-text text-transparent group-hover:from-blue-600 group-hover:via-purple-600 group-hover:to-pink-600 transition-all duration-300 tracking-tight">
                ET TECH X
              </span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <NavLink
              to="/"
              className={({ isActive }) =>
                `relative text-sm font-semibold transition-all duration-300 px-3 py-2 rounded-lg ${
                  isActive
                    ? "text-black bg-gray-50"
                    : "text-gray-600 hover:text-black hover:bg-gray-50/50"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  Home
                  {isActive && (
                    <span className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full"></span>
                  )}
                </>
              )}
            </NavLink>
            <NavLink
              to="/about"
              className={({ isActive }) =>
                `relative text-sm font-semibold transition-all duration-300 px-3 py-2 rounded-lg ${
                  isActive
                    ? "text-black bg-gray-50"
                    : "text-gray-600 hover:text-black hover:bg-gray-50/50"
                }`
              }
            >
              About Us
            </NavLink>
            <NavLink
              to="/conference"
              className={({ isActive }) =>
                `relative text-sm font-semibold transition-all duration-300 px-3 py-2 rounded-lg ${
                  isActive
                    ? "text-black bg-gray-50"
                    : "text-gray-600 hover:text-black hover:bg-gray-50/50"
                }`
              }
            >
              Conference
            </NavLink>
            <NavLink
              to="/why-visit"
              className={({ isActive }) =>
                `relative text-sm font-semibold transition-all duration-300 px-3 py-2 rounded-lg ${
                  isActive
                    ? "text-black bg-gray-50"
                    : "text-gray-600 hover:text-black hover:bg-gray-50/50"
                }`
              }
            >
              Why Visit
            </NavLink>
            <NavLink
              to="/why-exhibit"
              className={({ isActive }) =>
                `relative text-sm font-semibold transition-all duration-300 px-3 py-2 rounded-lg ${
                  isActive
                    ? "text-black bg-gray-50"
                    : "text-gray-600 hover:text-black hover:bg-gray-50/50"
                }`
              }
            >
              Why Exhibit
            </NavLink>
            <NavLink
              to="/blog"
              className={({ isActive }) =>
                `relative text-sm font-semibold transition-all duration-300 px-3 py-2 rounded-lg ${
                  isActive
                    ? "text-black bg-gray-50"
                    : "text-gray-600 hover:text-black hover:bg-gray-50/50"
                }`
              }
            >
              Blog
            </NavLink>
            <NavLink
              to="/glimpse"
              className={({ isActive }) =>
                `relative text-sm font-semibold transition-all duration-300 px-3 py-2 rounded-lg ${
                  isActive
                    ? "text-black bg-gray-50"
                    : "text-gray-600 hover:text-black hover:bg-gray-50/50"
                }`
              }
            >
              Glimpse
            </NavLink>
          </nav>

          <div className="hidden md:flex items-center space-x-4">
            <a
              href="tel:+919346407359"
              className="text-sm font-semibold text-gray-600 hover:text-blue-600 transition-colors px-3 py-2 rounded-lg hover:bg-gray-50/50"
            >
              +91-9346407359
            </a>
            <Link
              to="/contact"
              className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-black to-gray-800 text-white text-sm font-semibold hover:from-gray-800 hover:to-black transition-all duration-300 shadow-medium hover:shadow-large transform hover:-translate-y-0.5"
            >
              Contact Us
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors text-black"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? (
              <HiX className="h-6 w-6" />
            ) : (
              <HiOutlineMenuAlt3 className="h-6 w-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-white border-t border-gray-200"
          >
            <div className="container mx-auto px-6 py-6 space-y-1">
              <NavLink
                to="/"
                className={({ isActive }) =>
                  `block py-3 px-4 text-base font-semibold rounded-lg transition-all duration-300 ${
                    isActive
                      ? "bg-gradient-to-r from-blue-50 to-purple-50 text-black border-l-4 border-blue-600"
                      : "text-gray-600 hover:bg-gray-50 hover:text-black hover:pl-6"
                  }`
                }
                onClick={() => setIsMenuOpen(false)}
              >
                Home
              </NavLink>
              <NavLink
                to="/about"
                className={({ isActive }) =>
                  `block py-3 px-4 text-base font-semibold rounded-lg transition-all duration-300 ${
                    isActive
                      ? "bg-gradient-to-r from-blue-50 to-purple-50 text-black border-l-4 border-blue-600"
                      : "text-gray-600 hover:bg-gray-50 hover:text-black hover:pl-6"
                  }`
                }
                onClick={() => setIsMenuOpen(false)}
              >
                About Us
              </NavLink>
              <NavLink
                to="/conference"
                className={({ isActive }) =>
                  `block py-3 px-4 text-base font-semibold rounded-lg transition-all duration-300 ${
                    isActive
                      ? "bg-gradient-to-r from-blue-50 to-purple-50 text-black border-l-4 border-blue-600"
                      : "text-gray-600 hover:bg-gray-50 hover:text-black hover:pl-6"
                  }`
                }
                onClick={() => setIsMenuOpen(false)}
              >
                Conference
              </NavLink>
              <NavLink
                to="/why-visit"
                className={({ isActive }) =>
                  `block py-3 px-4 text-base font-semibold rounded-lg transition-all duration-300 ${
                    isActive
                      ? "bg-gradient-to-r from-blue-50 to-purple-50 text-black border-l-4 border-blue-600"
                      : "text-gray-600 hover:bg-gray-50 hover:text-black hover:pl-6"
                  }`
                }
                onClick={() => setIsMenuOpen(false)}
              >
                Why Visit
              </NavLink>
              <NavLink
                to="/why-exhibit"
                className={({ isActive }) =>
                  `block py-3 px-4 text-base font-semibold rounded-lg transition-all duration-300 ${
                    isActive
                      ? "bg-gradient-to-r from-blue-50 to-purple-50 text-black border-l-4 border-blue-600"
                      : "text-gray-600 hover:bg-gray-50 hover:text-black hover:pl-6"
                  }`
                }
                onClick={() => setIsMenuOpen(false)}
              >
                Why Exhibit
              </NavLink>
              <NavLink
                to="/blog"
                className={({ isActive }) =>
                  `block py-3 px-4 text-base font-semibold rounded-lg transition-all duration-300 ${
                    isActive
                      ? "bg-gradient-to-r from-blue-50 to-purple-50 text-black border-l-4 border-blue-600"
                      : "text-gray-600 hover:bg-gray-50 hover:text-black hover:pl-6"
                  }`
                }
                onClick={() => setIsMenuOpen(false)}
              >
                Blog
              </NavLink>
              <NavLink
                to="/glimpse"
                className={({ isActive }) =>
                  `block py-3 px-4 text-base font-semibold rounded-lg transition-all duration-300 ${
                    isActive
                      ? "bg-gradient-to-r from-blue-50 to-purple-50 text-black border-l-4 border-blue-600"
                      : "text-gray-600 hover:bg-gray-50 hover:text-black hover:pl-6"
                  }`
                }
                onClick={() => setIsMenuOpen(false)}
              >
                Glimpse
              </NavLink>
              <div className="pt-4">
                <Link
                  to="/contact"
                  className="block px-6 py-3 text-center rounded-xl bg-gradient-to-r from-black to-gray-800 text-white font-semibold shadow-medium hover:shadow-large transition-all duration-300"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Contact Us
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
