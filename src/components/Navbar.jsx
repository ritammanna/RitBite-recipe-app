import React, { useState } from "react";

import { Search, Zap, Menu, X, Home, Utensils, Globe } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

const MOBILE_CATEGORIES = [
  "Chicken",
  "Dessert",
  "Seafood",
  "Vegetarian",
  "Breakfast",
  "Pasta",
  "Goat",
  "Pork",
  "Lamb",
];

const MOBILE_CUISINES = [
  "American",
  "British",
  "Canadian",
  "Chinese",
  "Indian",
  "Italian",
  "Mexican",
  "Russian",
  "Thai",
];

const Navbar = ({ handleSearch, filterByCategory, filterByArea }) => {
  const [input, setInput] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  const searchHandler = (e) => {
    e.preventDefault();

    if (input.trim()) {
      handleSearch(input.trim());
      navigate(`/search/${input.trim()}`);
      setInput("");
      setMenuOpen(false);
    }
  };

  const handleCategoryClick = (cat) => {
    if (filterByCategory) filterByCategory(cat);
    navigate(`/search/${cat}`);
    setMenuOpen(false);
  };

  const handleCuisineClick = (area) => {
    if (filterByArea) filterByArea(area);
    navigate(`/search/${area}`);
    setMenuOpen(false);
  };

  return (
    <>
      <nav className="sticky top-0 z-50 bg-gray-950/95 backdrop-blur-md shadow-2xl shadow-black/50 border-b border-blue-900/50">
        <div className="max-w-8xl mx-auto px-3 sm:px-6 lg:px-8 py-2.5 sm:py-0">
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2.5 sm:gap-4 sm:h-16">
            <div className="flex items-center justify-between">
              <Link
                to={"/"}
                onClick={() => setMenuOpen(false)}
                className="flex items-center text-xl sm:text-2xl font-black text-white hover:text-blue-400 transition duration-300 tracking-widest"
              >
                <Zap className="w-6 h-6 sm:w-7 sm:h-7 mr-2 text-yellow-400 fill-yellow-400/20" />
                <span className="text-blue-400">Rit</span>Bite
              </Link>

              {/* Mobile Hamburger Menu Button */}
              <button
                type="button"
                onClick={() => setMenuOpen((prev) => !prev)}
                aria-label={menuOpen ? "Close menu" : "Open menu"}
                aria-expanded={menuOpen}
                className="sm:hidden inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gray-900 border border-gray-700 text-blue-400 hover:text-white hover:border-blue-500 text-xs font-semibold transition"
              >
                {menuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
                <span>{menuOpen ? "Close" : "Menu"}</span>
              </button>
            </div>

            <form
              onSubmit={searchHandler}
              className="w-full sm:flex-1 sm:max-w-lg sm:mx-4 flex"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Search dishes, ingredients, or cuisine..."
                className="w-full px-4 sm:px-5 py-2 text-base sm:text-sm border border-gray-700 bg-gray-900 text-gray-50 rounded-l-full focus:outline-none focus:ring-2 sm:focus:ring-4 focus:ring-blue-600/50 transition placeholder-gray-500 shadow-inner shadow-black/50"
              />
              <button
                type="submit"
                aria-label="Search recipes"
                className="bg-linear-to-r from-blue-600 to-cyan-500 text-white px-4 sm:p-2.5 rounded-r-full hover:from-blue-700 hover:to-cyan-600 transition duration-300 shadow-lg shadow-blue-800/50 hover:shadow-xl hover:shadow-blue-800/90 flex items-center justify-center shrink-0"
              >
                <Search className="w-5 h-5" />
              </button>
            </form>
          </div>
        </div>

        {/* Mobile Dropdown Menu Bar */}
        {menuOpen && (
          <div className="sm:hidden border-t border-gray-800 bg-gray-950/98 px-4 py-4 space-y-4 max-h-[75vh] overflow-y-auto shadow-2xl">
            <Link
              to="/"
              onClick={() => setMenuOpen(false)}
              className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl bg-gray-900 border border-gray-800 text-gray-100 font-semibold text-sm hover:border-blue-500 hover:text-blue-400 transition"
            >
              <Home className="w-4 h-4 text-blue-400" />
              <span>Home Dashboard</span>
            </Link>

            <div>
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-yellow-400 mb-2">
                <Globe className="w-3.5 h-3.5" />
                <span>Global Cuisines</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {MOBILE_CUISINES.map((area) => (
                  <button
                    key={area}
                    type="button"
                    onClick={() => handleCuisineClick(area)}
                    className="px-3 py-1.5 rounded-full bg-gray-800 border border-gray-700 text-xs font-medium text-gray-200 hover:bg-blue-600 hover:border-blue-500 hover:text-white transition"
                  >
                    {area}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-yellow-400 mb-2">
                <Utensils className="w-3.5 h-3.5" />
                <span>Categories</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {MOBILE_CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => handleCategoryClick(cat)}
                    className="px-3 py-1.5 rounded-lg bg-gray-900 border border-gray-700 text-xs font-medium text-gray-200 hover:bg-blue-600 hover:border-blue-500 hover:text-white transition"
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </nav>
    </>
  );
};

export default Navbar;